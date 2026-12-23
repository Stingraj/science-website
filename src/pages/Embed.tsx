import { useEffect, useRef, useState } from 'react'
import { UniverseEngine, webglAvailable } from '@/core/engine'
import { defaults, sanitize, type Experiment, type LabInstance, type Params } from '@/core/experiment'
import { decodeState, shareURL, slug, toAnimatedGLB, toGLB, toSTL } from '@/core/export'
import { DEPARTMENTS, type LabEntry } from '@/catalog'
import { useRoute } from '@/router'
import { EvidenceTag, Loading } from '@/ui/kit'

export const PROTOCOL = 1
/**
 * One laboratory without the surrounding interface, for other products to place in a page and drive with messages.
 * The protocol is documented in INTEGRATION_ARCHITECTURE.md. It never reads the visitor's projects.
 */
export default function Embed({ entry }: { entry: LabEntry }) {
  const host = useRef<HTMLDivElement>(null), r = useRoute(), [busy, setBusy] = useState<string | null>('Preparing the laboratory'), [fail, setFail] = useState(''), [link, setLink] = useState(`#/lab/${entry.id}`), bare = r.query.get('bare') === '1'
  useEffect(() => {
    let e: UniverseEngine | undefined, lab: LabInstance | undefined, off = false, listen = (_: MessageEvent) => {}; const s = { p: {} as Params, playing: false, speed: 1, seed: 1 }
    void (async () => {
      if (!webglAvailable()) throw new Error('This laboratory needs WebGL 2.'); if (entry.kind !== 'stage') throw new Error('Only laboratories with a 3D view can be embedded.')
      const x = (await entry.load()).default as Experiment; if (off || !host.current) return; s.p = defaults(x); const q = r.query.get('s'), pre = r.query.get('preset'), cam: number[] = []
      if (q) { const d = decodeState(q); s.p = sanitize(x, d.p); s.seed = Number(d.n) || 1; if (Array.isArray(d.c)) cam.push(...d.c.map(Number)) } else if (pre) Object.assign(s.p, x.presets?.find(v => slug(v.name) === pre)?.set)
      e = new UniverseEngine(host.current, 'auto'); const play = (v: boolean) => { s.playing = v; e!.running = v || !!lab?.frame; e!.wake() }
      const set = (p: Params) => { const clean = sanitize(x, { ...s.p, ...p }); let reset = false; for (const [k, v] of Object.entries(clean)) if (s.p[k] !== v) { s.p[k] = v; if (!lab!.param || lab!.param(k, v, s.p) === 'reset') reset = true } if (reset) lab!.reset?.(); e!.wake(); say({ event: 'change', params: { ...s.p } }) }
      const parentWin = window.parent !== window ? window.parent : null, say = (m: object) => parentWin?.postMessage({ science: PROTOCOL, ...m }, '*')
      lab = await x.create({ engine: e, params: s.p, seed: s.seed, select: i => say({ event: 'select', info: i }), setParam: (k, v) => set({ [k]: v }), notify: (t, tone) => say({ event: 'notice', text: t, tone: tone ?? 'info' }), busy: setBusy, setPlaying: play }); if (off) { lab.dispose?.(); e.dispose(); return }
      e.tick = dt => { if (s.playing) lab!.update?.(dt * s.speed); lab!.frame?.(dt) }; if (cam.length === 6 && cam.every(Number.isFinite)) { e.camera.position.fromArray(cam); e.controls.target.fromArray(cam, 3); e.controls.update() }
      const camera = () => [...e!.camera.position.toArray(), ...e!.controls.target.toArray()], step = (dt = 1 / 30) => { lab!.update?.(dt * s.speed); lab!.frame?.(dt) }
      const does: Record<string, (m: any) => unknown> = {
        describe: () => ({ lab: entry.id, title: entry.title, department: entry.dept, params: x.params.map(({ when, format, parse, ...d }) => d), presets: x.presets ?? [], method: x.method, plays: !!lab!.update }),
        get: () => ({ params: { ...s.p }, readouts: lab!.readouts?.() ?? [], time: lab!.time?.() ?? null, playing: s.playing, camera: camera(), url: shareURL(entry.id, s.p, s.seed, camera()) }),
        series: () => (lab!.charts ?? []).filter(c => c.when?.() ?? true).map(c => ({ id: c.id, title: c.title, x: c.x, y: c.y, series: c.series().map(v => ({ name: v.name, x: Array.from(v.x), y: Array.from(v.y) })) })),
        set: m => { set(m.params ?? {}); return { params: { ...s.p } } }, preset: m => { const v = x.presets?.find(k => k.name === m.name || slug(k.name) === m.name); if (!v) throw new Error(`There is no starting point called ${m.name}`); set(v.set); return { params: { ...s.p } } },
        play: () => { play(true) }, pause: () => { play(false) }, reset: () => { lab!.reset?.(); e!.wake() }, step: m => { for (let i = 0; i < Math.min(600, m.frames ?? 1); i++) step(m.dt ?? 1 / 30); e!.wake(); return does.get({}) }, speed: m => { s.speed = Math.max(0, Math.min(64, +m.value || 1)) },
        camera: m => { if (!Array.isArray(m.camera) || m.camera.length !== 6 || !m.camera.every(Number.isFinite)) throw new Error('A camera is six numbers: position, then target'); e!.camera.position.fromArray(m.camera); e!.controls.target.fromArray(m.camera, 3); e!.controls.update(); e!.wake() },
        image: m => e!.screenshot({ width: Math.min(7680, Math.max(64, m.width ?? 1920)), labels: m.labels ?? true }), model: m => (m.format === 'stl' ? toSTL(lab!.exportRoot?.('stl') ?? e!.root) : toGLB(lab!.exportRoot?.('glb') ?? e!.root)),
        animation: async m => { if (!lab!.update) throw new Error('This laboratory does not move'); play(false); return toAnimatedGLB(lab!.exportRoot?.('glb') ?? e!.root, () => step(1 / (m.fps ?? 30)), { frames: Math.min(900, m.frames ?? 120), fps: m.fps ?? 30 }) },
      }
      listen = async ev => { const m = ev.data; if (!m || typeof m !== 'object' || m.science !== PROTOCOL || typeof m.do !== 'string' || ev.source !== parentWin) return; const back = (o: object) => (ev.source as Window).postMessage({ science: PROTOCOL, id: m.id, ...o }, { targetOrigin: ev.origin === 'null' ? '*' : ev.origin }); try { if (!Object.hasOwn(does, m.do)) throw new Error(`SCIENCE does not know the command ${m.do}`); back({ ok: true, result: (await does[m.do](m)) ?? null }) } catch (err) { back({ ok: false, error: (err as Error).message }) } }
      addEventListener('message', listen); setBusy(null); play(x.autoplay !== false && x.plays !== false && !!lab.update && r.query.get('play') !== '0'); setLink(`#/lab/${entry.id}${q ? `?s=${q}` : pre ? `?preset=${pre}` : ''}`); (window as any).__lab = { engine: e, lab, state: s }; say({ event: 'ready', lab: entry.id, protocol: PROTOCOL })
    })().catch(err => { if (!lab) e?.dispose(); setFail((err as Error).message); setBusy(null) })
    return () => { off = true; removeEventListener('message', listen); lab?.dispose?.(); if (lab) e?.dispose() }
  }, [entry.id])
  return <main className="embed" style={{ '--accent': DEPARTMENTS.find(d => d.id === entry.dept)!.accent } as React.CSSProperties}><div className="stage" ref={host}>{busy && !bare && <Loading>{busy}</Loading>}{fail && <p className="stage-fail" role="alert">{fail}</p>}</div>{!bare && <footer><h1>{entry.title}</h1>{entry.evidence.map(k => <EvidenceTag key={k} kind={k} />)}<a href={link} target="_blank" rel="noreferrer">Open in SCIENCE</a></footer>}</main>
}
