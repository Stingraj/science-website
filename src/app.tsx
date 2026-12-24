import { Component, lazy, Suspense, useEffect, type ReactNode } from 'react'
import { settle, useRoute } from './router'
import { ATLAS } from './atlas/names'
import { Paper } from './atlas/ui/paper'
import { DEPARTMENTS, lab } from './catalog'
import { Toasts } from './ui/kit'
import { Palette } from './ui/Palette'
import { Page } from './ui/Site'
import { topic } from './topics'
import { connection } from './connections'
import { chapter } from './theory'
import { useWorkspace } from './workspace/store'

const LabStage = lazy(() => import('./ui/LabStage').then(m => ({ default: m.LabStage }))), LabPage = lazy(() => import('./ui/LabPage').then(m => ({ default: m.LabPage })))
const Home = lazy(() => import('./pages/Home')), Embed = lazy(() => import('./pages/Embed')), Dept = lazy(() => import('./pages/Dept')), Learn = lazy(() => import('./pages/Learn')), Workspace = lazy(() => import('./pages/Workspace')), Project = lazy(() => import('./pages/Project')), Compare = lazy(() => import('./pages/Compare')), About = lazy(() => import('./pages/About')), Topics = lazy(() => import('./pages/Topics')), Topic = lazy(() => import('./pages/Topic')), Connections = lazy(() => import('./pages/Connections')), Connection = lazy(() => import('./pages/Connection')), Theory = lazy(() => import('./pages/Theory')), Chapter = lazy(() => import('./pages/Chapter')), Atlas = lazy(() => import('./pages/Atlas')), Kind = lazy(() => import('./pages/Kind')), Thing = lazy(() => import('./pages/Thing')), EmbedFilm = lazy(() => import('./pages/EmbedFilm'))

class Guard extends Component<{ children: ReactNode; name: string }, { e: Error | null }> { state = { e: null as Error | null }; static getDerivedStateFromError(e: Error) { return { e } } componentDidUpdate(p: { name: string }) { if (p.name !== this.props.name && this.state.e) this.setState({ e: null }) } render() { return this.state.e ? <main className="stage-fail" role="alert" style={{ minHeight: '100dvh' }}><h1>Something on this page stopped working</h1><p>{this.state.e.message}</p><a className="btn" href="#/">Go to the observatory</a></main> : this.props.children } }
export function App() {
  const r = useRoute(), load = useWorkspace(s => s.load); useEffect(() => { void load() }, [load])
  const [page, id, sub] = r.path, group = page === 'atlas' ? ATLAS.find(k => k.id === id) : undefined, entry = page === 'lab' ? lab(id) : undefined, film = page === 'topic' ? topic(id) : undefined, step = page === 'theory' ? chapter(id) : undefined, tie = page === 'connections' ? connection(id) : undefined
  useEffect(() => { if (page !== 'learn' || !id) settle(); document.title = entry || film || step || tie ? `${(entry ?? film ?? step ?? tie)!.title} | SCIENCE` : page === 'dept' ? `${DEPARTMENTS.find(d => d.id === id)?.name} | SCIENCE` : ({ learn: 'Learn | SCIENCE', topics: 'Topics | SCIENCE', theory: id ? 'Page not found | SCIENCE' : 'Theory: physics from the ground up | SCIENCE', connections: id ? 'Page not found | SCIENCE' : 'Connections: everything is connected | SCIENCE', workspace: 'Workspace | SCIENCE', compare: 'Compare runs | SCIENCE', about: 'About | SCIENCE', atlas: `${group?.many ?? 'Atlas of real things'} | SCIENCE` } as Record<string, string>)[page] ?? 'SCIENCE: explore everything, understand anything' }, [entry, film, step, tie, page, id, sub])
  let body: ReactNode = null
  const Lab = entry?.kind === 'page' ? LabPage : LabStage
  if (entry) body = <Lab key={entry.id + (r.query.get('s') ?? '') + (r.query.get('run') ?? '') + (r.query.get('preset') ?? '')} entry={entry} />
  else if (page === 'embed' && lab(r.path[2])) return <Guard name={r.key}><Suspense fallback={null}><Embed key={r.key} entry={lab(r.path[2])!} /></Suspense></Guard>
  else if (page === 'embed' && id === 'topic' && (topic(r.path[2]) ?? connection(r.path[2]))) return <Guard name={r.key}><Suspense fallback={null}><EmbedFilm key={r.key} entry={(topic(r.path[2]) ?? connection(r.path[2]))!} /></Suspense></Guard>
  else if (!page) body = <Home />
  else if (page === 'dept' && DEPARTMENTS.some(d => d.id === id)) body = <Dept key={id} dept={DEPARTMENTS.find(d => d.id === id)!} />
  else if (page === 'topics') body = <Topics />
  else if (film) body = <Topic key={film.id} entry={film} />
  else if (page === 'connections' && !id) body = <Connections />
  else if (tie) body = <Connection key={tie.id} entry={tie} />
  else if (page === 'theory' && !id) body = <Theory />
  else if (step) body = <Chapter key={step.id} entry={step} />
  else if (page === 'atlas' && !id) body = <Atlas />
  else if (group) body = sub ? <Thing key={`${id}/${sub}`} kind={id} id={sub} /> : <Kind key={id} id={id} />
  else if (page === 'learn') body = <Learn id={id} />
  else if (page === 'workspace') body = id ? <Project key={id} id={id} /> : <Workspace />
  else if (page === 'compare') body = <Compare />
  else if (page === 'about') body = <About part={id} />
  else body = <Page><section className="plain-top"><h1>There is no page here</h1><p>The link may be old or mistyped. Press / to search for a laboratory, or go back to the <a href="#/">front page</a>.</p></section></Page>
  return <Guard name={r.key}><Suspense fallback={(group && sub) || step || tie ? <Paper /> : <div className="page-wait" role="status">Loading</div>}>{body}</Suspense><Toasts /><Palette /></Guard>
}
