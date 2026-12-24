import { useMemo, useState } from 'react'
import { LABS } from '@/catalog'
import { CONNECTIONS, THEMES, type ThemeId } from '@/connections'
import { useRoute, useMedia } from '@/router'
import { ConnectionCard } from '@/ui/ConnectionCard'
import { ConnectionMap } from '@/ui/ConnectionMap'
import { Page } from '@/ui/Site'
import { useLearned } from '@/ui/Trail'
import '@/styles/connections.css'

export default function Connections() {
  const r = useRoute(), [q, setQ] = useState(''), [theme, setTheme] = useState<ThemeId | ''>(''), [at, setAt] = useState(LABS.some(l => l.id === r.query.get('lab')) ? r.query.get('lab')! : ''), done = useLearned(), wide = useMedia('(min-width:720px)'), seen = CONNECTIONS.filter(c => done.has(`link.${c.id}`)).length
  const key = useMemo(() => new Map(CONNECTIONS.map(c => [c.id, `${c.title} ${c.line} ${c.thread} ${c.labs.map(l => { const x = LABS.find(y => y.id === l)!; return `${x.title} ${x.tags}` }).join(' ')}`.toLowerCase()])), [])
  const w = q.toLowerCase().split(/\s+/).filter(Boolean), hit = CONNECTIONS.filter(c => (!theme || c.theme === theme) && (!at || c.labs.includes(at)) && w.every(v => key.get(c.id)!.includes(v))), clear = () => { setQ(''); setTheme(''); setAt('') }
  return <Page className="connections"><section className="plain-top"><h1>Everything is connected</h1><p>{CONNECTIONS.length} films that walk from one laboratory into another and show the same idea at work in both: in a guitar string and in an atom, in a falling apple and in the Moon. Every shot runs live, and in every shot a test checks what the picture shows against the running experiment.{seen > 0 && ` You have watched ${seen}.`}</p></section>
    {wide && <ConnectionMap films={hit} all={CONNECTIONS} at={at} pick={setAt} />}
    <section className="band"><form className="t-find" role="search" onSubmit={e => e.preventDefault()}><input type="search" value={q} onChange={e => setQ(e.target.value)} placeholder="Try light, blood, gold" aria-label="Search the connections" />
      <div role="group" aria-label="Shelf">{[['', 'All'] as const, ...THEMES.map(t => [t[0], t[1]] as const)].map(([id, n]) => <button key={id} type="button" aria-pressed={theme === id} onClick={() => setTheme(id)}>{n}</button>)}</div>
      {!wide && at && <button type="button" onClick={() => setAt('')}>Only {LABS.find(l => l.id === at)!.title}: show all</button>}</form>
      <p className="sr" role="status">{hit.length} films</p>
      {hit.length === 0 && <p className="none">Nothing matches. Try a broader word, or <button type="button" className="as-link" onClick={clear}>show all films</button>.</p>}
      {THEMES.map(([id, name, line]) => { const L = hit.filter(c => c.theme === id); return L.length ? <section key={id} className="t-shelf c-shelf"><h2>{name}</h2><p>{line}</p><ul className="sheet">{L.map(c => <li key={c.id}><ConnectionCard c={c} done={done.has(`link.${c.id}`)} /></li>)}</ul></section> : null })}</section></Page>
}
