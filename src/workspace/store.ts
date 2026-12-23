import { openDB, type IDBPDatabase } from 'idb'
import { create } from 'zustand'
import type { Params, Readout, Series } from '@/core/experiment'

export interface SavedSeries { chart: string; title: string; x: string; y: string; name: string; xs: number[]; ys: number[]; kind?: Series['kind']}
export interface Run {
  id: string; project: string; lab: string; labTitle: string; title: string; created: number; params: Params; readouts: Readout[]; series: SavedSeries[]
  thumb: string; observation: string; annotations: { at: number; text: string }[]; seed: number; engine: string; method: { version: string; numerics: string; timestep?: string; evidence: string[] }; time?: string; camera?: number[]
  parent?: string; version: number
}
export interface Hypothesis { id: string; text: string; state: 'open' | 'supported' | 'refuted'; runs: string[] }
export interface Project { id: string; name: string; folder: string; summary: string; notes: string; created: number; updated: number; hypotheses: Hypothesis[]; references: { id: string; text: string; url: string }[]; readOnly?: boolean }
export interface Doc { id: string; project: string; kind: 'notebook' | 'dataset' | 'scene'; name: string; created: number; updated: number; data: any }
export interface Revision { id: string; project: string; at: number; what: string; snapshot: Project }
type StoreName = 'projects' | 'runs' | 'docs' | 'revisions'
const STORES: StoreName[] = ['projects', 'runs', 'docs', 'revisions']

let db: IDBPDatabase | null = null
const mem: Record<StoreName, Map<string, any>> = { projects: new Map(), runs: new Map(), docs: new Map(), revisions: new Map() }
/** True when the browser refuses persistent storage and work lives only in this tab. */
export let volatile = false
const ready = (async () => {
  try { db = await openDB('science', 1, { upgrade(d) { for (const s of STORES) { const o = d.createObjectStore(s, { keyPath: 'id' }); if (s !== 'projects') o.createIndex('project', 'project') } } }) } catch { volatile = true }
})()
const put = async (s: StoreName, v: any) => { await ready; if (db) await db.put(s, v); else mem[s].set(v.id, structuredClone(v)) }
const del = async (s: StoreName, id: string) => { await ready; if (db) await db.delete(s, id); else mem[s].delete(id) }
const all = async (s: StoreName): Promise<any[]> => { await ready; return db ? db.getAll(s) : [...mem[s].values()] }
const of = async (s: StoreName, project: string): Promise<any[]> => { await ready; return db ? db.getAllFromIndex(s, 'project', project) : [...mem[s].values()].filter(v => v.project === project) }
export const uid = () => crypto.randomUUID?.() ?? Math.random().toString(36).slice(2) + Date.now().toString(36)

export interface Toast { id: string; text: string; tone: 'info' | 'error'; link?: { href: string; text: string } }
interface State {
  loaded: boolean; projects: Project[]; recent: Run[]; current: string | null; toasts: Toast[]
  load(): Promise<void>; toast(text: string, tone?: 'info' | 'error', link?: Toast['link']): void; dismiss(id: string): void; setCurrent(id: string | null): void
}
export const useWorkspace = create<State>((set, get) => ({
  loaded: false, projects: [], recent: [], current: localStorage.getItem('science.project'), toasts: [],
  async load() { const [p, r] = await Promise.all([all('projects'), all('runs')]); set({ loaded: true, projects: (p as Project[]).sort((a, b) => b.updated - a.updated), recent: (r as Run[]).sort((a, b) => b.created - a.created).slice(0, 12) }); if (!p.some(x => x.id === get().current)) set({ current: p[0]?.id ?? null }) },
  toast(text, tone = 'info', link) { const id = uid(); set(s => ({ toasts: [...s.toasts.slice(-3), { id, text, tone, link }] })); setTimeout(() => get().dismiss(id), tone === 'error' ? 9000 : 5500) },
  dismiss(id) { set(s => ({ toasts: s.toasts.filter(t => t.id !== id) })) },
  setCurrent(id) { set({ current: id }); if (id) localStorage.setItem('science.project', id); else localStorage.removeItem('science.project') },
}))
const reload = () => useWorkspace.getState().load()

