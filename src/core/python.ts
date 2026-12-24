import workerURL from '../workers/python.worker.ts?worker&url'
/** Client for the Python worker: starts it on first use, reports progress and enforces a time limit by ending the worker. */
export interface CellOut { text?: string; html?: string; latex?: string; png?: string }
export interface RunResult { ok: boolean; out: CellOut[]; error?: string; ms: number; stdout: string; stderr: string; stopped?: boolean }
export interface PyFile { name: string; size: number }
type Listener = (s: { state: 'off' | 'starting' | 'ready' | 'running'; note: string }) => void
/** Started from a blob so that the worker inherits this page's content security policy, which stops import() from reaching other sites. */
function launch() { const u = URL.createObjectURL(new Blob([`import ${JSON.stringify(new URL(workerURL, document.baseURI).href)}`], { type: 'text/javascript' })), w = new Worker(u, { type: 'module', name: 'python' }); setTimeout(() => URL.revokeObjectURL(u), 30000); return w }
class Python {
  private w: Worker | null = null; private n = 0; private wait = new Map<number, { ok: (v: any) => void; no: (e: Error) => void }>(); private boot: Promise<{ version: string; local: boolean }> | null = null; private subs = new Set<Listener>(); private out = ''; private err = ''; private kill: (() => void) | null = null
  status = { state: 'off' as 'off' | 'starting' | 'ready' | 'running', note: '' }; version = ''; epoch = 0
  on(f: Listener) { this.subs.add(f); f(this.status); return () => { this.subs.delete(f) } }
  private set(state: typeof this.status.state, note = '') { this.status = { state, note }; this.subs.forEach(f => f(this.status)) }
  private call<T>(m: object, transfer: Transferable[] = []): Promise<T> { return new Promise((ok, no) => { const id = ++this.n; this.wait.set(id, { ok, no }); this.w!.postMessage({ id, ...m }, transfer) }) }
  start() {
    return (this.boot ??= (async () => {
      this.set('starting', 'Starting Python. The first time takes a few seconds.'); this.w = launch()
      this.w.onmessage = e => { const m = e.data; if (m.type === 'out') { if (this.out.length < 2e5) this.out += m.text } else if (m.type === 'err') { if (this.err.length < 1e5) this.err += m.text } else if (m.type === 'status') this.set(this.status.state, m.text); else { const p = this.wait.get(m.id); this.wait.delete(m.id); if (m.type === 'done') p?.ok(m.value); else p?.no(new Error(m.error)) } }
      this.w.onerror = e => this.stop(e.message || 'Python stopped unexpectedly')
      try { const r = await this.call<{ version: string; local: boolean }>({ type: 'init', base: new URL('.', document.baseURI).href }); this.version = r.version; this.epoch++; this.set('ready'); return r } catch (e) { this.stop(); throw new Error(`Python could not start: ${(e as Error).message}`) }
    })())
  }
  /** End the worker at once. Variables are lost; the notebook text is not. */
  stop(why = 'Stopped') { this.w?.terminate(); this.w = null; this.boot = null; const e = new Error(why); this.wait.forEach(p => p.no(e)); this.wait.clear(); this.kill?.(); this.kill = null; this.set('off') }
  async run(code: string, seconds = 30): Promise<RunResult> {
    await this.start(); this.out = this.err = ''; this.set('running'); let late = false; const timer = setTimeout(() => { late = true; this.stop(`Stopped after ${seconds} seconds. Variables were cleared; run the cells again.`) }, seconds * 1000)
    try { const r = await this.call<{ ok: boolean; out?: CellOut[]; error?: string; ms: number }>({ type: 'run', code }); return { ok: r.ok, out: r.out ?? [], error: r.error, ms: r.ms, stdout: this.out, stderr: this.err } }
    catch (e) { return { ok: false, out: [], error: (e as Error).message, ms: late ? seconds * 1000 : 0, stdout: this.out, stderr: this.err, stopped: true } }
    finally { clearTimeout(timer); if (this.w) this.set('ready') }
  }
  async write(name: string, bytes: Uint8Array) { await this.start(); return this.call<PyFile[]>({ type: 'write', name, bytes }) }
  async files() { await this.start(); return this.call<PyFile[]>({ type: 'list' }) }
  async read(name: string) { await this.start(); return this.call<Uint8Array>({ type: 'read', name }) }
}
export const python = new Python()
