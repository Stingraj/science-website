import { useEffect, useRef, useState } from 'react'
import { DEPARTMENTS, lab } from '@/catalog'
import { markLearned } from '@/content'
import { LEVEL, TOPICS, script, topic as entryOf, type Entry } from '@/topics'
import { lasts, type Topic as T } from '@/topics/types'
import { address, useRoute } from '@/router'
import { taughtBy } from '@/theory'
import { Film, type FilmHandle } from '@/ui/Film'
import { EvidenceTag, Icon, Loading } from '@/ui/kit'
import { Page } from '@/ui/Site'
import { Md } from '@/ui/text'
import { useLearned } from '@/ui/Trail'
import { Still, TopicCard, mins } from '@/ui/TopicCard'

/** What to watch next: the author’s suggestions, then others from the same laboratory and department. */
export function after(t: Entry, also: string[] = []) { const L = [...also.map(entryOf), ...TOPICS.filter(q => q.lab === t.lab), ...TOPICS.slice(TOPICS.indexOf(t) + 1), ...TOPICS].filter((q): q is Entry => !!q && q.id !== t.id && (also.includes(q.id) || q.dept === t.dept)); return [...new Set(L)].slice(0, 3) }

export function Ask({ t }: { t: Pick<T, 'id' | 'ask'> }) {
  const [pick, set] = useState<number | null>(null), right = pick === t.ask.right
  return <section className="ask"><h2>Check yourself</h2><p id="ask-q">{t.ask.q}</p><div role="group" aria-labelledby="ask-q">{t.ask.a.map((a, i) => <button key={i} type="button" className={pick === null ? '' : i === t.ask.right ? 'right' : i === pick ? 'wrong' : ''} aria-pressed={pick === i} onClick={() => { set(i); if (i === t.ask.right) markLearned(`ask.${t.id}`) }}>{a}</button>)}</div><p role="status" className="ask-why">{pick !== null && <><b>{right ? 'Yes.' : 'Not quite.'}</b> {t.ask.why}</>}</p></section>
}
export default function Topic({ entry: e }: { entry: Entry }) {
  const [t, setT] = useState<T | null>(null), [fail, setFail] = useState(''), [now, setNow] = useState(0), h = useRef<FilmHandle>(null), done = useLearned(), l = lab(e.lab)!, r = useRoute(), first = Math.max(0, (parseInt(r.query.get('shot') ?? '1') || 1) - 1)
  useEffect(() => { let live = true; script(e).then(q => live && setT(q)).catch(x => setFail((x as Error).message)); return () => { live = false } }, [e.id])
  const next = after(e, t?.also), theory = taughtBy(e.id)
  return <Page className="topic" accent={DEPARTMENTS.find(d => d.id === e.dept)!.accent}>
    {t ? <Film key={t.id} topic={t} entry={l} start={Math.min(first, t.shots.length - 1)} handle={h} onShot={setNow} onEnd={() => markLearned(`topic.${t.id}`)} after={next[0] && <p className="film-next">Next: <a href={`#/topic/${next[0].id}`}>{next[0].title}</a></p>} /> : <section className="film wait"><Still id={e.id} eager />{fail ? <p className="stage-fail" role="alert">{fail}</p> : <Loading>Opening the film</Loading>}</section>}
    <article className="t-body">
      <header><h1>{e.title}</h1><p className="t-line">{e.line}</p><p className="t-meta"><span>{LEVEL[e.level]}</span><span>{mins(e.mins)}</span><span>Filmed live in <a href={`#/lab/${l.id}`}>{l.title}</a></span>{l.evidence.map(k => <EvidenceTag key={k} kind={k} />)}</p>{theory.length > 0 && <p className="t-theory">The theory behind it, step by step: {theory.map((c, i) => <span key={c.id}>{i > 0 && ', '}<a href={address(`/theory/${c.id}`)}>{c.title}</a></span>)}</p>}</header>
      {t && <><section className="t-deep"><Md>{t.deep}</Md></section>
        <section className="t-script"><h2>The film in words</h2><ol>{t.shots.map((s, i) => { const at = `${Math.round(t.shots.slice(0, i).reduce((a, q) => a + lasts(q), 0))} s`; return <li key={i} className={i === now ? 'on' : ''}><button type="button" onClick={() => h.current?.jump(i)} aria-label={`${at}, play shot ${i + 1}: ${s.title}`}><Icon name="play" size={14} /><span>{at}</span></button><div><h3>{s.title}</h3><p>{s.say.replace(/\{[^}]+\}/g, '(live value)')}</p></div></li> })}</ol></section>
        <Ask t={t} />
        <section className="t-src"><h2>Sources</h2><ul>{t.src.map((s, i) => <li key={i}>{s.url ? <a href={s.url} target="_blank" rel="noreferrer">{s.text}</a> : s.text}</li>)}<li>How the laboratory works, what it assumes and where it is wrong: <a href={`#/lab/${l.id}`}>{l.title}</a>, under Method.</li></ul></section></>}
      <section className="t-next"><h2>Watch next</h2><ul>{next.map(q => <li key={q.id}><TopicCard t={q} done={done.has(`topic.${q.id}`)} /></li>)}</ul></section>
    </article>
  </Page>
}