export async function createProject(name: string, extra: Partial<Project> = {}) { const t = Date.now(), p: Project = { id: uid(), name: name.trim() || 'Untitled project', folder: '', summary: '', notes: '', hypotheses: [], references: [], created: t, updated: t, ...extra }; await put('projects', p); useWorkspace.getState().setCurrent(p.id); await reload(); return p }
export async function getProject(id: string) { return ((await all('projects')) as Project[]).find(p => p.id === id) ?? null }
export async function updateProject(id: string, patch: Partial<Project>, what: string) {
  const p = await getProject(id); if (!p) throw new Error('This project no longer exists'); if (p.readOnly && !('readOnly' in patch)) throw new Error('This project is read-only. Duplicate it to make changes.')
  const revs = ((await of('revisions', id)) as Revision[]).sort((a, b) => b.at - a.at), last = revs[0]
  // Rapid edits of the same kind collapse into one revision so history stays readable.
  if (!last || last.what !== what || Date.now() - last.at > 60000) await put('revisions', { id: uid(), project: id, at: Date.now(), what, snapshot: p } satisfies Revision)
  for (const r of revs.slice(49)) await del('revisions', r.id)
  await put('projects', { ...p, ...patch, id, updated: Date.now() }); await reload()
}
export const getRevisions = async (id: string) => ((await of('revisions', id)) as Revision[]).sort((a, b) => b.at - a.at)
export const restoreRevision = (r: Revision) => updateProject(r.project, { ...r.snapshot, readOnly: false }, `Restored the version from ${new Date(r.at).toLocaleString()}`)
export async function deleteProject(id: string) { for (const s of ['runs', 'docs', 'revisions'] as StoreName[]) for (const v of await of(s, id)) await del(s, v.id); await del('projects', id); await reload() }

export const getRuns = async (project: string) => ((await of('runs', project)) as Run[]).sort((a, b) => b.created - a.created)
export const getRun = async (id: string) => ((await all('runs')) as Run[]).find(r => r.id === id) ?? null
export async function saveRun(r: Omit<Run, 'id' | 'project' | 'created' | 'version'> & Partial<Run>) {
  let project = r.project ?? useWorkspace.getState().current; const p = project ? await getProject(project) : null
  if (!p || p.readOnly) project = (await createProject(p?.readOnly ? `${p.name} (my runs)` : 'My first project')).id
  const run: Run = { created: Date.now(), version: 1, ...r, id: r.id ?? uid(), project: project! }; await put('runs', run); const q = await getProject(project!); if (q) await put('projects', { ...q, updated: Date.now() }); await reload(); return run
}
export async function updateRun(id: string, patch: Partial<Run>) { const r = await getRun(id); if (r) { await put('runs', { ...r, ...patch, version: r.version + 1 }); await reload() } }
export async function duplicateRun(id: string) { const r = await getRun(id); if (r) return saveRun({ ...r, id: uid(), parent: r.id, title: `${r.title} (copy)`, created: Date.now(), version: 1 }) }
export async function deleteRun(id: string) { await del('runs', id); await reload() }

export const getDocs = async (project: string, kind?: Doc['kind']) => ((await of('docs', project)) as Doc[]).filter(d => !kind || d.kind === kind).sort((a, b) => b.updated - a.updated)
export const getDoc = async (id: string) => ((await all('docs')) as Doc[]).find(d => d.id === id) ?? null
export async function saveDoc(d: Omit<Doc, 'id' | 'created' | 'updated' | 'project'> & Partial<Doc>) { const project = d.project ?? useWorkspace.getState().current ?? (await createProject('My first project')).id, t = Date.now(), v: Doc = { created: t, ...d, id: d.id ?? uid(), project, updated: t }; await put('docs', v); const q = await getProject(project); if (q) await put('projects', { ...q, updated: t }); await reload(); return v }
export const deleteDoc = (id: string) => del('docs', id)

