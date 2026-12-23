import { useEffect, useMemo, useRef, useState } from 'react'
import { useLearned } from '@/ui/Trail'
import { CHAPTERS, PARTS, STAND, before, chapter, leads, type Entry } from '@/theory'
import { address, note, useMedia, useRoute } from '@/router'
import { Icon } from '@/ui/kit'
import { Page } from '@/ui/Site'
import '@/styles/theory.css'

const to = (c: Entry) => address(`/theory/${c.id}`)
/** The whole path at once: one row for each part, one dot for each chapter, and the threads that say what rests on what. */
function Map({ goal, look, done }: { goal: Entry | undefined; look: (c: Entry | null) => void; done: Set<string> }) {
  const box = useRef<HTMLDivElement>(null), [P, setP] = useState<{ w: number; h: number; at: Record<string, [number, number]> }>({ w: 0, h: 0, at: {} })
  useEffect(() => { const el = box.current!; const f = () => { const o = el.getBoundingClientRect(), at: Record<string, [number, number]> = {}; el.querySelectorAll<HTMLElement>('[data-c] i').forEach(i => { const r = i.getBoundingClientRect(); at[(i.parentElement as HTMLElement).dataset.c!] = [r.left - o.left + r.width / 2, r.top - o.top + r.height / 2] }); setP({ w: o.width, h: o.height, at }) }; f(); const R = new ResizeObserver(f); R.observe(el); void document.fonts?.ready.then(f); return () => R.disconnect() }, [])
  const base = useMemo(() => new Set(goal ? [goal.id, ...before(goal.id).map(c => c.id)] : []), [goal]), next = useMemo(() => new Set(goal ? leads(goal.id).map(c => c.id) : []), [goal])
  const line = (a: string, b: string) => { const p = P.at[a], q = P.at[b]; if (!p || !q) return ''; const dy = q[1] - p[1]; return Math.abs(dy) < 8 ? `M${p[0]} ${p[1]}C${p[0] + (q[0] - p[0]) * 0.3} ${p[1] - Math.min(17, Math.abs(q[0] - p[0]) * 0.12)} ${q[0] - (q[0] - p[0]) * 0.3} ${q[1] - Math.min(17, Math.abs(q[0] - p[0]) * 0.12)} ${q[0]} ${q[1]}` : `M${p[0]} ${p[1]}C${p[0]} ${p[1] + dy * 0.55} ${q[0]} ${q[1] - dy * 0.55} ${q[0]} ${q[1]}` }
  return <div className={`th-map ${goal ? 'aim' : ''}`} ref={box} onPointerLeave={() => look(null)}>
    <svg width={P.w} height={P.h} aria-hidden="true">{CHAPTERS.flatMap(c => c.needs.map(k => ({ k, c }))).sort((a, b) => +base.has(a.c.id) - +base.has(b.c.id)).map(({ k, c }) => <path key={`${k}-${c.id}`} d={line(k, c.id)} className={base.has(c.id) ? 'on' : ''} />)}</svg>
    {PARTS.map(p => <section key={p.id} aria-label={p.title}><h3>{p.title}</h3><ol>{p.chapters.map(c => <li key={c.id}><a href={to(c)} data-c={c.id} className={`${c.stand} ${done.has(`theory.${c.id}`) ? 'done' : ''} ${goal?.id === c.id ? 'aim-at' : base.has(c.id) ? 'aim-base' : next.has(c.id) ? 'aim-next' : ''}`} onPointerEnter={e => e.pointerType === 'mouse' && look(c)} onFocus={() => look(c)} onBlur={() => look(null)}><i /><span>{c.title}</span></a></li>)}</ol></section>)}
  </div>
}
/** Every word the path explains, with the chapter that explains it. */
function Words() {
  const [q, setQ] = useState(''), L = useMemo(() => CHAPTERS.flatMap(c => c.words.map(([w, d]) => ({ w, d, c }))).sort((a, b) => a.w.localeCompare(b.w, 'en')), []), w = q.trim().toLowerCase(), S = w ? L.filter(x => x.w.toLowerCase().includes(w) || x.d.toLowerCase().includes(w)) : L
  return <section className="band th-words" id="words"><header><h2>{L.length} words, explained in one sentence each</h2><p>Each belongs to the chapter in which it first appears.</p></header>
    <input type="search" value={q} onChange={e => setQ(e.target.value)} placeholder="Entropy, spin, boson …" aria-label="Search the words" /><p className="sr" role="status">{w ? `${S.length} words found` : ''}</p>
    {S.length ? <dl>{S.map(x => <div key={x.w}><dt><a href={to(x.c)}>{x.w}</a></dt><dd>{x.d}</dd></div>)}</dl> : <p className="none">No word here contains “{q}”.</p>}</section>
}
const GOALS = ['light', 'emc2', 'black-holes', 'uncertainty', 'bell', 'exclusion', 'computing', 'gauge', 'higgs', 'quantum-gravity']
export default function Theory() {
  const done = useLearned(), r = useRoute(), [seen, look] = useState<Entry | null>(null), asked = chapter(r.query.get('to') ?? undefined)?.id ?? '', [want, setWant] = useState(asked), goal = seen ?? chapter(want), wide = useMedia('(min-width: 1000px)'), n = CHAPTERS.filter(c => done.has(`theory.${c.id}`)).length, next = CHAPTERS.find(c => !done.has(`theory.${c.id}`)) ?? CHAPTERS[0]
  /* The choice is part of the address, so the way back and a shared link keep it. */
  useEffect(() => setWant(asked), [asked]); const choose = (id: string) => { setWant(id); note(id ? `/theory?to=${id}` : '/theory') }
  const way = want ? [...before(want), chapter(want)!] : []
  return <Page className="theory" accent="#5b95ff">
    <section className="plain-top"><h1>From a sliding book to the edge of knowledge</h1><p>Physics from the ground up, in {CHAPTERS.length} short chapters. Each one uses only what came before it. Each has a film, and three depths: the idea in everyday words, an example with numbers, and the mathematics. You choose how deep you go.</p>
      <div className="top-act"><a className="btn primary" href={to(next)}>{n ? `Go on: ${next.title}` : 'Start at the beginning'}</a>{n > 0 && <span>{n} of {CHAPTERS.length} chapters understood</span>}</div></section>
    <section className="band wide th-over"><header><h2>{wide ? 'What rests on what' : 'Find your way'}</h2>{wide && <p className="th-say" aria-live="off">{goal ? <><b>{goal.title}.</b> {goal.line} It rests on {before(goal.id).length} other chapters.</> : 'Point at a chapter to see everything it rests on. Click to open it.'}</p>}</header>
      {wide && <><Map goal={goal} look={look} done={done} /><p className="th-key"><span className="tested"><i />{STAND.tested}</span><span className="open"><i />{STAND.open}</span><span className="untested"><i />{STAND.untested}</span></p></>}
      <div className="th-way"><label htmlFor="th-goal">I want to understand</label><select id="th-goal" value={want} onChange={e => choose(e.target.value)}><option value="">choose something</option><optgroup label="Often asked">{GOALS.map(chapter).map(c => c && <option key={c.id} value={c.id}>{c.title}</option>)}</optgroup>{PARTS.map(p => <optgroup key={p.id} label={p.title}>{p.chapters.filter(c => !GOALS.includes(c.id)).map(c => <option key={c.id} value={c.id}>{c.title}</option>)}</optgroup>)}</select>
        {way.length > 0 && <div role="status"><p>The shortest way there has {way.length} {way.length === 1 ? 'chapter' : 'chapters'}{way.some(c => done.has(`theory.${c.id}`)) ? `, and you know ${way.filter(c => done.has(`theory.${c.id}`)).length} of them` : ''}.</p><ol>{way.map(c => <li key={c.id} className={done.has(`theory.${c.id}`) ? 'done' : ''}><a href={to(c)}>{c.title}</a></li>)}</ol></div>}</div></section>
    {PARTS.map((p, i) => <section key={p.id} className="band th-part" id={`part-${p.id}`}><header><h2>{i + 1}. {p.title}</h2><p>{p.line}</p></header><ol start={p.chapters[0].n}>{p.chapters.map(c => <li key={c.id} value={c.n}><a href={to(c)}><b>{c.title}{done.has(`theory.${c.id}`) && <span className="tick"><Icon name="check" size={15} /><span className="sr">understood</span></span>}</b><small>{c.line}</small></a>{c.stand !== 'tested' && <span className={`stand ${c.stand}`}><i />{STAND[c.stand]}</span>}</li>)}</ol></section>)}
    <Words />
  </Page>
}
