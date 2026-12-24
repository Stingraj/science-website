import { useEffect, useMemo, useRef, useState } from 'react'
import { DEPARTMENTS } from '@/catalog'
import { encodeState } from '@/core/files'
import { fmt } from '@/core/units'
import { KINDS, kind } from '@/atlas'
import { things } from '@/atlas/get'
import { stageOf } from '@/atlas/scenes'
import type { Kind, Measure, PageText, Thing as T } from '@/atlas/types'
import { address, go, route, useRoute } from '@/router'
import { useWorkspace } from '@/workspace/store'
import { Film, type FilmHandle } from '@/ui/Film'
import { Btn, EvidenceTag, Icon } from '@/ui/kit'
import { Page } from '@/ui/Site'
import { lasts } from '@/topics/types'
import { Paper } from '@/atlas/ui/paper'
import '@/styles/atlas.css'

const spread = new WeakMap<T[], Map<string, { lo: number; hi: number; bins: number[]; n: number }>>(), BINS = 44
/** How the values of all objects of a kind are spread, in equal steps. */
function shape(all: T[], key: string, m: Measure) {
  let s = spread.get(all); if (!s) spread.set(all, (s = new Map())); let d = s.get(key); if (d) return d
  const v = all.map(t => m.of(t.row)).filter((x): x is number => x !== null && x !== undefined && Number.isFinite(x) && (!m.log || x > 0)).map(x => (m.log ? Math.log10(x) : x)); let lo = Infinity, hi = -Infinity; for (const x of v) { if (x < lo) lo = x; if (x > hi) hi = x }
  const bins = new Array<number>(BINS).fill(0); for (const x of v) bins[Math.min(BINS - 1, Math.floor(((x - lo) / (hi - lo || 1)) * BINS))]++; d = { lo, hi, bins, n: v.length }; s.set(key, d); return d
}
const word = (x: number, m: Measure) => (m.show ? m.show(+x.toPrecision(2)) : `${fmt(+x.toPrecision(2))} ${m.unit}`)
function Strip({ all, id, m, t }: { all: T[]; id: string; m: Measure; t: T }) {
  const v = m.of(t.row); if (v === null || v === undefined || (m.log && v <= 0)) return null; const d = shape(all, id, m); if (d.n < 12) return null
  const x = ((m.log ? Math.log10(v) : v) - d.lo) / (d.hi - d.lo || 1), top = Math.max(...d.bins), un = (z: number) => (m.log ? 10 ** z : z)
  return <div className="strip" aria-hidden="true"><svg viewBox={`0 0 ${BINS} 20`} preserveAspectRatio="none">{d.bins.map((b, i) => b > 0 && <rect key={i} x={i + 0.08} width={0.84} y={20 - Math.max(0.9, 20 * Math.sqrt(b / top))} height={Math.max(0.9, 20 * Math.sqrt(b / top))} className={i === Math.min(BINS - 1, Math.floor(x * BINS)) ? 'on' : ''} />)}</svg><i style={{ left: `${x * 100}%` }} /><span>{word(un(d.lo), m)}</span><span>{word(un(d.hi), m)}</span></div>
}
/** Things of known size, as the logarithm of metres. */
const MARKS: [number, string][] = [[-14.8, 'Proton'], [-10, 'Atom'], [-7, 'Virus'], [-4.1, 'Hair'], [0.23, 'Person'], [3.95, 'Everest'], [7.105, 'Earth'], [9.143, 'Sun'], [11.47, 'Earth’s orbit']]
const Ladder = ({ t, k }: { t: T; k: Kind }) => { if (!t.size) return null; const x = Math.log10(t.size), at = (v: number) => `${((v + 15.2) / 27.8) * 100}%`; return <section className="t-size"><h2>Its place among all sizes</h2><a href={address(`/atlas?at=${k.id}/${t.id}`)}><span className="axis" aria-hidden="true">{MARKS.map(([v, n]) => <span key={n} style={{ left: at(v) }}><i />{n}</span>)}</span><b style={{ left: at(x) }}><i />{t.name}<span className="sr"> on the map of sizes</span></b></a><p className="hint">Each step to the right makes a thing ten times larger. Open the map to see its neighbours.</p></section> }

