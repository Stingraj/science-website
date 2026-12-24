import { useEffect } from 'react'
import { DEPARTMENTS, lab, LABS } from '@/catalog'
import { CHALLENGES, JOURNEYS, challengeLink, trailLink } from '@/content'
import { COURSES, LEVELS, levelKey, reached } from '@/course'
import { Levels } from '@/ui/Levels'
import { useLearned } from '@/ui/Trail'
import { TOPICS } from '@/topics'
import { Icon } from '@/ui/kit'
import { Page } from '@/ui/Site'
import { Shot } from './Home'

const WHAT = ['The laboratory sets itself up and shows you what to look for.', 'You take readings, fill a table and find the rule in it.', 'New numbers each time. Your answer is checked, and you can compare it with the experiment.', 'You build the formula line by line, from what you already know.', 'You say what you expect, then your readings decide. At the end stands what nobody knows yet.']
export default function Learn({ id }: { id?: string }) {
  const done = useLearned(), of = (i: number) => LABS.filter(l => done.has(levelKey(l.id, i + 1))).length, begun = LABS.find(l => { const r = reached(l.id, done); return r.some(Boolean) && !r.every(Boolean) }), solved = CHALLENGES.filter(c => done.has(`challenge.${c.id}`)).length
  useEffect(() => { if (id) document.getElementById(`j-${id}`)?.scrollIntoView() }, [id])
  return <Page className="learn"><section className="plain-top"><h1>Learn by doing</h1><p>Take a laboratory through five levels, follow a journey across departments, or set yourself a challenge. If you would rather watch first, <a href="#/topics">{TOPICS.length} short films</a> show the same laboratories at work. Your progress is kept on this device.</p></section>
    <section className="band" id="levels"><header><h2>Five levels in every laboratory</h2><p>{begun ? <>You have begun <a href={`#/lab/${begun.id}?guide=1`}>{begun.title}</a>. Go on where you stopped.</> : 'Begin with any of them. No level is locked.'}</p></header><ol className="ladder">{LEVELS.map((t, i) => <li key={t}><h3>{t}</h3><p>{WHAT[i]}</p><small>{of(i) ? `Done in ${of(i)} of ${LABS.length}` : `In ${LABS.length} laboratories`}</small></li>)}</ol>
      <div className="guides">{DEPARTMENTS.map(d => <section key={d.id} style={{ '--accent': d.accent } as React.CSSProperties}><h3>{d.name}</h3><ul>{LABS.filter(l => l.dept === d.id && COURSES[l.id]).map(l => <li key={l.id}><a href={`#/lab/${l.id}?guide=1`}>{l.title}</a><Levels lab={l.id} /><small>{COURSES[l.id].aim}</small></li>)}</ul></section>)}</div></section>
    <section className="band"><header><h2>Journeys</h2></header>{JOURNEYS.map(j => <article key={j.id} id={`j-${j.id}`} className="trip"><header><h3>{j.title}</h3><p>{j.line}</p></header><ol>{j.steps.map((s, i) => { const ok = done.has(`${j.id}.${i + 1}`), l = lab(s.lab)!; return <li key={i} style={{ '--accent': DEPARTMENTS.find(d => d.id === l.dept)!.accent } as React.CSSProperties}><a href={trailLink(j, i)}><Shot id={s.lab} /><b>{l.title}{ok && <span className="tick"><Icon name="check" size={15} /><span className="sr">visited</span></span>}</b></a><p>{s.text}</p></li> })}</ol></article>)}</section>
    <section className="band"><header><h2>Challenges</h2><p>Reach the goal by experimenting. The laboratory reads its own instruments and tells you when you are there. {solved ? `You have solved ${solved} of ${CHALLENGES.length}.` : ''}</p></header><ul className="dares">{CHALLENGES.map(c => <li key={c.id} className={done.has(`challenge.${c.id}`) ? 'done' : ''}><h3><a href={challengeLink(c)}>{c.title}</a></h3><p>{c.goal}</p><small>{done.has(`challenge.${c.id}`) ? <><Icon name="check" size={15} /> Solved in {lab(c.lab)!.title}</> : lab(c.lab)!.title}</small></li>)}</ul></section></Page>
}
