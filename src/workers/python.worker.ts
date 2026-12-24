/// <reference lib="webworker" />
/**
 * Python (Pyodide) in its own worker thread. User code never runs on the page or on a server.
 * Before any user code runs, the worker loses every API that could reach the network or the workspace database.
 * Package downloads still work because fetch is replaced by a version that only accepts the package folder.
 */
type Msg = { id: number; type: 'init' | 'run' | 'write' | 'read' | 'list'; base?: string; code?: string; name?: string; bytes?: Uint8Array }
let py: any, home = '/home/pyodide', ns: any, busy: Promise<unknown> = Promise.resolve()
const post = (m: object, t: Transferable[] = []) => (self as unknown as DedicatedWorkerGlobalScope).postMessage(m, t)
const DATA = ['mauna_loa_co2.csv', 'global_temperature.csv', 'palmer_penguins.csv', 'exoplanets.csv']
const SETUP = `
import sys, os, io, base64, json
os.environ['MPLBACKEND'] = 'AGG'
os.makedirs('data', exist_ok=True)
def _science_style():
    import matplotlib as m
    m.rcParams.update({'figure.facecolor':'#080f21','axes.facecolor':'#080f21','savefig.facecolor':'#080f21','text.color':'#e8effc','axes.labelcolor':'#c3cde4','axes.edgecolor':'#46557d','xtick.color':'#9eacca','ytick.color':'#9eacca','grid.color':'#1d2b4f','axes.grid':True,'axes.spines.top':False,'axes.spines.right':False,'figure.dpi':120,'font.size':10,'legend.frameon':False,'axes.prop_cycle':m.cycler(color=['#19a7c7','#d07a1e','#8a76f0','#8c9a2a','#d8588a','#4f86f7'])})
def _science_show(v):
    out = []
    if v is not None:
        d = {}
        latex = getattr(v, '_repr_latex_', None); html = getattr(v, '_repr_html_', None)
        try:
            if latex and callable(latex) and latex(): d['latex'] = latex()
        except Exception: pass
        try:
            if html and callable(html) and 'latex' not in d: d['html'] = html()
        except Exception: pass
        t = repr(v); d['text'] = t if len(t) < 20000 else t[:20000] + ' … (shortened)'
        out.append(d)
    if 'matplotlib.pyplot' in sys.modules:
        import matplotlib.pyplot as plt
        for n in plt.get_fignums():
            import warnings
            b = io.BytesIO()
            with warnings.catch_warnings():
                warnings.simplefilter('ignore', DeprecationWarning); warnings.simplefilter('ignore', PendingDeprecationWarning); plt.figure(n).savefig(b, format='png', bbox_inches='tight')
            out.append({'png': base64.b64encode(b.getvalue()).decode()})
        plt.close('all')
    return json.dumps(out)
`
function seal(allow: string[]) {
  const real = self.fetch.bind(self), ok = (u: string) => allow.some(a => u.startsWith(a))
  const safe = (i: RequestInfo | URL, o?: RequestInit) => { const u = new URL(typeof i === 'string' ? i : i instanceof URL ? i.href : i.url, self.location.href).href; return ok(u) && (o?.method ?? 'GET').toUpperCase() === 'GET' ? real(u, { ...o, body: undefined }) : Promise.reject(new TypeError('This notebook has no access to the network')) }
  const gone = ['indexedDB', 'caches', 'XMLHttpRequest', 'WebSocket', 'WebSocketStream', 'WebTransport', 'EventSource', 'BroadcastChannel', 'Worker', 'SharedWorker', 'importScripts', 'RTCPeerConnection', 'Notification']
  for (let o: object | null = self; o; o = Object.getPrototypeOf(o)) { for (const k of gone) if (Object.getOwnPropertyDescriptor(o, k)) try { Object.defineProperty(o, k, { value: undefined, configurable: false, writable: false }) } catch { try { delete (o as any)[k] } catch { /* cannot be removed in this browser */ } } if (Object.getOwnPropertyDescriptor(o, 'fetch')) try { Object.defineProperty(o, 'fetch', { value: safe, configurable: false, writable: false }) } catch { /* handled below */ } }
  try { Object.defineProperty(self, 'fetch', { value: safe, configurable: false, writable: false }) } catch { /* already replaced on the prototype */ }
  const nav = Object.getPrototypeOf(self.navigator); for (const k of ['storage', 'locks', 'serviceWorker', 'sendBeacon']) try { Object.defineProperty(nav, k, { value: undefined, configurable: false }) } catch { /* not present */ }
}
async function init(base: string) {
  const dir = new URL('pyodide/', base).href; let packages = dir
  const v = await fetch(dir + 'vendored.json').then(r => (r.ok && (r.headers.get('content-type') ?? '').includes('json') ? r.json() : null)).catch(() => null)
  const mod = await import(/* @vite-ignore */ dir + 'pyodide.mjs'); if (!v) packages = `https://cdn.jsdelivr.net/pyodide/v${mod.version}/full/`
  py = await mod.loadPyodide({ indexURL: dir, packageBaseUrl: packages, stdout: (s: string) => post({ type: 'out', text: s + '\n' }), stderr: (s: string) => post({ type: 'err', text: s + '\n' }) })
  py.runPython(SETUP); for (const f of DATA) { const r = await fetch(new URL('data/' + f, base).href).catch(() => null); if (r?.ok) py.FS.writeFile(`${home}/data/${f}`, new Uint8Array(await r.arrayBuffer())) }
  seal([dir, packages]); ns = py.globals.get('dict')(); ns.set('__name__', '__main__'); return { version: py.version, local: !!v }
}
const files = () => { const out: { name: string; size: number }[] = [], walk = (d: string, p: string) => { for (const n of py.FS.readdir(d)) { if (n === '.' || n === '..' || n.startsWith('.') || n === '__pycache__') continue; const s = py.FS.stat(`${d}/${n}`); if (py.FS.isDir(s.mode)) walk(`${d}/${n}`, `${p}${n}/`); else out.push({ name: p + n, size: s.size }) } }; walk(home, ''); return out }
async function handle(m: Msg) {
  if (m.type === 'init') return init(m.base!)
  if (m.type === 'write') { const n = m.name!.replace(/[^\w.\- ]/g, '_').slice(0, 120); py.FS.writeFile(`${home}/${n}`, m.bytes!); return files() }
  if (m.type === 'list') return files()
  if (m.type === 'read') { const p = m.name!; if (p.includes('..')) throw new Error('That path is not allowed'); return py.FS.readFile(`${home}/${p}`) }
  const code = m.code!; await py.loadPackagesFromImports(code, { messageCallback: (s: string) => /^Loading/.test(s) && post({ type: 'status', text: s }), errorCallback: (s: string) => post({ type: 'err', text: s + '\n' }) })
  if (/matplotlib/.test(code)) py.runPython('_science_style()')
  const t0 = performance.now(); let v: any
  try { v = await py.runPythonAsync(code, { globals: ns, filename: 'cell' }); const show = py.globals.get('_science_show'), out = JSON.parse(show(v)); show.destroy(); return { ok: true, out, ms: performance.now() - t0 } }
  catch (e) { const s = String((e as Error).message ?? e), i = s.indexOf('File "cell"'); try { py.runPython("import sys\nif 'matplotlib.pyplot' in sys.modules:\n    sys.modules['matplotlib.pyplot'].close('all')") } catch { /* nothing to close */ } const text = i > 0 ? s.slice(i).replaceAll('File "cell"', 'In this cell') : s, gone = /No module named '([\w.]+)'/.exec(text)
    // Pyodide suggests micropip here, which the sealed worker cannot reach. Say what does work.
    const advice = gone && (/included in the Pyodide distribution/.test(text) ? `${gone[1]} could not be downloaded. Check the connection, then run the cell again.` : `${gone[1]} is not available here. Notebooks come with NumPy, SciPy, pandas, SymPy, Matplotlib and Python’s standard library.`)
    return { ok: false, error: gone ? `${text.slice(0, gone.index + gone[0].length)}\n\n${advice}` : text, ms: performance.now() - t0 } }
  finally { v?.destroy?.() }
}
self.onmessage = (e: MessageEvent<Msg>) => { const m = e.data; busy = busy.then(async () => { try { post({ type: 'done', id: m.id, value: await handle(m) }) } catch (x) { post({ type: 'fail', id: m.id, error: String((x as Error).message ?? x) }) } }) }
