import { useEffect, useId, useMemo, useRef, useState, type FormEvent, type ReactNode } from 'react'
import { markLearned } from '@/content'
import type { GuideStep, ParamDef, Params, Reference } from '@/core/experiment'
import { fmt } from '@/core/units'
import { course, LEVELS, levelKey } from '@/course'
import { judge, three, type Verdict } from '@/course/answer'
import { spoken, tex } from '@/course/lines'
import type { Calc, Choice, Course as C, Derive, Pt, Research, Table, Vals } from '@/course/types'
import { fill } from '@/theory/say'
import { createProject, uid, useWorkspace } from '@/workspace/store'
import { Btn, Field, Icon, Loading, Sub } from './kit'
import { Plot } from './Plot'
import { Md, Tex } from './text'
import { useLearned } from './Trail'
import '@/styles/course.css'

/** What a course needs from a laboratory. 3D laboratories and page laboratories both provide it. */
export interface Bench {
  id: string; title: string; refs: Reference[]; params: Params; reads: Record<string, number | string>
  /** The readings of this moment, also between two redraws. */
  now(): Record<string, number | string>
  /** The settings of this moment, also between two redraws. */
  live(): Params
  /** Something is still being loaded or worked out, so the instruments may show the values of the setting before. */
  waiting: boolean
  /** These settings, together with the usual value of everything else that somebody has changed. */
  clean(p: Params): Params
  about(k: string): { label: string; unit?: string } | null
  def(k: string): ParamDef | null
  /** Changes settings; with fresh the experiment also starts anew. */
  set(p: Params, play?: boolean, fresh?: boolean): void
  /** Runs the model by so many of its seconds, as fast as the device can. */
  /** Lets the time run. False if something could not be loaded or worked out, so that the instruments cannot be trusted. */
  forward(seconds: number): Promise<boolean>
  record(o: { project: string; title: string; note: string; table: { x: string; y: string; pts: Pt[] } }): Promise<string>
}
const number = (v: number | string | undefined) => (typeof v === 'number' ? v : typeof v === 'string' && v.trim() !== '' && Number.isFinite(Number(v.replace(/,/g, '').replace('−', '-'))) ? Number(v.replace(/,/g, '').replace('−', '-')) : NaN)
const mix = <T,>(L: T[], seed: string): { q: T; i: number }[] => { let h = 2166136261; for (const c of seed) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return L.map((q, i) => { h = Math.imul(h ^ (i + 11), 16777619); h ^= h >>> 13; return { q, i, k: h >>> 0 } }).sort((a, b) => a.k - b.k) }
/** Whether everything in q is also in p. Page laboratories add results to their settings, such as the output of a cell. */
const within = (p: unknown, q: unknown): boolean => (q !== null && typeof q === 'object' ? p !== null && typeof p === 'object' && (!Array.isArray(q) || (p as unknown[]).length === q.length) && Object.entries(q).every(([k, v]) => within((p as Record<string, unknown>)[k], v)) : p === q)
const same = (a: unknown, c: unknown) => (typeof a === 'number' && typeof c === 'number' ? Math.abs(a - c) <= 1e-6 * Math.max(1, Math.abs(c)) : within(a, c))
/** Whether the laboratory still has these settings. Somebody may change them while it is measuring. */
const still = (b: Bench, q: Params) => { const p = b.live(); return Object.entries(q).every(([k, v]) => same(p[k], v)) }
/** There is one laboratory for all levels, so only one of them may let it measure at a time. */
type Desk = Bench & { busy: boolean; alone(f: () => Promise<void>): Promise<void> }
const Say = ({ tone, children }: { tone?: 'ok' | 'no'; children?: ReactNode }) => <div role="status" className={`c5-say ${tone ?? ''}`}>{children}</div>

function See({ b, steps, onDone }: { b: Desk; steps: GuideStep[]; onDone: () => void }) {
  const [i, go] = useState(0), ok = useRef(new Set<number>()), g = steps[i], now = !!g.check?.test(b.params, b.reads); if (now || !g.check) ok.current.add(i)
  useEffect(() => { if (steps.every((s, k) => ok.current.has(k) && (s.check || k <= i)) && (i === steps.length - 1)) onDone() }, [i, now])
  return <><p className="hint">Step {i + 1} of {steps.length}</p><h3>{g.title}</h3><p>{g.text}</p>{g.set && <Btn small disabled={b.busy} onClick={() => b.set(g.set!, g.play)}>Set this up</Btn>}{g.check && <p className={`check ${now ? 'done' : ''}`}><Icon name="check" size={16} />{g.check.ask}{now && <b>Done.</b>}</p>}<div className="actions"><Btn small tone="ghost" disabled={!i} onClick={() => go(i - 1)}>Previous</Btn><Btn small disabled={i === steps.length - 1} onClick={() => go(i + 1)}>Next step</Btn></div></>
}

