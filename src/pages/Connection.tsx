import { useEffect, useMemo, useRef, useState } from 'react'
import { lab } from '@/catalog'
import { CONNECTIONS, THEMES, open, type Link } from '@/connections'
import { SOURCES } from '@/connections/sources'
import { script, type Connection as C } from '@/connections/types'
import { markLearned } from '@/content'
import { address, useRoute } from '@/router'
import { LEVEL, topic } from '@/topics'
import { legAt, until } from '@/topics/types'
import { ConnectionCard, Strip, tint } from '@/ui/ConnectionCard'
import { Film, type FilmHandle } from '@/ui/Film'
import { EvidenceTag, Icon, Loading } from '@/ui/kit'
import { Page } from '@/ui/Site'
import { Md } from '@/ui/text'
import { useLearned } from '@/ui/Trail'
import { mins } from '@/ui/TopicCard'
import { Ask } from './Topic'
import '@/styles/connections.css'

/** What to watch next: films that share a laboratory with this one come first. */
export const after = (c: Link) => CONNECTIONS.filter(q => q.id !== c.id).map(q => ({ q, n: q.labs.filter(l => c.labs.includes(l)).length * 2 + (q.theme === c.theme ? 1 : 0) + (CONNECTIONS.indexOf(q) > CONNECTIONS.indexOf(c) ? 0.5 : 0) })).sort((a, b) => b.n - a.n).slice(0, 3).map(x => x.q)
export default function Connection({ entry: e }: { entry: Link }) {
  const [c, setC] = useState<C | null>(null), [fail, setFail] = useState(''), [now, setNow] = useState(0), h = useRef<FilmHandle>(null), done = useLearned(), r = useRoute(), first = Math.max(0, (parseInt(r.query.get('shot') ?? '1') || 1) - 1)
  useEffect(() => { let live = true; open(e).then(q => live && setC(q)).catch(x => setFail((x as Error).message)); return () => { live = false } }, [e.id])
  const t = useMemo(() => (c ? script(c) : null), [c]), next = after(e), act = e.from.findLastIndex(k => k <= now), more = (c?.also ?? []).map(topic).filter(q => !!q), marks = [...new Set(e.labs.flatMap(l => lab(l)!.evidence))], shelf = THEMES.find(q => q[0] === e.theme)!
  return <Page className="topic connection" accent={tint(e.labs[Math.max(0, act)])}>
    {t ? <Film key={t.id} topic={t} entry={lab(e.labs[0])!} start={Math.min(first, t.shots.length - 1)} handle={h} onShot={setNow} onEnd={() => markLearned(`link.${e.id}`)} after={next[0] && <p className="film-next">Next: <a href={address(`/connections/${next[0].id}`)}>{next[0].title}</a></p>} /> : <section className="film wait"><Strip c={e} eager />{fail ? <p className="stage-fail" role="alert">{fail}</p> : <Loading>Opening the film</Loading>}</section>}
    <article className="t-body">
      <header><p className="t-up"><a href={address('/connections')}>Connections</a> {shelf[1]}</p><h1>{e.title}</h1><p className="t-line">{e.line}</p><p className="t-meta"><span>{LEVEL[e.level]}</span><span>{mins(e.mins)}</span><span>Filmed live in {e.labs.length} laboratories</span>{marks.map(k => <EvidenceTag key={k} kind={k} />)}</p></header>
      <section className="c-places"><h2>The same idea in {['', '', 'two', 'three', 'four', 'five'][e.labs.length]} places</h2><p>{e.thread}</p><ol>{e.labs.map((l, i) => <li key={l} className={i === act ? 'on' : ''} style={{ '--accent': tint(l) } as React.CSSProperties}><button type="button" onClick={() => h.current?.jump(e.from[i])} aria-label={`Play the part in: ${lab(l)!.title}`}><img src={`./shots/connections/${e.id}.${i + 1}.webp`} alt="" width="360" height="450" /></button><h3><a href={`#/lab/${l}`}>{lab(l)!.title}</a></h3><p>{c?.acts[i].here}</p></li>)}</ol></section>
      {c && t && <><section className="t-deep"><Md>{c.deep}</Md></section>
        <section className="t-script"><h2>The film in words</h2><ol>{t.shots.map((s, i) => { const at = `${Math.round(until(t, i))} s`, n = legAt(t, i), a = c.acts[n], here = t.legs![n].from === i; return <li key={i} className={`${i === now ? 'on' : ''} ${here ? 'leg' : ''}`}>{here && <p className="c-way" style={{ '--accent': tint(a.lab) } as React.CSSProperties}><b>{lab(a.lab)!.title}</b>{a.over && ` ${a.over}`}</p>}<button type="button" onClick={() => h.current?.jump(i)} aria-label={`${at}, play shot ${i + 1}: ${s.title}`}><Icon name="play" size={14} /><span>{at}</span></button><div><h3>{s.title}</h3><p>{s.say.replace(/\{[^}]+\}/g, '(live value)')}</p></div></li> })}</ol></section>
        <Ask t={c} />
        <section className="t-src"><h2>Sources</h2><ul>{c.src.map(k => <li key={k}><a href={SOURCES[k].url} target="_blank" rel="noreferrer">{SOURCES[k].text}</a></li>)}<li>Values marked as live are read from the running experiments. What each laboratory assumes and where it is wrong stands there under Method.</li></ul>
          <details><summary>Where the other numbers come from</summary><ul>{c.sums.map(([q, from], i) => <li key={i}>“{q}” {typeof from === 'number' ? 'was calculated and compared with the text' : <>stands in: <a href={SOURCES[from].url} target="_blank" rel="noreferrer">{SOURCES[from].text}</a></>}</li>)}</ul></details>
          {more.length > 0 && <><h2>Closer to one subject</h2><ul>{more.map(q => <li key={q.id}><a href={`#/topic/${q.id}`}>{q.title}</a>: {q.line}</li>)}</ul></>}</section></>}
      <section className="t-next"><h2>Watch next</h2><ul>{next.map(q => <li key={q.id}><ConnectionCard c={q} done={done.has(`link.${q.id}`)} /></li>)}</ul></section>
    </article>
  </Page>
}
