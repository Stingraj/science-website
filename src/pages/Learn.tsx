import { useEffect } from 'react'
import { DEPARTMENTS, lab, LABS } from '@/catalog'
import { CHALLENGES, JOURNEYS, challengeLink, trailLink } from '@/content'
import guides from '@/guides.json'
import { useLearned } from '@/ui/Trail'
import { TOPICS } from '@/topics'
import { Icon } from '@/ui/kit'
import { Page } from '@/ui/Site'
import { Shot } from './Home'

export default function Learn({ id }: { id?: string }) {
  const done = useLearned(), G = guides as Record<string, string[]>, solved = CHALLENGES.filter(c => done.has(`challenge.${c.id}`)).length
  useEffect(() => { if (id) document.getElementById(`j-${id}`)?.scrollIntoView() }, [id])
  return <Page className="learn"><section className="plain-top"><h1>Learn by doing</h1><p>Follow a journey across departments, set yourself a challenge, or let a laboratory guide you step by step. If you would rather watch first, <a href="#/topics">{TOPICS.length} short films</a> show the same laboratories at work. Your progress is kept on this device.</p></section>
    <section className="band"><header><h2>Journeys</h2></header>{JOURNEYS.map(j => <article key={j.id} id={`j-${j.id}`} className="trip"><header><h3>{j.title}</h3><p>{j.line}</p></header><ol>{j.steps.map((s, i) => { const ok = done.has(`${j.id}.${i + 1}`), l = lab(s.lab)!; return <li key={i} style={{ '--accent': DEPARTMENTS.find(d => d.id === l.dept)!.accent } as React.CSSProperties}><a href={trailLink(j, i)}><Shot id={s.lab} /><b>{l.title}{ok && <span className="tick"><Icon name="check" size={15} /><span className="sr">visited</span></span>}</b></a><p>{s.text}</p></li> })}</ol></article>)}</section>
    <section className="band"><header><h2>Challenges</h2><p>Reach the goal by experimenting. The laboratory reads its own instruments and tells you when you are there. {solved ? `You have solved ${solved} of ${CHALLENGES.length}.` : ''}</p></header><ul className="dares">{CHALLENGES.map(c => <li key={c.id} className={done.has(`challenge.${c.id}`) ? 'done' : ''}><h3><a href={challengeLink(c)}>{c.title}</a></h3><p>{c.goal}</p><small>{done.has(`challenge.${c.id}`) ? <><Icon name="check" size={15} /> Solved in {lab(c.lab)!.title}</> : lab(c.lab)!.title}</small></li>)}</ul></section>
    <section className="band"><header><h2>Guided experiments</h2><p>Short tutorials inside a laboratory. Each step can set up the experiment for you, and many check what you did.</p></header><div className="guides">{DEPARTMENTS.map(d => <div key={d.id} style={{ '--accent': d.accent } as React.CSSProperties}><h3>{d.name}</h3><ul>{LABS.filter(l => l.dept === d.id && G[l.id]).map(l => <li key={l.id}><a href={`#/lab/${l.id}?guide=1`}>{l.title}</a><small>{G[l.id][0]}, and {G[l.id].length - 1} more</small></li>)}</ul></div>)}</div></section></Page>
}