function Pick({ c, onRight, seed }: { c: Choice; onRight: () => void; seed: string }) {
  const [p, set] = useState<number | null>(null), L = useMemo(() => mix(c.a, seed), [c, seed])
  return <section className="ask c5-pick"><p id={`q-${seed}`}><b>{c.q}</b></p><div role="group" aria-labelledby={`q-${seed}`}>{L.map(({ q, i }) => <button key={i} type="button" aria-pressed={p === i} className={p === i ? (i === c.right ? 'right' : 'wrong') : ''} onClick={() => { set(i); if (i === c.right) onRight() }}>{q}</button>)}</div><Say tone={p === null ? undefined : p === c.right ? 'ok' : 'no'}>{p !== null && (p === c.right ? <><b>Yes.</b> {c.why}</> : <><b>Look at your readings again.</b> They do not show that.</>)}</Say></section>
}

/** A table that fills with readings of the laboratory, and draws them. */
function Readings({ b, t, pts, put }: { b: Desk; t: Table; pts: Pt[]; put: (f: (p: Pt[]) => Pt[]) => void }) {
  const [busy, setBusy] = useState(''), [stop, setStop] = useState<'' | 'changed' | 'missing'>(''), [long, setLong] = useState(false), cur = (t.put && t.at?.find(v => within(b.params, t.put!(v)))) ?? null, knob = t.by ?? t.x, turn = (v: number | string, play?: boolean) => { b.set(t.put ? t.put(v) : { [knob]: v }, play, t.fresh) }, dx = b.def(knob), name = (k: string, o?: [string, string?]) => { const a = o ? { label: o[0], unit: o[1] } : b.about(k); return { label: a?.label ?? k, unit: a?.unit ?? '' } }, X = name(t.x, t.names?.x), Y = name(t.y, t.names?.y), setting = !t.put && t.x in b.params
  const read = (): Pt | null => { const r = b.now(), y = number(r[t.y]); if (t.put) return cur !== null && Number.isFinite(y) ? { x: cur, y } : null; const raw = setting ? b.params[t.x] : r[t.x], x = typeof raw === 'number' ? raw : Number.isFinite(number(raw as string)) ? number(raw as string) : raw; return Number.isFinite(y) && x !== undefined && (x !== '' || t.at?.includes('')) ? { x: x as number | string, y, ...(t.by ? { of: b.params[knob] as number | string } : {}) } : null }, id = (p: Pt) => p.of ?? p.x
  const live = b.reads[t.y], label = (x: number | string) => t.say?.[x] ?? (typeof x === 'string' ? dx?.options?.find(o => o[0] === x)?.[1] ?? x : fmt(x, 4))
  const ready = Object.entries(t.set ?? {}).every(([k, v]) => k === knob || same(b.params[k], v))
  useEffect(() => { if (!busy) return setLong(false); const w = setTimeout(() => setLong(true), 5000); return () => clearTimeout(w) }, [busy])
  const note = () => { const p = read(); if (p) put(L => [...L.filter(q => id(q) !== id(p)), p]) }
  const sweep = () => b.alone(async () => { const out: Pt[] = []; put(() => []); setStop(''); const N = t.at?.length ?? t.n ?? 5; try { b.set(b.clean(t.set ?? {}), false); for (let i = 0; i < N; i++) { setBusy(`Reading ${i + 1} of ${N}`); if (t.at) { turn(t.at[i], false) } const want: Params = { ...t.set, ...(!t.at ? {} : t.put ? t.put(t.at[i]) : { [knob]: t.at[i] }) }; const good = await b.forward(t.run ?? 0); if (!still(b, want)) { setStop('changed'); return } if (!good) { setStop('missing'); return } const r = b.now(), y = number(r[t.y]), x = t.at && !t.by ? t.at[i] : number(r[t.x]); if (Number.isFinite(y) && (typeof x === 'string' || Number.isFinite(x))) { out.push({ x, y, ...(t.by ? { of: t.at![i] } : {}) }); put(() => [...out]) } else setStop('missing') } } finally { setBusy('') } })
  const S = [...pts].sort((p, q) => (typeof p.x === 'number' && typeof q.x === 'number' ? p.x - q.x : 0)), plain = S.every(p => typeof p.x === 'number'), u = (q: { label: string; unit: string }) => `${q.label}${q.unit ? ` (${q.unit})` : ''}`
  return <section className="c5-table" aria-label="Your readings">
    {!ready && <><p className="hint">{pts.length ? 'Something else has changed as well. Only readings under equal conditions can be compared.' : 'Set the experiment up first. Then change one thing at a time.'}</p><Btn small disabled={b.busy} tone={pts.length ? undefined : 'primary'} onClick={() => b.set(b.clean(t.set!), !!t.run)}>Set this up</Btn></>}
    {ready && (setting || t.by) && dx && <div className="c5-knob"><Field d={dx} value={b.params[knob]} onChange={v => turn(v as number | string)} /></div>}
    {ready && t.at && <div className="c5-chips" role="group" aria-label={`Settings to try: ${dx?.label ?? X.label}`}>{t.at.map(v => <button key={v} type="button" className={pts.some(p => id(p) === v) ? 'had' : ''} aria-pressed={t.put ? cur === v : b.params[knob] === v} disabled={b.busy} onClick={() => turn(v)}>{label(v)}</button>)}</div>}
    {ready && <p className="c5-now"><span>{Y.label}</span><b>{b.waiting ? 'one moment' : live === undefined ? 'no reading yet' : typeof live === 'number' ? fmt(live, 4) : live} <Sub>{b.waiting ? '' : Y.unit}</Sub></b></p>}
    {ready && t.wait && <p className="hint">{t.wait}</p>}
    <div className="actions">{ready && <Btn small tone="primary" disabled={b.busy || b.waiting || !Number.isFinite(number(live)) || (!!t.put && cur === null)} onClick={note}>Note this reading</Btn>}<Btn small disabled={b.busy} onClick={() => void sweep()}>{busy || 'Let the laboratory take them'}</Btn></div>
    {busy && long && <p className="hint">The laboratory calculates every step of this, so a reading can take a while.</p>}{b.busy && !busy && <p className="hint">The laboratory is still busy with another level.</p>}{stop && <p className="hint" role="status">{stop === 'changed' ? 'Something was changed while the laboratory was measuring, so it stopped. The readings taken before that are kept.' : 'One of the readings could not be taken. Check your connection and let the laboratory try again.'}</p>}
    {S.length > 0 && <><div className="c5-rows" tabIndex={0} role="region" aria-label="Table of your readings"><table><thead><tr>{t.by && <th scope="col">{dx?.label ?? t.by}</th>}<th scope="col">{u(X)}</th><th scope="col">{u(Y)}</th>{t.also && plain && <th scope="col">{t.also[0]}</th>}<th><span className="sr">Remove</span></th></tr></thead><tbody>{S.map(p => <tr key={String(id(p))}>{t.by && <td>{label(id(p))}</td>}<td>{t.by ? fmt(p.x as number, 4) : label(p.x)}</td><td>{fmt(p.y, 4)}</td>{t.also && plain && <td>{fmt(t.also[1](p.x as number, p.y), 4)}</td>}<td><button type="button" aria-label={`Remove the reading at ${label(id(p))}`} onClick={() => put(L => L.filter(q => q !== p))}><Icon name="close" size={13} /></button></td></tr>)}</tbody></table></div>
      {plain && S.length > 1 && <Plot compact title={u(Y)} x={u(X)} y={Y.unit} height={150} xLog={t.log && S.every(p => (p.x as number) > 0)} yLog={t.log && S.every(p => p.y > 0)} series={[{ name: Y.label, x: S.map(p => p.x as number), y: S.map(p => p.y), kind: 'dots' }]} />}</>}
  </section>
}

