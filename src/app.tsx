import { Component, useEffect, type ReactNode } from 'react'
import { useRoute } from './router'
import { DEPARTMENTS, lab } from './catalog'
import { LabStage } from './ui/LabStage'
import { LabPage } from './ui/LabPage'
import { Toasts } from './ui/kit'
import { useWorkspace } from './workspace/store'

class Guard extends Component<{ children: ReactNode; name: string }, { e: Error | null }> { state = { e: null as Error | null }; static getDerivedStateFromError(e: Error) { return { e } } componentDidUpdate(p: { name: string }) { if (p.name !== this.props.name && this.state.e) this.setState({ e: null }) } render() { return this.state.e ? <main className="stage-fail" role="alert" style={{ minHeight: '100dvh' }}><h1>Something on this page stopped working</h1><p>{this.state.e.message}</p><a className="btn" href="#/">Go to the observatory</a></main> : this.props.children } }
export function App() {
  const r = useRoute(), load = useWorkspace(s => s.load); useEffect(() => { void load() }, [load])
  const [page, id] = r.path, entry = page === 'lab' ? lab(id) : undefined
  useEffect(() => { document.title = entry ? `${entry.title} | SCIENCE` : page === 'dept' ? `${DEPARTMENTS.find(d => d.id === id)?.name} | SCIENCE` : 'SCIENCE' }, [entry, page, id])
  let body: ReactNode = null
  const Lab = entry?.kind === 'page' ? LabPage : LabStage
  if (entry) body = <Lab key={entry.id + (r.query.get('s') ?? '') + (r.query.get('run') ?? '') + (r.query.get('preset') ?? '')} entry={entry} />
  return <Guard name={r.key}>{body}<Toasts /></Guard>
}
