import { LABS, type Dept as D } from '@/catalog'
import guides from '@/guides.json'
import { CHALLENGES } from '@/content'
import { CHAPTERS, PARTS } from '@/theory'
import { filmsOf, TOPICS } from '@/topics'
import { EvidenceTag } from '@/ui/kit'
import { Page } from '@/ui/Site'
import { useLearned } from '@/ui/Trail'
import { ATLAS } from '@/atlas/names'
import { whole } from '@/atlas/text'
import { address } from '@/router'
import '@/styles/atlas.css'
import { Shot } from './Home'
import { TopicCard } from '@/ui/TopicCard'

const LEAD: Record<string, [string, string, string]> = { research: ['cell', 'power-stations', 'A cell, cut open'], physics: ['waves', 'young-s-double-slit', 'Light through two slits'], space: ['blackhole', 'edge-on-as-in-the-cinema', 'Light bent around a black hole'], computing: ['complex', 'peaks-pits-and-whirls', 'A function of complex numbers'] }
/** Work that belongs to a department but cannot run yet. Said plainly instead of shown as a button that does nothing. */
const MISSING: Record<string, { title: string; text: string; link?: [string, string] }[]> = {
  research: [{ title: 'Scientific Discovery', text: 'Hypotheses, observations, references and results live in your workspace, where every department can reach them.', link: ['Open the workspace', '#/workspace'] }],
  computing: [{ title: 'AI Research Studio: not available', text: 'It needs a language-model service and an account to pay for it. Neither is connected, so nothing here answers questions of your own. The texts you read were prepared beforehand with the help of AI and cite their sources.', link: ['See what works and what does not', '#/about/status'] }],
}
export default function Dept({ dept: d }: { dept: D }) {
  const L = LABS.filter(l => l.dept === d.id), groups = d.labs.map(g => [g, L.filter(l => l.group === g)] as const).filter(g => g[1].length), [id, pre, cap] = LEAD[d.id], films = TOPICS.filter(t => t.dept === d.id), done = useLearned(), next = [...films.filter(t => t.level === 1 && !done.has(`topic.${t.id}`)), ...films].filter((t, i, a) => a.indexOf(t) === i).slice(0, 4)
  return <Page accent={d.accent} className={`dept dept-${d.id}`}>
    <section className="dept-top"><Shot id={id} eager /><div><h1>{d.name}</h1><p>{d.intro}</p><p className="hint">Behind this text: <a href={`#/lab/${id}?preset=${pre}`}>{cap}</a></p></div></section>
    <section className="band dept-films"><header><h2>See it first</h2><p><a href={`#/topics?in=${d.id}`}>All {films.length} films in this department</a></p></header><ul className="sheet">{next.map(t => <li key={t.id}><TopicCard t={t} done={done.has(`topic.${t.id}`)} /></li>)}</ul></section>
    {d.id === 'physics' && <section className="band dept-atlas"><header><h2>The theory, step by step</h2><p>{CHAPTERS.length} chapters, each resting only on earlier ones. <a href={address('/theory')}>See the whole map</a></p></header><ul className="kind-list">{PARTS.map(q => <li key={q.id}><a href={address(`/theory/${q.chapters[0].id}`)} style={{ '--c': '#5b95ff' } as React.CSSProperties}><b>{q.title}</b><span>{q.chapters.length}</span><small>{q.line}</small></a></li>)}</ul></section>}
    {ATLAS.some(k => k.dept === d.id) && <section className="band dept-atlas"><header><h2>Real things, one page each</h2><p><a href={address('/atlas')}>See them all on one map of sizes</a></p></header><ul className="kind-list">{ATLAS.filter(k => k.dept === d.id).map(k => <li key={k.id}><a href={address(`/atlas/${k.id}`)} style={{ '--c': k.color } as React.CSSProperties}><b>{k.many}</b><span>{whole(k.n)}</span><small>{k.line}</small></a></li>)}</ul></section>}
    <div className="dept-body"><nav aria-label={`${d.name} laboratories by subject`}><ul>{groups.map(([g, q]) => <li key={g}><a href={`#/dept/${d.id}`} onClick={e => { e.preventDefault(); const t = document.getElementById(`g-${g.replace(/\W+/g, '-')}`); t?.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); t?.querySelector<HTMLElement>('h2')?.focus({ preventScroll: true }) }}>{g}<small>{q.length}</small></a></li>)}</ul></nav>
      <div>{groups.map(([g, q]) => <section key={g} id={`g-${g.replace(/\W+/g, '-')}`} className="shelf"><h2 tabIndex={-1}>{g}</h2><ul>{q.map(l => { const n = (guides as Record<string, string[]>)[l.id]?.length, c = CHALLENGES.find(x => x.lab === l.id), f = filmsOf(l.id); return <li key={l.id} className="lab-row"><a className="pic" href={`#/lab/${l.id}`} tabIndex={-1} aria-hidden="true"><Shot id={l.id} /></a><div><h3><a href={`#/lab/${l.id}`}>{l.title}</a></h3><p>{l.blurb}</p><p className="lab-meta">{l.evidence.map(k => <EvidenceTag key={k} kind={k} />)}{f.slice(0, 2).map(t => <a key={t.id} href={`#/topic/${t.id}`}>Film: {t.title}</a>)}{!!n && <a href={`#/lab/${l.id}?guide=1`}>Guide in {n} steps</a>}{c && <a href={`#/lab/${c.lab}?challenge=${c.id}${c.preset ? `&preset=${c.preset}` : ''}`}>Challenge: {c.title}</a>}</p></div></li> })}</ul></section>)}
        {MISSING[d.id]?.map(m => <section key={m.title} className="shelf note"><h2>{m.title}</h2><p>{m.text}</p>{m.link && <p><a href={m.link[1]}>{m.link[0]}</a></p>}</section>)}</div></div>
  </Page>
}