/** Draws the numbers of a problem. Steps such as 0.1 do not add up to exactly 0, which would be printed as 2.2 × 10⁻¹⁶. */
export const draw = (v: Calc['v'], r: () => number = Math.random): Vals => Object.fromEntries(Object.entries(v).map(([k, [a, b, s]]) => { const x = a + s * Math.floor(r() * (Math.floor((b - a) / s + 1e-9) + 1)); return [k, Math.abs(x) < s * 1e-6 ? 0 : +x.toPrecision(12)] }))
function Problem({ b, c, onSolved, tell }: { b: Desk; c: Calc; onSolved: () => void; tell: (v: Vals, a: number) => void }) {
  const [v, setV] = useState(() => draw(c.v)), [text, setText] = useState(''), [r, setR] = useState<Verdict | null>(null), [tries, setTries] = useState(0), [hint, setHint] = useState(false), [open, setOpen] = useState(false), [seen, setSeen] = useState<number | null>(null), all = useMemo(() => ({ ...v, ...c.more?.(v) }), [v, c]), a = c.a(v), id = useId(), latest = useRef(v); latest.current = v
  useEffect(() => tell(v, a), [v])
  const fresh = () => { let w = draw(c.v); for (let i = 0; i < 6 && JSON.stringify(w) === JSON.stringify(v); i++) w = draw(c.v); setV(w); setText(''); setR(null); setTries(0); setOpen(false); setSeen(null) }
  const check = (e: FormEvent) => { e.preventDefault(); const q = judge(text, a, { unit: c.u, tol: c.tol, traps: c.traps, v, hint: 'Not yet. Look at the hint, or try the numbers once more.' }); setR(q); if (q.ok) { if (!open) onSolved() } else setTries(tries + 1) }
  const compare = () => b.alone(async () => { const L = c.lab!, p = L.set(v); setSeen(null); b.set(b.clean(p), false); if (!(await b.forward(L.run ?? 0)) || !still(b, p) || latest.current !== v) return; const x = number(b.now()[L.read]); setSeen(L.as ? L.as(x, v) : x) })
  return <div className="c5-calc"><div className="c5-q"><Md>{fill(c.q, all)}</Md></div>
    <form onSubmit={check}><label htmlFor={id}>Your answer</label><div className="c5-in"><input id={id} type="text" inputMode="text" autoComplete="off" spellCheck={false} value={text} onChange={e => setText(e.target.value)} aria-describedby={`${id}-say`} />{c.u && <span><Sub>{c.u}</Sub></span>}<Btn small tone="primary" type="submit" disabled={!text.trim()}>Check</Btn></div></form>
    <div id={`${id}-say`}><Say tone={r ? (r.ok ? 'ok' : 'no') : undefined}>{r && <><b>{r.ok ? 'Right.' : ''}</b> {r.ok ? (open ? 'Now try it with new numbers, without the solution.' : 'You can compare it with the laboratory, or go on.') : r.say}</>}</Say></div>
    <div className="actions">{!hint && <Btn small tone="ghost" onClick={() => setHint(true)}>Hint</Btn>}{!open && (tries > 1 || r?.ok) && <Btn small tone="ghost" onClick={() => setOpen(true)}>Show the solution</Btn>}{c.lab && (tries > 0 || r?.ok || open) && <Btn small disabled={b.busy} onClick={() => void compare()}>Compare in the laboratory</Btn>}<Btn small tone="ghost" onClick={fresh}>New numbers</Btn></div>
    {hint && <div className="c5-hint"><Md>{fill(c.hint, all)}</Md></div>}
    {seen !== null && <p className="c5-now"><span>The laboratory shows</span><b>{Number.isFinite(seen) ? three(seen).replace(/\$|\\times|[{}]/g, m => (m === '\\times' ? ' × ' : '')) : 'no reading'} <Sub>{c.u}</Sub></b></p>}
    {open && <div className="c5-sol"><h4>Solution</h4><Md>{fill(c.sol, { ...all, ans: a })}</Md></div>}
  </div>
}
function Calculate({ b, L, onDone }: { b: Desk; L: Calc[]; onDone: () => void }) {
  const [i, go] = useState(0), [ok, set] = useState<number[]>([]), solved = (k: number) => { const n = [...new Set([...ok, k])]; set(n); if (n.length === L.length) onDone() }
  return <>{L.length > 1 && <div className="c5-chips" role="group" aria-label="Problems">{L.map((_, k) => <button key={k} type="button" aria-pressed={k === i} className={ok.includes(k) ? 'had' : ''} onClick={() => go(k)}>Problem {k + 1}</button>)}</div>}{L.map((c, k) => <div key={k} hidden={k !== i}><Problem b={b} c={c} onSolved={() => solved(k)} tell={(v, a) => { ((window as any).__course ??= {})[`calc${k}`] = { v, a, u: c.u } }} /></div>)}</>
}

