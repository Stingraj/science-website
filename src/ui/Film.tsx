import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import type { LabEntry } from '@/catalog'
import { Director } from '@/core/director'
import { UniverseEngine, webglAvailable, type Quality } from '@/core/engine'
import { defaults, type Experiment, type LabInstance, type Params, type Readout, type Value } from '@/core/experiment'
import { save, shareURL, slug } from '@/core/files'
import { fmt } from '@/core/units'
import { useMedia } from '@/router'
import { lasts, settings, type Reads, type Shot, type Topic } from '@/topics/types'
import { useWorkspace } from '@/workspace/store'
import { Btn, Field, Loading, Menu, Sub } from './kit'
import { Plot } from './Plot'
import { Tex } from './text'

const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches
const value = (key: string, digits: number | undefined, r: Reads, p: Params) => { const v = key.startsWith('p.') ? p[key.slice(2)] : r[key]; return v === undefined ? undefined : typeof v === 'number' ? fmt(v, digits ?? 3) : String(v) }
/** The sentence with its live numbers filled in. */
export const spoken = (say: string, r: Reads, p: Params) => say.replace(/\{([^}:]+)(?::(\d+))?\}/g, (_, k, d) => value(k, d && +d, r, p) ?? '…')
const Say = ({ text, r, p }: { text: string; r: Reads; p: Params }) => <>{text.split(/(\{[^}]+\})/).map((t, i) => { const m = /^\{([^}:]+)(?::(\d+))?\}$/.exec(t); return m ? <b key={i} className="live" title="Read from the running experiment">{value(m[1], m[2] ? +m[2] : undefined, r, p) ?? '…'}</b> : t })}</>
const clock = (s: number) => { const q = Math.floor(s), ms = Math.round((s - q) * 1000); return `${String(Math.floor(q / 3600)).padStart(2, '0')}:${String(Math.floor(q / 60) % 60).padStart(2, '0')}:${String(q % 60).padStart(2, '0')}.${String(ms).padStart(3, '0')}` }