export default function Thing({ kind: kid, id }: { kind: string; id: string }) {
  const k = kind(kid)!, [all, setAll] = useState<T[] | null>(null), [fail, setFail] = useState(''), [now, setNow] = useState(0), [away, setAway] = useState(false), h = useRef<FilmHandle>(null), r = useRoute(), first = Math.max(0, (parseInt(r.query.get('shot') ?? '1') || 1) - 1)
  useEffect(() => { let live = true; things(kid).then(L => live && setAll(L)).catch(e => live && setFail((e as Error).message)); return () => { live = false } }, [kid])
  const i = all ? all.findIndex(t => t.id === id) : -1, t = all?.[i], page = useMemo<PageText | null>(() => (t && all ? k.page(t, all) : null), [t, all, k]), stage = useMemo(() => (page ? stageOf(k, page) : null), [page, k]), d = DEPARTMENTS.find(x => x.id === k.dept)!
  useEffect(() => { if (page) document.title = `${page.title}, ${k.one} | SCIENCE` }, [page, k])
  if (all && !t) return <Page className="topic" accent={d.accent}><section className="plain-top"><h1>There is no page for this {k.one}</h1><p>The address may be mistyped. Look through all <a href={address(`/atlas/${k.id}`)}>{k.many.toLowerCase()}</a>, or search the <a href={address('/atlas')}>atlas</a>.</p></section></Page>
  if (fail) return <Page className="topic" accent={d.accent}><section className="plain-top" role="alert"><h1>This page could not be opened</h1><p>{fail}. Check your connection, then try again.</p><div className="top-act"><Btn tone="primary" onClick={() => location.reload()}>Try again</Btn></div></section></Page>
  if (!page || !t || !all || !stage) return <Paper accent={d.accent} />
  const v = page.visit, leave = { to: `/lab/${v.lab}${v.set ? `?s=${encodeState({ p: v.set })}` : ''}`, text: v.text }, step = (n: number) => all[(i + n + all.length) % all.length]
  return <Page className="topic thing" accent={k.color}>
    <Film key={page.film.id} topic={page.film} entry={stage} start={Math.min(first, page.film.shots.length - 1)} handle={h} onShot={setNow} leave={leave} after={<p className="film-next">Next: <a href={address(`/atlas/${k.id}/${step(1).id}`)}>{step(1).name}</a></p>} />
    <article className="t-body">
      <header><p className="t-path"><a href={address('/atlas')}>Atlas</a><a href={address(`/atlas/${k.id}`)}>{k.many}</a></p><h1>{page.title}</h1><p className="t-line">{page.line}</p><p className="t-meta"><EvidenceTag kind="published" /><span>This page and its flight are put together by the computer from published values. No person has checked it one by one.</span></p></header>
      <section className="t-about">{page.about.map((a, n) => <p key={n}>{a}</p>)}
        {page.unknown.length > 0 && <div className="t-unknown"><h2>Not known, or not in the data used here</h2><ul>{page.unknown.map(u => <li key={u}>{u}</li>)}</ul></div>}
        <div className="t-near"><h2>Go on from here</h2><dl>{page.near.map(n => <div key={n.why}><dt>{n.why}</dt><dd>{n.list.map(([a, b, c]) => <a key={`${a}/${b}`} href={address(`/atlas/${a}/${b}`)}>{c}</a>)}</dd></div>)}<div><dt>In a laboratory</dt><dd><a href={`#${leave.to}`}>{leave.text}</a></dd></div></dl></div></section>
      <section className="t-facts"><h2>Its values</h2><dl>{page.facts.map((f, n) => <div key={n}><dt>{f.label}</dt><dd>{f.value}{f.note && <small>{f.note}</small>}</dd>{f.m && k.measures[f.m] && <Strip all={all} id={f.m} m={k.measures[f.m]} t={t} />}</div>)}</dl>{page.facts.some(f => f.m) && <p className="hint">The small charts show all {k.many.toLowerCase()} with a known value. The bright bar is the one that holds {t.name}.</p>}</section>
      <Ladder t={t} k={k} />
      <section className="t-script"><h2>The film in words</h2><ol>{page.film.shots.map((s, n) => { const at = `${Math.round(page.film.shots.slice(0, n).reduce((a, q) => a + lasts(q), 0))} s`; return <li key={n} className={n === now ? 'on' : ''}><button type="button" onClick={() => h.current?.jump(n)} aria-label={`${at}, play shot ${n + 1}: ${s.title}`}><Icon name="play" size={14} /><span>{at}</span></button><div><h3>{s.title}</h3><p>{s.say.replace(/\{[^}]+\}/g, '(live value)')}</p></div></li> })}</ol></section>
      <section className="t-src"><h2>Sources, and how it was made</h2><ul>{page.src.map((s, n) => <li key={n}>{s.url ? <a href={s.url} target="_blank" rel="noreferrer">{s.text}</a> : s.text}</li>)}{page.how.map(q => <li key={q}>{q}</li>)}</ul></section>
      <nav className="t-step" aria-label={k.many}><a href={address(`/atlas/${k.id}/${step(-1).id}`)}><Icon name="left" size={16} />{step(-1).name}</a><Btn disabled={away} onClick={() => { const K = KINDS[Math.floor(Math.random() * KINDS.length)], here = route().key; setAway(true); things(K.id).then(L => { if (route().key === here) go(`/atlas/${K.id}/${L[Math.floor(Math.random() * L.length)].id}`) }).catch(e => useWorkspace.getState().toast(`${(e as Error).message}. Try again.`, 'error')).finally(() => setAway(false)) }}>Take me anywhere</Btn><a href={address(`/atlas/${k.id}/${step(1).id}`)}>{step(1).name}<Icon name="right" size={16} /></a></nav>
    </article>
  </Page>
}