export interface ProjectFile { format: 'science-project'; version: 1; exported: string; project: Project; runs: Run[]; docs: Doc[] }
export async function exportProject(id: string): Promise<ProjectFile> { const project = await getProject(id); if (!project) throw new Error('This project no longer exists'); return { format: 'science-project', version: 1, exported: new Date().toISOString(), project, runs: await getRuns(id), docs: await getDocs(id) } }
const str = (v: unknown, n = 20000) => (typeof v === 'string' ? v.slice(0, n) : ''), num = (v: unknown, d = 0) => (Number.isFinite(Number(v)) ? Number(v) : d), arr = (v: unknown): any[] => (Array.isArray(v) ? v : [])
/** A copy that holds only plain JSON values, with limits on depth and size. */
export function plain(v: unknown, depth = 0, left = { n: 20000 }): unknown {
  if (left.n-- <= 0 || depth > 8) return undefined; if (v === null || typeof v === 'boolean') return v; if (typeof v === 'number') return Number.isFinite(v) ? v : undefined; if (typeof v === 'string') return v.slice(0, 200000)
  if (Array.isArray(v)) return v.map(x => plain(x, depth + 1, left)).filter(x => x !== undefined); if (typeof v !== 'object') return undefined
  return Object.fromEntries(Object.entries(v as object).filter(([k]) => !['__proto__', 'constructor', 'prototype'].includes(k)).map(([k, x]) => [k.slice(0, 200), plain(x, depth + 1, left)]).filter(e => e[1] !== undefined))
}
/** Validate a project file field by field. Unknown fields are dropped and every id is reissued. */
export function parseProjectFile(text: string): ProjectFile {
  let f: any; try { f = JSON.parse(text) } catch { throw new Error('This file is not valid JSON') }
  if (f?.format !== 'science-project') throw new Error('This is not a SCIENCE project file'); if (f.version !== 1) throw new Error(`Project file version ${f.version} is newer than this application understands`)
  const pid = uid(), ids = new Map<string, string>(), map = (o: unknown) => { const k = str(o, 80); if (!ids.has(k)) ids.set(k, uid()); return ids.get(k)! }, P = f.project ?? {}
  const runs: Run[] = arr(f.runs).slice(0, 2000).map(r => ({ id: map(r.id), project: pid, lab: str(r.lab, 60).replace(/[^\w-]/g, ''), labTitle: str(r.labTitle, 200), title: str(r.title, 300), created: num(r.created, Date.now()), params: r.params && typeof r.params === 'object' ? (plain(r.params) as Params) : {}, readouts: arr(r.readouts).slice(0, 60).map(q => ({ key: str(q.key, 60), label: str(q.label, 120), value: typeof q.value === 'number' ? q.value : str(q.value, 200), unit: str(q.unit, 40) })), series: arr(r.series).slice(0, 60).map(s => ({ chart: str(s.chart, 60), title: str(s.title, 200), x: str(s.x, 120), y: str(s.y, 120), name: str(s.name, 120), xs: arr(s.xs).slice(0, 5000).map(v => num(v, NaN)), ys: arr(s.ys).slice(0, 5000).map(v => num(v, NaN)), kind: (['line', 'dots', 'bars', 'area'].includes(s.kind) ? s.kind : undefined) as Series['kind'] })), thumb: /^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(str(r.thumb, 2e6)) ? r.thumb : '', observation: str(r.observation), annotations: arr(r.annotations).slice(0, 200).map(a => ({ at: num(a.at), text: str(a.text, 2000) })), seed: num(r.seed, 1), engine: str(r.engine, 200), method: { version: str(r.method?.version, 40), numerics: str(r.method?.numerics, 600), timestep: str(r.method?.timestep, 200), evidence: arr(r.method?.evidence).map(e => str(e, 20)) }, time: str(r.time, 80), version: num(r.version, 1), parent: r.parent ? map(r.parent) : undefined }))
  const docs: Doc[] = arr(f.docs).slice(0, 500).filter(d => ['notebook', 'dataset', 'scene'].includes(d.kind)).map(d => ({ id: map(d.id), project: pid, kind: d.kind, name: str(d.name, 200), created: num(d.created), updated: num(d.updated), data: d.kind === 'notebook' ? { title: str(d.data?.title, 200), cells: arr(d.data?.cells).slice(0, 500).map(c => ({ id: uid(), type: c?.type === 'markdown' ? 'markdown' : 'code', src: str(c?.src, 200000), stdout: str(c?.stdout) || undefined, out: arr(c?.out).slice(0, 40).map(o => ({ text: str(o?.text) || undefined, html: str(o?.html, 400000) || undefined, latex: str(o?.latex) || undefined, png: /^[A-Za-z0-9+/=]*$/.test(o?.png ?? '') ? str(o?.png, 4e6) || undefined : undefined })) })) } : d.kind === 'dataset' ? { csv: str(d.data?.csv, 30e6), from: str(d.data?.from, 500) } : plain(d.data) }))
  return { format: 'science-project', version: 1, exported: str(f.exported, 40), runs, docs, project: { id: pid, name: str(P.name, 200) || 'Imported project', folder: str(P.folder, 100), summary: str(P.summary, 2000), notes: str(P.notes, 200000), created: num(P.created, Date.now()), updated: Date.now(), readOnly: !!P.readOnly, hypotheses: arr(P.hypotheses).slice(0, 200).map(h => ({ id: uid(), text: str(h.text, 2000), state: ['open', 'supported', 'refuted'].includes(h.state) ? h.state : 'open', runs: arr(h.runs).map(map) })), references: arr(P.references).slice(0, 500).map(r => ({ id: uid(), text: str(r.text, 1000), url: /^https?:\/\//.test(str(r.url)) ? str(r.url, 600) : '' })) } }
}
export async function importProject(text: string) { const f = parseProjectFile(text); await put('projects', f.project); for (const r of f.runs) await put('runs', r); for (const d of f.docs) await put('docs', d); useWorkspace.getState().setCurrent(f.project.id); await reload(); return f.project }
/** Copy the runs of a project file into an open project, for example a colleague's copy or a class set. Each run keeps a note of where it came from. */
export async function mergeRuns(project: string, text: string, from: string) { const p = await getProject(project); if (!p) throw new Error('This project no longer exists'); if (p.readOnly) throw new Error('This project is read-only. Duplicate it first.'); const f = parseProjectFile(text); for (const r of f.runs) await put('runs', { ...r, project, annotations: [...r.annotations, { at: Date.now(), text: `Added from ${from.slice(0, 120)}` }] }); await put('projects', { ...p, updated: Date.now() }); await reload(); return f.runs.length }
export async function duplicateProject(id: string) { const f = await exportProject(id); f.project = { ...f.project, name: `${f.project.name} (copy)`, readOnly: false }; return importProject(JSON.stringify(f)) }