export interface FilmHandle { jump: (i: number) => void; run: (v: boolean) => void; state: () => { shot: number; playing: boolean; done: boolean; params: Params; readouts: Readout[] } }
/** A topic played inside its laboratory: the model runs, the director flies the camera, and the visitor can take over at any moment. */
export function Film({ topic, entry, start = 0, handle, onShot, onEnd, after }: { topic: Topic; entry: LabEntry; start?: number; handle?: React.RefObject<FilmHandle | null>; onShot?: (i: number) => void; onEnd?: () => void; after?: ReactNode }) {
  const host = useRef<HTMLDivElement>(null), box = useRef<HTMLElement>(null), bar = useRef<HTMLOListElement>(null), toast = useWorkspace(s => s.toast), phone = useMedia('(max-width: 719px)')
  const [exp, setExp] = useState<Experiment | null>(null), [busy, setBusy] = useState<string | null>('Setting the scene'), [ahead, setAhead] = useState(false), [fail, setFail] = useState<string | null>(null), [i, setI] = useState(start), [run, setRun] = useState(false), [free, setFree] = useState(false), [done, setDone] = useState(false), [reads, setReads] = useState<Readout[]>([]), [params, setParams] = useState<Params>({}), [voice, setVoice] = useState(false), [pace, setPace] = useState(1), [rec, setRec] = useState(false), [heard, setHeard] = useState('')
  const sideRef = useRef<HTMLElement>(null)
  const S = useRef({ p: {} as Params, base: {} as Params, i: -1, t: 0, run: false, busy: true, load: false, done: false, pace: 1, voice: false, talking: false, last: 0, inset: [0, 0], e: null as UniverseEngine | null, lab: null as LabInstance | null, d: null as Director | null, job: 0, seed: 1, rec: null as { stop: () => Promise<Blob> } | null })
  const shot: Shot = topic.shots[i], total = useMemo(() => topic.shots.reduce((a, s) => a + lasts(s), 0), [topic])
  const R = useCallback((): Reads => Object.fromEntries((S.current.lab?.readouts?.() ?? []).map(q => [q.key, q.value])), [])
  const poll = useCallback(() => { const s = S.current; if (!s.lab) return; try { setReads(s.lab.readouts?.() ?? []) } catch { /* a reading can be missing for one frame while the model rebuilds */ } }, [])
  /** Change settings the way the laboratory expects, and rebuild once if any of them asks for it. */
  const apply = useCallback((q: Params) => { const s = S.current; let again = false; const c = Object.entries(q).filter(([k, v]) => s.p[k] !== v); for (const [k, v] of c) s.p[k] = v; for (const [k, v] of c) if (!s.lab!.param || s.lab!.param(k, v, s.p) === 'reset') again = true; if (again) s.lab!.reset?.(); if (c.length) setParams({ ...s.p }); s.e!.wake(); return again }, [])
  const hush = () => { S.current.talking = false; if (typeof speechSynthesis !== 'undefined') speechSynthesis.cancel() }
  const talk = useCallback(() => { const s = S.current; if (!s.voice || typeof speechSynthesis === 'undefined') return; hush(); const q = topic.shots[s.i], u = new SpeechSynthesisUtterance(spoken(q.say, R(), s.p).replace(/(\d)[\u202f\u2009 ](?=\d{3})/g, '$1').replace(/−/g, 'minus ')); u.lang = 'en'; u.rate = 0.97 * s.pace; s.talking = true; u.onend = u.onerror = () => { s.talking = false }; speechSynthesis.speak(u) }, [topic, R])
  const go = useCallback((v: boolean) => { const s = S.current; s.run = v; setRun(v); if (!s.e || !s.d) return; if (v) { if (!s.d.on) { s.d.resume(); setFree(false) } s.d.paused = false; s.e.running = true; if (typeof speechSynthesis !== 'undefined' && speechSynthesis.paused) speechSynthesis.resume() } else { poll(); setParams({ ...s.p }); s.d.paused = true; s.e.running = false; if (typeof speechSynthesis !== 'undefined' && s.talking) speechSynthesis.pause() } s.e.wake() }, [poll])
  /** Let the model run before the picture is shown, without freezing the page. */
  const skip = useCallback(async (secs: number, rate: number, job: number, most = 14000) => { const s = S.current; let left = Math.min(secs, 60); const t0 = performance.now(), dt = 1 / 60; const slow = setTimeout(() => setAhead(true), 260); try { while (left > 1e-6 && job === s.job && performance.now() - t0 < most) { const a = performance.now(); while (left > 1e-6 && performance.now() - a < 26) { s.lab!.update?.(dt * rate); left -= dt } await new Promise(r => setTimeout(r)) } } finally { clearTimeout(slow); setAhead(false) } }, [])
  const enter = useCallback(async (k: number, how: 'next' | 'jump' = 'jump') => {
    const s = S.current, job = ++s.job, q = topic.shots[k]; if (!s.lab || !s.d) return; hush(); s.busy = true; s.t = 0; s.done = false; setDone(false); if (!s.d.on) { s.d.take(); setFree(false) }
    const want = settings(topic, s.base, k), again = apply(want); if (how === 'jump' || q.reset) { if (!again) s.lab.reset?.() }
    /* A restart may put a slider back to its start, and new settings may need files or a long calculation. */
    apply(want); const asked = performance.now(); while ((s.load || (s.lab?.settled?.() === false && performance.now() - asked < 12000)) && job === s.job) await new Promise(r => setTimeout(r, 40)); if (job !== s.job || !s.lab) return
    const pre = q.skip ?? 0; if (how === 'jump' && !q.reset && s.lab.update) { let past = 0; for (let j = k - 1; j >= 0; j--) { const w = topic.shots[j]; past += (w.play === false ? 0 : lasts(w) * (w.speed ?? 1)) + (w.skip ?? 0); if (w.reset) break } if (past) { await skip(past, 1, job, 3500); if (job !== s.job || !s.lab) return; apply(want) /* catching up may have moved a slider this shot has set */ } }
    if (pre && s.lab.update) await skip(pre, 1, job); if (job !== s.job || !s.lab) return
    s.i = k; setI(k); s.d.rate = s.pace; s.d.shot(q.cam ?? {}, lasts(q), q.tags); s.busy = false; poll(); setHeard(`${q.title}. ${spoken(q.say, R(), s.p)}`); onShot?.(k); if (s.run) { s.e!.running = true; s.d.paused = false } else s.d.paused = true; s.e!.wake(5000); talk()
  }, [topic, apply, skip, poll, talk, R, onShot])
  const finish = useCallback(() => { const s = S.current; s.done = true; setDone(true); hush(); if (s.rec) void stopRec(); if (topic.yours.set) apply(topic.yours.set); s.d!.shot(topic.shots.at(-1)!.cam ? { ...topic.shots.at(-1)!.cam, push: 1, turn: 0.5, move: 1.5 } : {}, 9999); s.d!.release(); setFree(true); s.run = true; setRun(true); onEnd?.() }, [topic, apply, onEnd])
  const turn = useCallback((k: number) => { if (k >= topic.shots.length) finish(); else if (k >= 0) void enter(k, k === S.current.i + 1 && !S.current.done ? 'next' : 'jump') }, [topic, enter, finish])
  const T = useRef(turn); T.current = turn
  if (handle) handle.current = { jump: k => { turn(k); box.current?.scrollIntoView({ block: 'start', behavior: calm() ? 'auto' : 'smooth' }) }, run: go, state: () => { const s = S.current; return { shot: s.i + 1, playing: s.run, done: s.done, params: { ...s.p }, readouts: s.lab?.readouts?.() ?? [] } } }

  useEffect(() => {
    let off = false, e: UniverseEngine | undefined, lab: LabInstance | undefined, timer = 0; const s = S.current
    if (!webglAvailable()) { setFail('This film needs WebGL 2, which this browser or device does not provide. The whole text is below.'); setBusy(null); return }
    void (async () => {
      const x = (await entry.load()).default as Experiment; if (off || !host.current) return
      const pre = topic.preset ? x.presets?.find(q => slug(q.name) === topic.preset)?.set : undefined; s.base = { ...defaults(x), ...pre }; s.p = settings(topic, s.base, Math.min(start, topic.shots.length - 1)); setExp(x); setParams({ ...s.p })
      e = new UniverseEngine(host.current, (localStorage.getItem('science.quality') as Quality) ?? 'auto'); s.e = e; e.setInsets(0, 0, phone ? 0 : 34, phone ? 0 : 150)
      const set = (k: string, v: Value) => { if (s.p[k] === v) return; if (s.d?.on && !s.done) { s.p[k] = v; return } apply({ [k]: v }) }
      lab = await x.create({ engine: e, params: s.p, seed: s.seed, select: () => {}, setParam: set, notify: () => {}, busy: m => { s.load = !!m; if (!off) setBusy(m) }, setPlaying: () => {} }); if (off) { lab.dispose?.(); e.dispose(); return }
      s.lab = lab; e.controls.enableZoom = matchMedia('(pointer: fine)').matches; const d = new Director(e, n => lab!.spot?.(n) ?? null); s.d = d; d.take()
      e.tick = dt => {
        const q = topic.shots[s.i]; if (!q && !s.done) return; const wide = !phone, w = [wide && !s.done && (q?.show || q?.chart || q?.eq) ? 250 : 0]; if (Math.abs(w[0] - s.inset[0]) > 1) { s.inset[0] += (w[0] - s.inset[0]) * Math.min(1, dt * 4); e!.setInsets(0, s.inset[0], wide ? 34 : 0, wide ? 150 : 0) }
        e!.cover = wide && sideRef.current?.childElementCount ? [sideRef.current.offsetLeft, sideRef.current.offsetTop + sideRef.current.offsetHeight] : null
        if (s.done) { lab!.update?.(dt); lab!.frame?.(dt); return }
        if (!s.run || s.busy || s.load) { s.last = performance.now(); return }
        const L = lasts(q), now = performance.now(); s.t += Math.min(0.25, Math.max(0, (now - s.last) / 1000)) * s.pace; s.last = now
        for (const [k, [a, b]] of Object.entries(q.ramp ?? {})) { const f = Math.min(1, Math.max(0, (s.t / L - 0.12) / 0.7)), v = +(a + (b - a) * f).toPrecision(5); if (s.p[k] !== v) { s.p[k] = v; if (!lab!.param || lab!.param(k, v, s.p) === 'reset') lab!.reset?.() } }
        if (q.play !== false) lab!.update?.(dt * (q.speed ?? 1) * s.pace); lab!.frame?.(dt)
        bar.current?.children[s.i]?.firstElementChild?.setAttribute('style', `--f:${Math.min(1, s.t / L)}`)
        if (s.t >= L && !s.talking) { s.busy = true; queueMicrotask(() => T.current(s.i + 1)) }
      }
      const grab = () => { if (s.d?.on) { hush(); s.run = false; setRun(false); poll(); setParams({ ...s.p }); s.d.release(); setFree(true); e!.running = false; e!.wake(2000) } }
      e.canvas.addEventListener('pointerdown', grab, true); e.canvas.addEventListener('wheel', ev => { if (s.d?.on) ev.stopPropagation() }, { capture: true, passive: true }); e.onKey = ev => { if (/^(Arrow|[+=-]$)/.test(ev.key)) grab(); return false }
      setBusy(null); s.run = !calm() && new URLSearchParams(location.hash.split('?')[1]).get('play') !== '0'; setRun(s.run); await enter(Math.min(start, topic.shots.length - 1)); timer = window.setInterval(() => { if (!document.hidden && (s.run || s.done)) { poll(); setParams({ ...s.p }) } }, 250)
      ;(window as any).__lab = { engine: e, lab, state: s }; (window as any).__film = {
        shots: topic.shots.length, go, enter: (k: number) => enter(k), next: (k: number) => enter(k, 'next'), finish,
        /** Play one shot without waiting for the clock, and say whether what it claims came true. */
        prove: (k: number, budget = 9000) => { const q = topic.shots[k], L = lasts(q), t0 = performance.now(); for (let t = 0; t < L && performance.now() - t0 < budget; t += 1 / 30) { for (const [n, [a, b]] of Object.entries(q.ramp ?? {})) { const f = Math.min(1, Math.max(0, (t / L - 0.12) / 0.7)), v = +(a + (b - a) * f).toPrecision(5); if (s.p[n] !== v) { s.p[n] = v; if (!lab!.param || lab!.param(n, v, s.p) === 'reset') lab!.reset?.() } } if (q.play !== false) lab!.update?.((1 / 30) * (q.speed ?? 1)); lab!.frame?.(1 / 30); d.paused = false; d.step(1 / 30) } for (const [n, [, b]] of Object.entries(q.ramp ?? {})) if (s.p[n] !== b) { s.p[n] = b; if (!lab!.param || lab!.param(n, b, s.p) === 'reset') lab!.reset?.() } const r = R(); e!.render(); return { say: spoken(q.say, r, s.p), holds: q.holds ? !!q.holds(r, s.p) : null, lost: [q.cam?.at, ...(q.tags ?? []).map(z => z[1])].filter(z => z !== undefined && !d.where(z)), show: (q.show ?? []).filter(z => !(z in r)), chart: q.chart ? !!lab!.charts?.some(c => c.id === q.chart && (c.when?.() ?? true)) : true, reads: r, params: { ...s.p }, cam: [...e!.camera.position.toArray(), ...e!.controls.target.toArray()] } },
      }
    })().catch(err => { console.error(err); if (!off) { setFail((err as Error).message || 'The film could not start'); setBusy(null) } })
    const hide = () => { if (document.hidden) hush() }; document.addEventListener('visibilitychange', hide)
    return () => { off = true; s.job++; hush(); clearInterval(timer); document.removeEventListener('visibilitychange', hide); s.d?.dispose(); lab?.dispose?.(); if (lab) e?.dispose(); s.e = null; s.lab = null; s.d = null; s.i = -1; delete (window as any).__film }
  }, [topic.id])
  useEffect(() => { S.current.pace = pace; if (S.current.d) S.current.d.rate = pace }, [pace])
  useEffect(() => { S.current.voice = voice; if (voice) talk(); else hush() }, [voice])
  useEffect(() => { const f = (ev: KeyboardEvent) => { if ((ev.target as HTMLElement).closest('input,textarea,select,button,a,summary,dialog,[role=application]')) return; if (ev.key === ' ') { ev.preventDefault(); go(!S.current.run) } else if (ev.key === 'ArrowRight' || ev.key === 'ArrowLeft') T.current(S.current.i + (ev.key === 'ArrowRight' ? 1 : -1)) }; addEventListener('keydown', f); return () => removeEventListener('keydown', f) }, [go])

  const lab = S.current.lab, r = Object.fromEntries(reads.map(q => [q.key, q.value])), chart = lab?.charts?.find(c => c.id === (done ? topic.shots.findLast(s => s.chart)?.chart : shot.chart)), shown = done ? topic.shots.findLast(s => s.show)?.show : shot.show
  const cam = () => { const e = S.current.e; return e ? [...e.camera.position.toArray(), ...e.controls.target.toArray()] : undefined }
  const open = () => { location.hash = `${shareURL(entry.id, S.current.p, S.current.seed, cam()).split('#')[1]}&film=${topic.id}.${i + 1}` }
  const vtt = () => { let t = 0; save(`${slug(topic.title)}.vtt`, `WEBVTT\n\nNOTE ${topic.title}. SCIENCE\n\n` + topic.shots.map((s, k) => { const a = t; t += lasts(s); return `${k + 1}\n${clock(a)} --> ${clock(t - 0.05)}\n${spoken(s.say, r, params)}\n` }).join('\n'), 'text/vtt') }
  const stopRec = async () => { const s = S.current; if (!s.rec) return; const b = await s.rec.stop(); s.rec = null; setRec(false); save(`${slug(topic.title)}.${b.type.includes('mp4') ? 'mp4' : 'webm'}`, b) }
  const film = () => { const s = S.current; try { if (s.rec) { void stopRec(); return } void enter(0).then(() => { s.rec = s.e!.startRecording(); setRec(true); go(true) }); toast('Recording from the first shot. The file is saved at the end.') } catch (e) { toast((e as Error).message, 'error') } }
  const board = () => { let t = 0; save(`${slug(topic.title)}-shots.json`, JSON.stringify({ format: 'science-shots', version: 1, topic: topic.id, title: topic.title, lab: entry.id, seconds: +total.toFixed(1), note: 'Angles in degrees. dist is a multiple of the laboratory’s own framing. at is a label, a named part or a point in scene units.', shots: topic.shots.map((s, k) => { const a = t; t += lasts(s); return { start: +a.toFixed(2), end: +t.toFixed(2), title: s.title, narration: s.say, camera: s.cam ?? {}, settings: settings(topic, S.current.base, k), glide: s.ramp } }) }, null, 2), 'application/json') }
  const full = () => { if (document.fullscreenElement) void document.exitFullscreen(); else void box.current?.requestFullscreen?.() }
  const defs = (exp?.params ?? []).filter(d => topic.yours.keys.includes(d.key))
  return <section className={`film ${done ? 'done' : ''} ${free && !done ? 'free' : ''}`} ref={box} aria-label={`Film: ${topic.title}`}>
    <div className="stage" ref={host}>{busy && <Loading>{busy}</Loading>}{fail && <p className="stage-fail" role="alert">{fail}</p>}</div>
    {!fail && <>
      <div className="film-shade" aria-hidden="true" />
      {!busy && <aside ref={sideRef} className="film-side" aria-label="Instruments">
        {!!shown?.length && <dl>{shown.map(k => reads.find(q => q.key === k)).map(q => q && <div key={q.key}><dt>{q.label}</dt><dd>{typeof q.value === 'number' ? fmt(q.value, q.digits ?? 4) : q.value}{q.unit && <span><Sub>{q.unit}</Sub></span>}</dd></div>)}</dl>}
        {shot.eq && !done && <Tex block>{shot.eq}</Tex>}
        {chart && (chart.when?.() ?? true) && <Plot compact title={chart.title} x={chart.x} y={chart.y} series={(() => { try { return chart.series() } catch { return [] } })()} height={phone ? 150 : 176} xLog={chart.xLog} yLog={chart.yLog} yMin={chart.yMin} yMax={chart.yMax} xMin={chart.xMin} xMax={chart.xMax} mark={chart.mark?.()} />}
      </aside>}
      {ahead && <p className="film-ahead" role="status">Letting the model run ahead</p>}
      {!done ? <div className="film-say" key={i}><h2>{shot.title}</h2><p><Say text={shot.say} r={r} p={params} /></p></div>
        : <div className="film-yours"><h2>Your turn</h2><p>{topic.yours.text}</p>{defs.map(d => <Field key={d.key} d={d} value={params[d.key]} onChange={v => apply({ [d.key]: v })} />)}<div className="actions"><Btn tone="primary" onClick={open}>Open the whole laboratory</Btn><Btn icon="reset" onClick={() => { go(true); turn(0) }}>Watch again</Btn>{lab?.reset && <Btn tone="ghost" onClick={() => { S.current.lab?.reset?.(); poll() }}>Start the model again</Btn>}</div>{after}</div>}
      <div className="film-bar"><Btn icon={done ? 'reset' : run ? 'pause' : 'play'} aria-label={done ? 'Watch again' : run ? 'Pause' : 'Play'} disabled={!!busy} onClick={() => (done ? (go(true), turn(0)) : go(!run))} />
        <ol ref={bar} aria-label="Shots">{topic.shots.map((s, k) => <li key={k} style={{ flexGrow: lasts(s) }}><button type="button" style={{ '--f': k < i || done ? 1 : 0 } as React.CSSProperties} aria-current={k === i && !done ? 'step' : undefined} aria-label={`Shot ${k + 1} of ${topic.shots.length}: ${s.title}`} title={s.title} onClick={() => turn(k)} /></li>)}</ol>
        <Btn icon="left" aria-label="Previous shot" disabled={!!busy || i === 0} onClick={() => turn(i - 1)} /><Btn icon="right" aria-label={i === topic.shots.length - 1 ? 'Finish' : 'Next shot'} disabled={!!busy || done} onClick={() => turn(i + 1)} />
        <Btn small className="film-voice" active={voice} onClick={() => setVoice(!voice)}>{voice ? 'Voice on' : 'Voice off'}</Btn>
        <Menu label="More" align="right"><button type="button" onClick={() => setPace(pace === 1 ? 0.7 : pace === 0.7 ? 1.5 : 1)}>Speed: {pace === 1 ? 'normal' : pace < 1 ? 'slow' : 'fast'}</button><button type="button" onClick={full}>Full screen</button><button type="button" onClick={film}>{rec ? 'Stop recording and save' : 'Record this film as video'}</button><button type="button" onClick={vtt}>Save captions (VTT)</button><button type="button" onClick={board}>Save shot list with camera (JSON)</button><button type="button" onClick={open}>Open the laboratory at this moment</button></Menu></div>
      {free && !done && <div className="film-free"><p>You have the camera.</p><Btn small tone="primary" icon="play" onClick={() => go(true)}>Carry on with the film</Btn><Btn small onClick={open}>Open the laboratory</Btn></div>}
      <p className="sr" role="status">{heard}</p>
    </>}
  </section>
}
