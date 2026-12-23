import { useEffect, useMemo, useState } from 'react'
import { DEPARTMENTS, LABS, type DeptId } from '@/catalog'
import { LEVEL, TOPICS } from '@/topics'
import { useRoute } from '@/router'
import { useLearned } from '@/ui/Trail'
import { Page } from '@/ui/Site'
import { TopicCard } from '@/ui/TopicCard'

export default function Topics() {
  const r = useRoute(), [q, setQ] = useState(''), [dept, setDept] = useState<DeptId | ''>((r.query.get('in') as DeptId) ?? ''), [level, setLevel] = useState(0), done = useLearned(), seen = TOPICS.filter(t => done.has(`topic.${t.id}`)).length
  const to = (r.query.get('in') as DeptId) ?? ''; useEffect(() => setDept(to), [to])
  const key = useMemo(() => new Map(TOPICS.map(t => { const l = LABS.find(x => x.id === t.lab)!; return [t.id, `${t.title} ${t.line} ${l.title} ${l.tags} ${l.group}`.toLowerCase()] })), [])
  const w = q.toLowerCase().split(/\s+/).filter(Boolean), hit = TOPICS.filter(t => (!dept || t.dept === dept) && (!level || t.level === level) && w.every(v => key.get(t.id)!.includes(v)))
  return <Page className="topics"><section className="plain-top"><h1>{TOPICS.length} things worth seeing</h1><p>Each topic is a short film shot live inside a laboratory. The camera moves, the experiment runs, and the numbers you hear are read from it. Stop anywhere, turn the scene yourself, then take the controls.{seen > 0 && ` You have watched ${seen}.`}</p></section>
    <section className="band"><form className="t-find" role="search" onSubmit={e => e.preventDefault()}><input type="search" value={q} onChange={e => setQ(e.target.value)} placeholder="Try rainbow, heart, Mars" aria-label="Search the topics" />
      <div role="group" aria-label="Department">{[['', 'All'] as const, ...DEPARTMENTS.map(d => [d.id, d.name] as const)].map(([id, n]) => <button key={id} type="button" aria-pressed={dept === id} onClick={() => setDept(id as DeptId | '')}>{n}</button>)}</div>
      <div role="group" aria-label="Level">{[0, 1, 2, 3].map(n => <button key={n} type="button" aria-pressed={level === n} onClick={() => setLevel(n)}>{n ? LEVEL[n] : 'Any level'}</button>)}</div></form>
      <p className="sr" role="status">{hit.length} topics</p>
      {hit.length === 0 && <p className="none">Nothing matches. Try a broader word, or <button type="button" className="as-link" onClick={() => { setQ(''); setDept(''); setLevel(0) }}>show all topics</button>.</p>}
      {DEPARTMENTS.map(d => { const L = hit.filter(t => t.dept === d.id); return L.length ? <section key={d.id} className="t-shelf" style={{ '--accent': d.accent } as React.CSSProperties}><h2>{d.name}</h2><ul className="sheet">{L.map(t => <li key={t.id}><TopicCard t={t} done={done.has(`topic.${t.id}`)} /></li>)}</ul></section> : null })}</section></Page>
}