function Steps({ d, seed, onDone }: { d: Derive; seed: string; onDone: () => void }) {
  const [n, setN] = useState(0), [bad, setBad] = useState<number[]>([]), s = d.steps[n], L = useMemo(() => (s ? mix([s.ok, ...s.no], `${seed}${n}`) : []), [s, seed, n]), last = bad[bad.length - 1], ask = useRef<HTMLParagraphElement>(null)
  return <><h3>{d.goal}</h3><Md>{d.start}</Md>
    {n > 0 && <ol className="c5-lines">{d.steps.slice(0, n).map((q, i) => <li key={i}><Tex>{tex(q.ok[0])}</Tex><small>{q.ok[1]}</small></li>)}</ol>}
    {s ? <section className="ask c5-pick"><p id={`d-${seed}`} ref={ask} tabIndex={-1}><b>{s.ask}</b></p><div role="group" aria-labelledby={`d-${seed}`}>{L.map(({ q, i }) => <button key={`${n}-${i}`} type="button" className={bad.includes(i) ? 'wrong' : ''} disabled={bad.includes(i)} onClick={() => { if (i === 0) { setBad([]); setN(n + 1); if (n + 1 === d.steps.length) onDone(); setTimeout(() => ask.current?.focus({ preventScroll: true })) } else setBad([...bad, i]) }}><span aria-hidden="true"><Tex>{tex(q[0])}</Tex></span><span className="sr">{spoken(q[0])}</span></button>)}</div><Say tone={last ? 'no' : undefined}>{last !== undefined && <><b>Not this one.</b> {[s.ok, ...s.no][last][1]}</>}</Say></section>
      : <><Say tone="ok"><Md>{d.end}</Md></Say><div className="actions"><Btn small tone="ghost" onClick={() => { setN(0); setBad([]) }}>Start again</Btn></div></>}</>
}

