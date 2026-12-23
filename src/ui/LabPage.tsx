import { useEffect, useMemo, useRef, useState, type ComponentType } from 'react'
import type { Download, Method, Readout } from '@/core/experiment'
import { decodeState, save, shareURL, slug } from '@/core/files'
import { DEPARTMENTS, type LabEntry } from '@/catalog'
import { getRun, saveRun, useWorkspace, type SavedSeries } from '@/workspace/store'
import { useRoute } from '@/router'
import { Btn, Dialog, EvidenceTag, Icon, Loading, Menu } from './kit'
import { MethodPanel } from './Method'
import { Trail } from './Trail'

/** What a page-style laboratory reports to the shell so runs, exports and links work as they do in 3D laboratories. */
export interface Report { readouts?: () => Readout[]; series?: () => SavedSeries[]; downloads?: Download[]; thumb?: () => string }
export interface PageProps<S = any> { state: S; set: (patch: Partial<S>) => void; report: (r: Report) => void; toast: (t: string, tone?: 'info' | 'error') => void }
export interface PageLab<S = any> { initial: S; method: Method; presets?: { name: string; set: Partial<S> }[]; Component: ComponentType<PageProps<S>> }

/** Mounted when the menu opens and read again on click, so a file always holds what is on screen now and never an earlier state. */
function Downloads({ rep, toast }: { rep: React.RefObject<Report>; toast: (t: string, tone?: 'info' | 'error') => void }) { const go = async (label: string) => { const d = rep.current?.downloads?.find(q => q.label === label); if (d) try { save(d.name, await d.make(), d.type) } catch (e) { toast((e as Error).message, 'error') } }; return <>{rep.current?.downloads?.map(d => <button key={d.label} onClick={() => go(d.label)}>{d.label}</button>)}</> }
export function LabPage({ entry }: { entry: LabEntry }) {
  const route = useRoute(), toast = useWorkspace(s => s.toast), [mod, setMod] = useState<PageLab | null>(null), [state, setState] = useState<any>(null), [err, setErr] = useState<string | null>(null), [method, setMethod] = useState(false), [saving, setSaving] = useState(false), rep = useRef<Report>({}), dept = DEPARTMENTS.find(d => d.id === entry.dept)!
  useEffect(() => { let live = true; void (async () => { try { const m: PageLab = (await entry.load()).default; let s = structuredClone(m.initial); const q = route.query.get('s'), run = route.query.get('run'), pick = (o: any) => Object.fromEntries(Object.entries(o ?? {}).filter(([k, v]) => k in m.initial && (typeof v === typeof (m.initial as any)[k] && Array.isArray(v) === Array.isArray((m.initial as any)[k])))); if (q) try { s = { ...s, ...pick(decodeState(q).p) } } catch { toast('This link could not be read, so the laboratory opened with its defaults', 'error') } const pre = route.query.get('preset'); if (pre) { const w = m.presets?.find(x => slug(x.name) === pre); if (w) s = { ...s, ...structuredClone(w.set) } } if (run) { const r = await getRun(run); if (r) s = { ...s, ...pick(r.params) }; else toast('That run is not in this browser', 'error') } const doc = route.query.get('doc'); if (doc) { const { getDoc } = await import('@/workspace/store'), d = await getDoc(doc); if (d?.kind === 'notebook' && entry.id === 'notebook') s = { ...s, ...d.data, doc: d.id }; else if (d?.kind === 'dataset' && entry.id === 'data') s = { ...s, source: d.id, steps: [] }; else toast('That file is not in this browser', 'error') } if (live) { setState(s); setMod(m) } } catch (e) { if (live) setErr((e as Error).message) } })(); return () => { live = false } }, [])
  const record = async () => { setSaving(true); try { const r = rep.current, run = await saveRun({ lab: entry.id, labTitle: entry.title, title: `${entry.title}, ${new Date().toLocaleString([], { dateStyle: 'medium', timeStyle: 'short' })}`, params: state, readouts: r.readouts?.() ?? [], series: r.series?.() ?? [], thumb: r.thumb?.() ?? '', observation: '', annotations: [], seed: 1, engine: mod!.method.engine, method: { version: mod!.method.version, numerics: mod!.method.numerics, evidence: mod!.method.evidence } }); toast('Run recorded', 'info', { href: `#/workspace/${run.project}?run=${run.id}`, text: 'Add an observation' }) } catch (e) { toast((e as Error).message, 'error') } finally { setSaving(false) } }
  const share = async () => { const u = shareURL(entry.id, state, 1); try { await navigator.clipboard.writeText(u); toast('Link copied. It carries these exact settings.') } catch { prompt('Copy this link', u) } }
  const report = useMemo(() => (r: Report) => { rep.current = { ...rep.current, ...r } }, [])
  return <div className={`page-lab dept-${entry.dept}`} style={{ '--accent': dept.accent } as React.CSSProperties}>
    <header className="lab-bar"><a className="back" href={`#/dept/${dept.id}`}><Icon name="left" size={18} /><span>{dept.name}</span></a><h1>{entry.title}</h1><div className="tags">{entry.evidence.map(k => <EvidenceTag key={k} kind={k} />)}</div>
      {mod && <div className="lab-tools"><Btn icon="save" tone="primary" disabled={saving} onClick={record}>Record run</Btn>{!!mod.presets?.length && <Menu label="Examples" icon="book">{mod.presets.map(p => <button key={p.name} onClick={() => setState((s: any) => ({ ...s, ...structuredClone(p.set) }))}>{p.name}</button>)}</Menu>}<Btn icon="info" onClick={() => setMethod(true)}>Method</Btn><Menu label="Export" icon="export"><Downloads rep={rep} toast={toast} /><button onClick={() => save(`${entry.id}-settings.json`, JSON.stringify({ lab: entry.id, settings: state, readings: rep.current.readouts?.(), method: mod.method }, null, 2), 'application/json')}>Settings, readings and method (JSON)</button></Menu><Btn icon="share" onClick={share}>Share</Btn></div>}</header>
    <Trail />
    {err ? <div className="stage-fail" role="alert"><h2>This laboratory could not start</h2><p>{err}</p><Btn onClick={() => location.reload()}>Try again</Btn></div> : !mod ? <Loading>Preparing the laboratory</Loading> : <main className="page-body"><mod.Component state={state} set={(p: any) => setState((s: any) => ({ ...s, ...p }))} report={report} toast={toast} /></main>}
    {mod && <Dialog open={method} onClose={() => setMethod(false)} title="Method and limits"><MethodPanel method={mod.method} /></Dialog>}
  </div>
}
