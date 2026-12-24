import { lazy, Suspense, useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { UniverseEngine, webglAvailable, type Quality, type Stats } from '@/core/engine'
import { EVIDENCE, defaults, plain, sanitize, type Experiment, type Info, type LabInstance, type Params, type Readout, type Series, type Value } from '@/core/experiment'
import { decodeState, save, seriesCSV, shareURL, slug, toAnimatedGLB, toFrames, toGLB, toSTL } from '@/core/export'
import { fmt } from '@/core/units'
import { passing } from '@/connections'
import { filmsOf } from '@/topics'
import { taughtBy } from '@/theory'
import { getRun, saveRun, useWorkspace, type SavedSeries } from '@/workspace/store'
import { DEPARTMENTS, type LabEntry } from '@/catalog'
import { address, useMedia, useRoute } from '@/router'
import { Btn, EvidenceTag, Icon, Loading, Menu, ParamPanel, ScaleRuler, Sub, Tabs } from './kit'
import { Plot } from './Plot'
import { MethodPanel } from './Method'
import { Trail } from './Trail'
import { recall, remember } from '@/core/memory'
import { COURSES } from '@/course'
import type { Bench } from './Course'
const Course = lazy(() => import('./Course'))

type Tab = 'controls' | 'readings' | 'method' | 'guide'
export function LabStage({ entry }: { entry: LabEntry }) {
  const host = useRef<HTMLDivElement>(null), frame = useRef<HTMLDivElement>(null), route = useRoute(), toast = useWorkspace(s => s.toast), wide = useMedia('(min-width: 1080px)'), phone = useMedia('(max-width: 719px)')
  const [exp, setExp] = useState<Experiment | null>(null), [params, setParams] = useState<Params>({}), [playing, setPlayingState] = useState(false), [speed, setSpeed] = useState(1), [info, setInfo] = useState<Info | null>(null)
  const [busy, setBusy] = useState<string | null>('Preparing the laboratory'), [fail, setFail] = useState<string | null>(null), [reads, setReads] = useState<Readout[]>([]), [beat, setBeat] = useState(0), [stats, setStats] = useState<Stats | null>(null)
  const [tab, setTab] = useState<Tab>('readings'), [left, setLeft] = useState(true), [right, setRight] = useState(true), [quality, setQuality] = useState<Quality>((recall('science.quality') as Quality) ?? 'auto'), [rec, setRec] = useState<{ stop: () => Promise<Blob> } | null>(null), [pins, setPins] = useState<Record<string, Series[]>>({}), [saving, setSaving] = useState(false), [taught, setTaught] = useState(false), [full, setFull] = useState(false)
  const S = useRef<{ e?: UniverseEngine; lab?: LabInstance; p: Params; playing: boolean; speed: number; seed: number; exp?: Experiment; wait?: boolean }>({ p: {}, playing: false, speed: 1, seed: 1 })
  const dept = DEPARTMENTS.find(d => d.id === entry.dept)!
  const setPlaying = useCallback((v: boolean) => { S.current.playing = v; setPlayingState(v); if (S.current.e) { S.current.e.running = v || !!S.current.lab?.frame; S.current.e.wake() } }, [])
  const poll = useCallback(() => { const l = S.current.lab; if (l) { S.current.wait = !!l.settled && !l.settled(); /* Some answers come later, such as the size of an organ that must be fetched first. */ try { setReads(l.readouts?.() ?? []) } catch { /* a readout may be undefined for one frame while a model rebuilds */ } setBeat(b => b + 1) } }, [])
  const reset = useCallback(() => { S.current.lab?.reset?.(); S.current.e?.wake(); poll() }, [poll])
  const change = useCallback((k: string, v: Value) => {
    const s = S.current; if (s.p[k] === v) return; s.p[k] = v; setParams({ ...s.p })
    try { const r = s.lab?.param ? s.lab.param(k, v, s.p) : 'reset'; if (r === 'reset') s.lab?.reset?.() } catch (e) { toast((e as Error).message, 'error') } s.e?.wake(); poll()
  }, [poll, toast])
  const apply = useCallback((set: Params) => { const s = S.current; Object.assign(s.p, set); setParams({ ...s.p }); try { if (s.lab?.param) { let r = false; for (const [k, v] of Object.entries(set)) if (s.lab.param(k, v, s.p) === 'reset') r = true; if (r) s.lab.reset?.() } else s.lab?.reset?.() } catch (e) { toast((e as Error).message, 'error') } s.e?.wake(); poll() }, [poll, toast])

  useEffect(() => {
    let off = false, e: UniverseEngine | undefined, lab: LabInstance | undefined, timer = 0; const s = S.current
    if (!webglAvailable()) { setFail('This laboratory needs WebGL 2, which this browser or device does not provide. The Computing department works without it.'); setBusy(null); return }
    ;(async () => {
      try {
        const x = (await entry.load()).default as Experiment; if (off) return
        let p = defaults(x), seed = 1, cam: number[] | undefined
        const share = route.query.get('s'), runId = route.query.get('run'), preset = route.query.get('preset')
        if (share) { try { const d = decodeState(share); p = sanitize(x, d.p); seed = Number(d.n) || 1; cam = Array.isArray(d.c) ? d.c.map(Number) : undefined } catch { toast('That share link could not be read, so the default setup is shown', 'error') } }
        else if (runId) { const r = await getRun(runId); if (r) { p = sanitize(x, r.params); seed = r.seed; cam = r.camera; toast(`Reproducing “${r.title}”`) } else toast('That saved run is not in this browser', 'error') }
        else if (preset) { const q = x.presets?.find(q => slug(q.name) === preset); if (q) p = { ...p, ...q.set } }
        s.p = p; s.seed = seed; s.exp = x; setExp(x); setParams({ ...p }); setSpeed(1); s.speed = 1
        e = new UniverseEngine(host.current!, (recall('science.quality') as Quality) ?? 'auto'); s.e = e; e.onStats = setStats; if (wide) e.setInsets(300, 356, 0, 70) /* the first framing must know what the panels cover */
        lab = await x.create({ engine: e, params: p, seed, select: setInfo, setParam: change, notify: (m, t) => toast(m, t), busy: setBusy, setPlaying }); if (off) { lab.dispose?.(); e.dispose(); return }
        s.lab = lab; e.tick = dt => { if (s.playing) lab!.update?.(dt * s.speed); lab!.frame?.(dt) }
        if (cam?.length === 6 && cam.every(Number.isFinite)) { e.camera.position.fromArray(cam); e.controls.target.fromArray(cam, 3); e.controls.update() }
        setBusy(null); setPlaying(x.autoplay !== false && x.plays !== false && !!lab.update); poll()
        if (route.query.get('guide')) setTab('guide'); timer = window.setInterval(() => { if ((s.playing || lab!.frame || s.wait) && !document.hidden) poll() }, 220)
        ;(window as any).__lab = { engine: e, lab, state: s }
      } catch (err) { console.error(err); if (!lab) { e?.dispose(); s.e = undefined } if (!off) { setFail((err as Error).message || 'The laboratory could not start'); setBusy(null) } }
    })()
    const lost = () => setFail('The graphics device was reset. Reload the page to continue; saved runs are not affected.'); host.current?.addEventListener('contextlost', lost)
    return () => { off = true; clearInterval(timer); s.lab = undefined; lab?.dispose?.(); if (lab) e?.dispose(); s.e = undefined; setInfo(null) }
  }, [entry.id])
  useEffect(() => { S.current.speed = speed }, [speed])
  useEffect(() => { const e = S.current.e; if (e) wide ? e.setInsets(left ? 300 : 0, right ? 356 : 0, 0, 70) : e.setInsets(0, 0) }, [wide, left, right, busy])
  useEffect(() => { const f = (e: KeyboardEvent) => { if ((e.target as HTMLElement).closest('input,textarea,select,button,a,[role=tab],dialog,[contenteditable]')) return; if (e.key === ' ' && S.current.lab?.update) { e.preventDefault(); setPlaying(!S.current.playing) } else if (e.key === 'r' && !e.metaKey && !e.ctrlKey) reset() }; addEventListener('keydown', f); const g = () => setFull(!!document.fullscreenElement); document.addEventListener('fullscreenchange', g); return () => { removeEventListener('keydown', f); document.removeEventListener('fullscreenchange', g) } }, [reset, setPlaying])

  const lab = S.current.lab, eng = S.current.e, charts = (lab?.charts ?? []).filter(c => c.when?.() ?? true)
  const viewScale = () => { const u = lab?.unit?.(); if (!u || !eng || !Number.isFinite(u)) return null; const d = eng.camera.position.distanceTo(eng.controls.target) * 2 * Math.tan((eng.camera.fov * Math.PI) / 360) * u; return d > 0 ? Math.log10(d) : null }
  const seriesNow = (): SavedSeries[] => charts.flatMap(c => c.series().map(q => ({ chart: c.id, title: c.title, x: c.x, y: c.y, name: q.name, kind: q.kind, ...thin(q.x, q.y) })))
  const camera = () => (eng ? [...eng.camera.position.toArray(), ...eng.controls.target.toArray()] : undefined)
  const caption = () => [`SCIENCE: ${entry.title}${lab?.time ? `, ${lab.time()}` : ''}`, `${exp!.method.evidence.map(k => EVIDENCE[k].name).join(' + ')}. ${exp!.method.engine}. ${exp!.method.evidenceNote}`]
  const attempt = async (f: () => unknown | Promise<unknown>) => { try { await f() } catch (e) { toast((e as Error).message || 'That did not work', 'error') } }
  const keepRun = (more: { project?: string; title?: string; observation?: string; extra?: SavedSeries[] } = {}) => saveRun({ ...(more.project ? { project: more.project } : {}), lab: entry.id, labTitle: entry.title, title: more.title ?? `${entry.title}, ${new Date().toLocaleString([], { dateStyle: 'medium', timeStyle: 'short' })}`, params: { ...S.current.p }, readouts: lab!.readouts?.() ?? [], series: [...(more.extra ?? []), ...seriesNow()], thumb: eng!.thumbnail(), observation: more.observation ?? '', annotations: [], seed: S.current.seed, engine: exp!.method.engine, method: { version: exp!.method.version, numerics: exp!.method.numerics, timestep: exp!.method.timestep, evidence: exp!.method.evidence }, time: lab!.time?.(), camera: camera() })
  const record = () => attempt(async () => { setSaving(true); try { const r = await keepRun(); toast('Run recorded', 'info', { href: `#/workspace/${r.project}?run=${r.id}`, text: 'Add an observation' }) } finally { setSaving(false) } })
  const png = (width?: number) => attempt(async () => save(`${slug(entry.title)}${width ? '-4k' : ''}.png`, await eng!.screenshot({ width, caption: caption() })))
  const video = () => attempt(async () => { if (rec) { const b = await rec.stop(); setRec(null); save(`${slug(entry.title)}.${b.type.includes('mp4') ? 'mp4' : 'webm'}`, b) } else setRec(eng!.startRecording()) })
  const paused = (what: string, f: (tick: () => void) => Promise<Blob>, name: string) => attempt(async () => { const was = S.current.playing; setPlaying(false); setBusy(what); await new Promise(r => setTimeout(r, 60)); try { save(name, await f(() => { lab!.update?.(S.current.speed / 30); lab!.frame?.(1 / 30) })) } finally { setBusy(null); setPlaying(was); poll() } })
  const moving = () => paused('Recording six seconds of motion', t => toAnimatedGLB(lab!.exportRoot?.('glb') ?? eng!.root, t, { frames: 180, fps: 30 }), `${slug(entry.title)}-animated.glb`)
  const frames = () => paused('Rendering 150 frames', t => toFrames(() => eng!.screenshot({ width: 1920, labels: true }), t, slug(entry.title), { frames: 150, fps: 30, progress: (i, n) => i % 5 === 0 && setBusy(`Rendering frame ${i} of ${n}`), note: { lab: entry.id, title: entry.title, parameters: S.current.p, seed: S.current.seed, method: exp!.method } }), `${slug(entry.title)}-frames.zip`)
  const csv = () => attempt(() => { const q = seriesNow(); if (!q.length) throw new Error('There is no graph data yet. Press play first.'); save(`${slug(entry.title)}.csv`, seriesCSV(q), 'text/csv') })
  const json = () => attempt(() => save(`${slug(entry.title)}-run.json`, JSON.stringify({ format: 'science-run', version: 1, lab: entry.id, title: entry.title, exported: new Date().toISOString(), parameters: S.current.p, seed: S.current.seed, readouts: lab!.readouts?.(), series: seriesNow(), method: exp!.method }, null, 2), 'application/json'))
  const share = () => attempt(async () => { const u = shareURL(entry.id, S.current.p, S.current.seed, camera()); if (navigator.share && phone) await navigator.share({ title: entry.title, url: u }); else { await navigator.clipboard.writeText(u); toast('Link copied. It reproduces this exact setup.') } })
  const open = (f?: File | null) => f && attempt(async () => { if (f.size > 25e6) throw new Error('Files up to 25 MB can be opened here'); await lab!.files!.load(f.name, await f.text()); eng?.wake(1000); poll(); toast(`Opened ${f.name}`) })
  const pin = () => { const p: Record<string, Series[]> = {}; for (const c of charts) p[c.id] = c.series().map(q => ({ ...q, x: Array.from(q.x), y: Array.from(q.y), name: `${q.name} (kept)`, dash: true, kind: q.kind === 'bars' ? 'line' : q.kind })); setPins(p); toast('Current graphs kept as dashed lines. Change something and compare.') }

  const vals = useMemo(() => Object.fromEntries(reads.map(plain).map(r => [r.key, r.value])), [reads])
  const chartSeries = useMemo(() => charts.map(c => { try { return [...c.series(), ...(pins[c.id] ?? [])] } catch { return [] } }), [beat, pins, exp])
  const controls = exp && <div className="dock-body">
    {!!exp.presets?.length && <div className="presets"><h3>Start from</h3>{exp.presets.map(q => <button key={q.name} type="button" className={Object.entries(q.set).every(([k, v]) => params[k] === v) ? 'on' : ''} title={q.note} onClick={() => apply(q.set)}>{q.name}</button>)}</div>}
    <ParamPanel defs={exp.params} params={params} set={change} />
    {lab?.Panel && <lab.Panel />}
    {lab?.files && <label className="btn file"><Icon name="folder" /><span>{lab.files.label}</span><input type="file" accept={lab.files.accept} onChange={e => { void open(e.target.files?.[0]); e.target.value = '' }} /></label>}
    {!!lab?.actions?.some(a => a.when?.() ?? true) && <div className="actions">{lab.actions.filter(a => a.when?.() ?? true).map(a => <Btn key={a.label} small title={a.help} onClick={() => { attempt(a.run); eng?.wake(); poll() }}>{a.label}</Btn>)}</div>}
  </div>
  const readings = <div className="dock-body">
    {info && <section className="picked"><header><h3>{info.title}</h3><Btn icon="close" small aria-label="Clear selection" onClick={() => setInfo(null)} /></header>{info.subtitle && <p className="sub">{info.subtitle}</p>}{info.text && <p>{info.text}</p>}{info.rows && <dl>{info.rows.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>}{info.link && <a href={info.link.url} {...(info.link.url.startsWith('#') ? {} : { target: '_blank', rel: 'noreferrer' })}>{info.link.text}</a>}</section>}
    {reads.length > 0 && <dl className="reads">{reads.map(r => <div key={r.key}><dt>{r.label}{r.symbol && <em className="sym"><Sub>{r.symbol}</Sub></em>}</dt><dd>{typeof r.value === 'number' ? fmt(r.value, r.digits ?? 4) : r.value}{r.unit && <span><Sub>{r.unit}</Sub></span>}</dd></div>)}</dl>}
    {charts.map((c, i) => <Plot key={c.id} compact title={c.title} x={c.x} y={c.y} series={chartSeries[i] ?? []} height={186} xLog={c.xLog} yLog={c.yLog} yMin={c.yMin} yMax={c.yMax} xMin={c.xMin} xMax={c.xMax} mark={c.mark?.()} note={c.note} />)}
    {charts.length > 0 && <div className="actions"><Btn small onClick={pin}>Keep these graphs to compare</Btn>{Object.keys(pins).length > 0 && <Btn small tone="ghost" onClick={() => setPins({})}>Clear kept graphs</Btn>}</div>}
    {!info && !reads.length && !charts.length && <p className="hint">Select something in the view to read about it.</p>}
  </div>
  const now = () => Object.fromEntries((S.current.lab?.readouts?.() ?? []).map(plain).map(r => [r.key, r.value]))
  /** Runs the model without waiting for the clock. The page stays responsive. */
  const forward = async (sec: number) => { const l = S.current.lab, N = Math.round(sec * 60); if (!l) return false; const was = S.current.playing; setPlaying(false); try { for (let i = 0; i < N && S.current.lab === l;) { const t = performance.now(); while (i < N && performance.now() - t < 14) { l.update?.(1 / 60); i++ } eng?.wake(); if (i < N) await new Promise(r => setTimeout(r)) } l.frame?.(1 / 60); for (let k = 0; k < 400 && l.settled && !l.settled(); k++) await new Promise(r => setTimeout(r, 50)); return S.current.lab === l && (!l.settled || l.settled()) } finally { setPlaying(was); poll() } }
  const bench: Bench = { id: entry.id, title: entry.title, refs: exp?.method.references ?? [], params, reads: vals, now, live: () => S.current.p, waiting: !!S.current.wait, clean: q => ({ ...(exp ? Object.fromEntries(Object.entries(defaults(exp)).filter(([k, v]) => S.current.p[k] !== v)) : {}), ...q }), about: k => { const r = reads.find(q => q.key === k), d = exp?.params.find(q => q.key === k); return r ? plain(r) : d ?? null }, def: k => exp?.params.find(q => q.key === k) ?? null, set: (p, play, fresh) => { apply(p); if (fresh) reset(); if (play !== undefined) setPlaying(play) }, forward,
    record: async o => (await keepRun({ project: o.project, title: o.title, observation: o.note, extra: o.table.pts.every(p => typeof p.x === 'number') ? [{ chart: 'course', title: 'Readings', x: o.table.x, y: o.table.y, name: o.table.y, kind: 'dots', xs: o.table.pts.map(p => p.x as number), ys: o.table.pts.map(p => p.y) }] : [] })).id }
  ;(window as any).__bench = bench // for the tests
  const G = exp?.guide
  const films = filmsOf(entry.id), theory = films.flatMap(t => taughtBy(t.id)), ties = passing(entry.id)
  const more = <>{films.length > 0 && <section className="guide-films"><h3>{films.length > 1 ? 'Films shot here' : 'A film shot here'}</h3><ul>{films.map(t => <li key={t.id}><a href={`#/topic/${t.id}`}>{t.title}</a><small>{t.line}</small></li>)}</ul></section>}{ties.length > 0 && <section className="guide-films"><h3>How it connects</h3><ul>{ties.map(t => <li key={t.id}><a href={address(`/connections/${t.id}`)}>{t.title}</a><small>{t.line}</small></li>)}</ul></section>}{theory.length > 0 && <section className="guide-films"><h3>The theory behind it</h3><ul>{theory.map(c => <li key={c.id}><a href={address(`/theory/${c.id}`)}>{c.title}</a><small>{c.line}</small></li>)}</ul></section>}</>
  const cur: Tab = wide && tab === 'controls' ? 'readings' : tab, tabs: [Tab, string][] = [...(wide ? [] : [['controls', 'Controls']] as [Tab, string][]), ['readings', 'Readings'], ['method', 'Method'], ...(COURSES[entry.id] ? [['guide', 'Course']] as [Tab, string][] : [])]
  useEffect(() => { if (!wide) setTab(route.query.get('guide') ? 'guide' : 'controls') }, [wide])
  useEffect(() => { if (cur === 'guide') setTaught(true) }, [cur])
  const speeds = exp?.speeds ?? [0.25, 0.5, 1, 2, 4]

  return <div className={`lab ${wide ? 'wide' : ''} ${phone ? 'phone' : ''}`} ref={frame} style={{ '--accent': dept.accent } as React.CSSProperties}>
    <header className="lab-bar">
      <a className="back" href={`#/dept/${dept.id}`}><Icon name="left" /><span>{dept.name}</span></a><h1>{entry.title}</h1>
      <div className="tags">{exp?.method.evidence.map(k => <EvidenceTag key={k} kind={k} />)}</div>
      <div className="lab-tools">{!busy && !fail && <>
        <Btn icon="save" tone="primary" disabled={saving} onClick={record}>Record run</Btn>
        <Menu label={rec ? 'Recording' : 'Capture'} icon={rec ? 'record' : 'camera'}><button onClick={() => png()}>Image (PNG)</button><button onClick={() => png(3840)}>Image, 3840 px wide (PNG)</button><button onClick={video}>{rec ? 'Stop and save video' : 'Record video of the view'}</button>{lab?.update && exp?.plays !== false && <button onClick={frames}>Image sequence, 5 s at 30 fps (ZIP)</button>}</Menu>
        <Menu label="Export" icon="export">{charts.length > 0 && <button onClick={csv}>Graph data (CSV)</button>}<button onClick={json}>Run with method (JSON)</button>{lab?.downloads?.map(d => <button key={d.label} onClick={() => attempt(async () => save(d.name, await d.make(), d.type))}>{d.label}</button>)}<button onClick={() => attempt(async () => save(`${slug(entry.title)}.glb`, await toGLB(lab?.exportRoot?.('glb') ?? eng!.root)))}>3D model (GLB)</button>{lab?.update && exp?.plays !== false && <button onClick={moving}>Animated 3D scene, 6 s (GLB)</button>}<button onClick={() => attempt(async () => save(`${slug(entry.title)}.stl`, await toSTL(lab?.exportRoot?.('stl') ?? eng!.root)))}>3D model for printing (STL)</button></Menu>
        <Btn icon="share" onClick={share}>Share</Btn></>}</div>
    </header>
    <Trail params={params} reads={vals} />
    <div className="lab-main">
      <div className="stage" ref={host} onDragOver={e => { if (lab?.files) e.preventDefault() }} onDrop={e => { if (lab?.files) { e.preventDefault(); void open(e.dataTransfer.files[0]) } }}>
        {busy && <Loading>{busy}</Loading>}{fail && <div className="stage-fail" role="alert"><h2>This laboratory stopped</h2><p>{fail}</p><Btn onClick={() => location.reload()}>Reload</Btn></div>}
        {rec && <div className="rec-dot">Recording</div>}
      </div>
      {wide && <aside className={`dock left ${left ? '' : 'shut'}`} aria-label="Controls"><button type="button" className="dock-tab" aria-expanded={left} onClick={() => setLeft(!left)}><Icon name={left ? 'left' : 'sliders'} size={16} /><span className="sr">{left ? 'Hide controls' : 'Show controls'}</span></button>{left && controls}</aside>}
      <aside className={`dock right ${right || !wide ? '' : 'shut'}`} aria-label="Readings and method">{wide && <button type="button" className="dock-tab" aria-expanded={right} onClick={() => setRight(!right)}><Icon name={right ? 'right' : 'chart'} size={16} /><span className="sr">{right ? 'Hide readings' : 'Show readings'}</span></button>}
        {(right || !wide || taught) && exp && <div style={{ display: right || !wide ? 'contents' : 'none' }}>{/* the readings of a course must survive when the panel is put away */}<Tabs label="Laboratory panels" tabs={tabs} value={cur} onChange={setTab} /><div role="tabpanel" className="dock-scroll">{cur === 'controls' ? controls : cur === 'readings' ? readings : cur === 'method' ? <MethodPanel method={exp.method} /> : null}{taught && (!busy || S.current.lab) && <div hidden={cur !== 'guide'}><Suspense fallback={<Loading>Opening the course</Loading>}><Course bench={bench} guide={G} start={+(route.query.get('level') ?? 0)} more={more} /></Suspense></div>}</div></div>}</aside>
      <footer className="transport" style={wide ? { left: left ? 300 : 0, right: right ? 356 : 0 } : undefined}>
        {lab?.update && exp?.plays !== false && <><Btn icon={playing ? 'pause' : 'play'} className="play" aria-label={playing ? 'Pause' : 'Play'} onClick={() => setPlaying(!playing)} />{!playing && <Btn icon="step" aria-label="Advance one step" onClick={() => { for (let i = 0; i < 4; i++) lab.update!(1 / 60 * speed); eng?.wake(); poll() }} />}</>}
        {lab?.reset && <Btn icon="reset" aria-label="Reset" onClick={reset} />}
        {lab?.update && exp?.plays !== false && speeds.length > 1 && <label className="speed"><span className="sr">Playback speed</span><select value={speed} onChange={e => setSpeed(+e.target.value)}>{speeds.map(v => <option key={v} value={v}>{v}×</option>)}</select></label>}
        {lab?.time && <output className="clock" data-beat={beat}>{lab.time()}</output>}
        {/* Only where the view has a real size. A chart of temperature against brightness has none. */}{!phone && viewScale() !== null && <ScaleRuler at={viewScale()!} />}
        {!phone && <Menu label={stats ? `${Math.round(stats.fps)} fps` : 'Graphics'}><fieldset className="quality"><legend>Graphics quality</legend>{(['auto', 'high', 'medium', 'low'] as Quality[]).map(q => <label key={q}><input type="radio" name="quality" checked={quality === q} onChange={() => { setQuality(q); remember('science.quality', q); eng?.setQuality(q) }} />{q[0].toUpperCase() + q.slice(1)}</label>)}{stats && <dl><div><dt>Frame time</dt><dd>{stats.ms.toFixed(1)} ms</dd></div><div><dt>Draw calls</dt><dd>{stats.calls}</dd></div><div><dt>Triangles</dt><dd>{fmt(stats.triangles)}</dd></div><div><dt>Pixel ratio</dt><dd>{stats.dpr.toFixed(2)}</dd></div></dl>}</fieldset></Menu>}
        <Btn icon="full" aria-label={full ? 'Leave full screen' : 'Full screen'} onClick={() => attempt(() => (document.fullscreenElement ? document.exitFullscreen() : frame.current!.requestFullscreen()))} />
      </footer>
    </div>
  </div>
}
function thin(x: ArrayLike<number>, y: ArrayLike<number>, max = 1200) { const st = Math.max(1, Math.ceil(x.length / max)), xs: number[] = [], ys: number[] = []; for (let i = 0; i < x.length; i += st) { xs.push(+(+x[i]).toPrecision(7)); ys.push(+(+y[i]).toPrecision(7)) } return { xs, ys } }