function Study({ b, r, onDone }: { b: Desk; r: Research; onDone: () => void }) {
  const [g, setG] = useState<number | null>(null), [pts, put] = useState<Pt[]>([]), [out, setOut] = useState<{ i: number | null; say: string } | null>(null), [kept, setKept] = useState(''), saving = useRef(false), toast = useWorkspace(s => s.toast), need = r.need ?? 4, refs = [...(r.src ?? []), ...b.refs]
  const compare = () => { const f = r.find([...pts].sort((p, q) => (typeof p.x === 'number' && typeof q.x === 'number' ? p.x - q.x : 0))); setOut(f); if (f.i !== null) onDone() }
  const keep = async () => { if (saving.current) return; saving.current = true; const X = b.about(r.t.x)?.label ?? r.t.names?.x?.[0] ?? r.t.x, Y = b.about(r.t.y)?.label ?? r.t.names?.y?.[0] ?? r.t.y; try { const p = await createProject(r.q, { summary: `${b.title}. ${r.text}`, notes: `## Readings\n\n| ${X} | ${Y} |\n| --- | --- |\n${pts.map(q => `| ${q.x} | ${q.y} |`).join('\n')}\n\n## What they show\n\n${out!.say}\n\n## Still open\n\n${r.open}`, references: refs.map(s => ({ id: uid(), text: s.text, url: s.url ?? '' })) }), run = await b.record({ project: p.id, title: r.q, note: out!.say, table: { x: X, y: Y, pts } }); const { updateProject } = await import('@/workspace/store'); await updateProject(p.id, { hypotheses: [{ id: uid(), text: r.guess[g!], state: out!.i === null ? 'open' : out!.i === g ? 'supported' : 'refuted', runs: [run] }] }, 'Added the expectation'); setKept(p.id); toast('Kept as a project', 'info', { href: `#/workspace/${p.id}`, text: 'Open it' }) } catch (e) { toast((e as Error).message, 'error') } finally { saving.current = false } }
  return <><h3>{r.q}</h3><Md>{r.text}</Md>
    <fieldset className="c5-guess"><legend>What do you expect? Decide before you measure.</legend>{r.guess.map((t, i) => <label key={t} className={g === i ? 'on' : ''}><input type="radio" name={`g-${b.id}`} checked={g === i} disabled={!!out} onChange={() => setG(i)} /><span>{t}</span></label>)}</fieldset>
    {g !== null && <><Readings b={b} t={r.t} pts={pts} put={f => { put(f); setOut(null); setKept('') }} /><div className="actions"><Btn small tone="primary" disabled={pts.length < need} onClick={compare}>{pts.length < need ? `Take ${need - pts.length} more ${need - pts.length === 1 ? 'reading' : 'readings'}` : 'Compare with my expectation'}</Btn></div></>}
    <Say tone={out ? (out.i === null ? 'no' : 'ok') : undefined}>{out && <><p>{out.say}</p><p><b>{out.i === null ? 'The readings cannot decide yet.' : out.i === g ? 'Your readings support what you expected.' : `Your readings speak against it. They fit this better: ${r.guess[out.i]}`}</b></p></>}</Say>
    {out && out.i !== null && <><div className="c5-sol"><Md>{r.why}</Md><h4>What is still open</h4><Md>{r.open}</Md><h4>Read more</h4><ul>{refs.map(s => <li key={s.text}>{s.url ? <a href={s.url} target="_blank" rel="noreferrer">{s.text}</a> : s.text}</li>)}</ul></div><div className="actions">{kept ? <a className="btn small" href={`#/workspace/${kept}`}>Open the project</a> : <Btn small onClick={() => void keep()}>Keep this as a project</Btn>}</div></>}</>
}

