import { useEffect, useMemo, useRef, useState } from 'react'
import { markLearned } from '@/content'
import { lab } from '@/catalog'
import { Paper } from '@/atlas/ui/paper'
import { address } from '@/router'
import { STAND, CHAPTERS, before, leads, partOf, read, type Entry } from '@/theory'
import { fill, gloss } from '@/theory/text'
import type { Chapter as C } from '@/theory/types'
import { script, topic } from '@/topics'
import type { Topic } from '@/topics/types'
import { Film, type FilmHandle } from '@/ui/Film'
import { Btn, Icon } from '@/ui/kit'
import { Page } from '@/ui/Site'
import { Md, Tex } from '@/ui/text'
import { useLearned } from '@/ui/Trail'
import '@/styles/theory.css'

const KEY = 'science.depth', DEPTHS = [['The idea', 'in everyday words'], ['With numbers', 'an example worked out'], ['Mathematics', 'where it comes from']] as const
const deep = () => { try { return Math.min(3, Math.max(1, +(localStorage.getItem(KEY) ?? 1) || 1)) } catch { return 1 } }
const Links = ({ L }: { L: Entry[] }) => { const done = useLearned(); return <>{L.map(c => <a key={c.id} href={address(`/theory/${c.id}`)} className={done.has(`theory.${c.id}`) ? 'done' : ''}>{c.title}{done.has(`theory.${c.id}`) && <Icon name="check" size={13} />}</a>)}</> }
function Ask({ c, e }: { c: C; e: Entry }) {
  const [pick, set] = useState<number | null>(null), right = pick === c.ask.right
  return <section className="ask"><h2>Check yourself</h2><p id="ask-q">{c.ask.q}</p><div role="group" aria-labelledby="ask-q">{c.ask.a.map((a, i) => <button key={i} type="button" className={pick === null ? '' : i === c.ask.right ? 'right' : i === pick ? 'wrong' : ''} aria-pressed={pick === i} onClick={() => { set(i); if (i === c.ask.right) markLearned(`theory.${e.id}`) }}>{a}</button>)}</div><p role="status" className="ask-why">{pick !== null && <><b>{right ? 'Yes.' : 'Not quite.'}</b> {c.ask.why}{right && ' This chapter now counts as understood.'}</>}</p></section>
}
export default function Chapter({ entry: e }: { entry: Entry }) {
  const [c, setC] = useState<C | null>(null), [t, setT] = useState<Topic | null>(null), [fail, setFail] = useState(''), [d, setD] = useState(deep), [asked, jump] = useState(0), h = useRef<FilmHandle>(null), box = useRef<HTMLDivElement>(null), film = topic(e.film)!, p = partOf(e), prev = CHAPTERS[e.n - 2], next = CHAPTERS[e.n]
  useEffect(() => { let live = true; Promise.all([read(e), script(film)]).then(([a, b]) => { if (live) { setC(a); setT(b) } }).catch(x => live && setFail((x as Error).message)); return () => { live = false } }, [e, film])
  /* A film that has been scrolled out of sight stops, so that nothing moves and nothing is computed while one reads. */
  useEffect(() => { const el = box.current; if (!el) return; const o = new IntersectionObserver(([q]) => { if (!q.isIntersecting && h.current?.state().playing && !document.fullscreenElement) h.current.run(false) }, { threshold: 0.12 }); o.observe(el); return () => o.disconnect() }, [c])
  const text = useMemo(() => c && { see: gloss(c.see, e), work: fill(c.num.work, c.num.v()), eq: c.num.eq }, [c, e]), want = useRef(0), choose = (n: number) => { want.current = n; setD(n); jump(k => k + 1); try { localStorage.setItem(KEY, String(n)) } catch { /* private windows may refuse storage */ } }
  /* Whoever asks for a depth is taken there, and a screen reader goes along. */
  useEffect(() => { const s = want.current && document.getElementById(`depth-${want.current}`); want.current = 0; if (!s) return; s.querySelector('h2')?.focus({ preventScroll: true }); s.scrollIntoView({ block: 'start', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }) }, [asked])
  if (fail) return <Page className="topic" accent="#5b95ff"><section className="plain-top" role="alert"><h1>This chapter could not be opened</h1><p>{fail}. Check your connection, then try again.</p><div className="top-act"><Btn tone="primary" onClick={() => location.reload()}>Try again</Btn></div></section></Page>
  if (!c || !t || !text) return <Paper accent="#5b95ff" />
  const base = before(e.id), out = leads(e.id)
  return <Page className="topic chapter" accent="#5b95ff">
    <header className="c-top"><p className="t-path"><a href={address('/theory')}>Theory</a><a href={`${address('/theory')}?to=${e.id}`}>{p.title}</a><span>Chapter {e.n} of {CHAPTERS.length}</span></p><h1>{e.title}</h1><p className="t-line">{e.line}</p></header>
    <div className="c-film" ref={box}><Film key={`${e.id}-${t.id}`} topic={t} entry={lab(film.lab)!} start={Math.min(c.at ?? 0, t.shots.length - 1)} handle={h} wait after={<p className="film-next">Now read on below, or go to <a href={next ? address(`/theory/${next.id}`) : address('/theory')}>{next ? next.title : 'the map of all chapters'}</a>.</p>} /></div>
    <article className="c-body">
      <div className="c-depth" role="group" aria-label="How deep do you want to go?">{DEPTHS.map(([a, b], i) => <button key={a} type="button" aria-pressed={d > i} className={d === i + 1 ? 'here' : ''} onClick={() => choose(i + 1)}><b>{a}</b><span>{b}</span></button>)}</div>
      <div className="c-main">
        <section className="c-see" id="depth-1"><h2 className="sr" tabIndex={-1}>The idea</h2><Md>{text.see}</Md></section>
        {d > 1 && <section className="c-num" id="depth-2"><h2 tabIndex={-1}>With numbers</h2><div className="c-eq" tabIndex={0} role="group" aria-label="Formula"><Tex block>{text.eq}</Tex></div><Md>{c.num.say}</Md><h3>An example</h3><Md>{text.work}</Md></section>}
        {d > 2 && <section className="c-maths t-deep" id="depth-3"><h2 tabIndex={-1}>The mathematics</h2><Md>{c.maths}</Md></section>}
        {d < 3 && <p className="c-more"><button type="button" onClick={() => choose(d + 1)}>{d === 1 ? 'Go deeper: an example with numbers' : 'Go deeper: the mathematics'}</button></p>}
        <Ask key={e.id} c={c} e={e} />
      </div>
      <aside className="c-side" aria-label="About this chapter">
        <section className={`c-stand ${e.stand}`}><h2><i />{STAND[e.stand]}</h2><h3>How we know</h3><Md>{c.how}</Md><h3>Where it ends</h3><Md>{c.limits}</Md></section>
        {c.words.length > 0 && <section><h2>New words</h2><dl>{c.words.map(([w, q]) => <div key={w}><dt>{w}</dt><dd>{q}</dd></div>)}</dl></section>}
        <section className="c-links"><h2>Its place on the path</h2><dl>{e.needs.length > 0 && <div><dt>Rests directly on</dt><dd><Links L={base.filter(q => e.needs.includes(q.id))} /></dd></div>}{out.length > 0 && <div><dt>Leads to</dt><dd><Links L={out} /></dd></div>}<div><dt>Try it yourself</dt><dd><a href={`#/lab/${film.lab}`}>{lab(film.lab)!.title}</a></dd></div></dl></section>
        <section className="t-src"><h2>Read more</h2><ul>{c.src.map(s => <li key={s.text}><a href={s.url} target="_blank" rel="noreferrer">{s.text}</a></li>)}</ul></section>
      </aside>
      <nav className="t-step" aria-label="Chapters">{prev ? <a href={address(`/theory/${prev.id}`)}><Icon name="left" size={16} />{prev.title}</a> : <span />}<a href={address('/theory')}>All chapters</a>{next ? <a href={address(`/theory/${next.id}`)}>{next.title}<Icon name="right" size={16} /></a> : <span />}</nav>
    </article>
  </Page>
}