function Level({ n, c, b, guide, done }: { n: number; c: C; b: Desk; guide?: GuideStep[]; done: (n: number) => void }) {
  const [pts, put] = useState<Pt[]>([])
  if (n === 1) return <See b={b} steps={guide ?? c.see!} onDone={() => done(1)} />
  if (n === 2) { const m = c.measure, need = Math.min(3, m.t.at?.length ?? 3); return <><Md>{m.text}</Md><Readings b={b} t={m.t} pts={pts} put={put} />{pts.length >= need ? <Pick c={m.ask} seed={`${b.id}-2`} onRight={() => done(2)} /> : <p className="hint">Take at least {need} readings. Then there is a question about them.</p>}</> }
  if (n === 3) return <Calculate b={b} L={c.calc} onDone={() => done(3)} />
  if (n === 4) return <Steps d={c.derive} seed={`${b.id}-4`} onDone={() => done(4)} />
  return <Study b={b} r={c.research} onDone={() => done(5)} />
}
export default function Course({ bench, guide, start, more }: { bench: Bench; guide?: GuideStep[]; start?: number; more?: ReactNode }) {
  const lock = useRef(false), [busy, setBusy] = useState(false), b: Desk = { ...bench, busy, alone: async f => { if (lock.current) return; lock.current = true; setBusy(true); try { await f() } finally { lock.current = false; setBusy(false) } } }
  const [c, setC] = useState<C | null>(null), [fail, setFail] = useState(''), had = useLearned(), ok = (n: number) => had.has(levelKey(b.id, n)), [n, go] = useState(() => (start && start >= 1 && start <= 5 ? start : Math.min(5, [1, 2, 3, 4, 5].find(k => !ok(k)) ?? 1))), [seen, setSeen] = useState<number[]>([])
  useEffect(() => { let live = true; course(b.id).then(x => live && (x ? setC(x) : setFail('This laboratory has no course yet'))).catch(e => live && setFail((e as Error).message)); return () => { live = false } }, [b.id])
  useEffect(() => setSeen(s => (s.includes(n) ? s : [...s, n])), [n])
  if (fail) return <div className="dock-body guide"><p className="hint" role="alert">The course could not be opened: {fail}. Check your connection, then reload the page.</p>{more}</div>
  return <div className="dock-body guide c5"><nav className="c5-nav" aria-label="Levels of this course">{LEVELS.map((t, i) => <button key={t} type="button" aria-current={n === i + 1 ? 'step' : undefined} className={ok(i + 1) ? 'done' : ''} onClick={() => go(i + 1)}><i>{ok(i + 1) ? <Icon name="check" size={13} /> : i + 1}</i>{t}{ok(i + 1) && <span className="sr">, done</span>}</button>)}</nav>
    {!c ? <Loading>Opening the course</Loading> : <>{n === 1 && <p className="c5-aim">{c.aim}</p>}{seen.map(k => <section key={k} hidden={k !== n} className="c5-level" aria-label={`Level ${k}: ${LEVELS[k - 1]}`}><Level n={k} c={c} b={b} guide={guide} done={q => markLearned(levelKey(b.id, q))} /></section>)}{ok(n) && n < 5 && <p className="c5-on"><Icon name="check" size={16} /><span>Level {n} is done.</span><Btn small onClick={() => go(n + 1)}>Go on: {LEVELS[n]}</Btn></p>}</>}
    {more}</div>
}
