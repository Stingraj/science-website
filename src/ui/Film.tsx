import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { lab as labOf, type LabEntry } from '@/catalog'
import { Director } from '@/core/director'
import { UniverseEngine, webglAvailable, type Quality } from '@/core/engine'
import { defaults, type Experiment, type LabInstance, type Params, type Readout, type Value } from '@/core/experiment'
import { save, shareURL, slug } from '@/core/files'
import { recall } from '@/core/memory'
import { Reel } from '@/core/reel'
import { fmt } from '@/core/units'
import { go as visit, note, route, useMedia } from '@/router'
import { crossing, lasts, legAt, legsOf, settings, until, type Reads, type Script, type Shot } from '@/topics/types'
import { useWorkspace } from '@/workspace/store'
import { Crossing } from './Crossing'
import { Btn, Field, Icon, Loading, Menu, Sub } from './kit'
import { Plot } from './Plot'
import { Tex } from './text'

const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches
const value = (key: string, digits: number | undefined, r: Reads, p: Params) => { const v = key.startsWith('p.') ? p[key.slice(2)] : r[key]; return v === undefined ? undefined : typeof v === 'number' ? fmt(v, digits ?? 3) : String(v) }
/** The sentence with its live numbers filled in. */
export const spoken = (say: string, r: Reads, p: Params) => say.replace(/\{([^}:]+)(?::(\d+))?\}/g, (_, k, d) => value(k, d && +d, r, p) ?? '…')
const Say = ({ text, r, p }: { text: string; r: Reads; p: Params }) => <>{text.split(/(\{[^}]+\})/).map((t, i) => { const m = /^\{([^}:]+)(?::(\d+))?\}$/.exec(t); return m ? <b key={i} className="live" title="Read from the running experiment">{value(m[1], m[2] ? +m[2] : undefined, r, p) ?? '…'}</b> : t })}</>
const clock = (s: number) => { const q = Math.floor(s), ms = Math.round((s - q) * 1000); return `${String(Math.floor(q / 3600)).padStart(2, '0')}:${String(Math.floor(q / 60) % 60).padStart(2, '0')}:${String(q % 60).padStart(2, '0')}.${String(ms).padStart(3, '0')}` }

export interface FilmHandle { jump: (i: number) => void | Promise<unknown>; run: (v: boolean) => void; state: () => { shot: number; playing: boolean; done: boolean; params: Params; readouts: Readout[] } }
/** A topic played inside its laboratory: the model runs, the director flies the camera, and the visitor can take over at any moment. */
export function Film({ topic, entry, start = 0, handle, onReady, onShot, onEnd, after, embedded = false, wait = false, home, leave }: { topic: Script; entry: LabEntry; start?: number; handle?: React.RefObject<FilmHandle | null>; onReady?: () => void; onShot?: (i: number) => void; onEnd?: () => void; after?: ReactNode; embedded?: boolean; /** The page to come back to from the laboratory, when it is not the film’s own. */ home?: string; /** The film stands at its first picture until somebody starts it, and takes keys only while it has the focus. For films inside a text. */ wait?: boolean; /** Where to go on, for films that do not run in a laboratory of the platform. */ leave?: { to: string; text: string } }) {
  const host = useRef<HTMLDivElement>(null), box = useRef<HTMLElement>(null), bar = useRef<HTMLOListElement>(null), toast = useWorkspace(s => s.toast), phone = useMedia('(max-width: 719px)')
  const [exp, setExp] = useState<Experiment | null>(null), [busy, setBusy] = useState<string | null>('Setting the scene'), [ahead, setAhead] = useState(false), [fail, setFail] = useState<string | null>(null), [i, setI] = useState(start), [run, setRun] = useState(false), [free, setFree] = useState(false), [done, setDone] = useState(false), [reads, setReads] = useState<Readout[]>([]), [params, setParams] = useState<Params>({}), [voice, setVoice] = useState(false), [pace, setPace] = useState(1), [rec, setRec] = useState<'' | 'wait' | 'on'>(''), [heard, setHeard] = useState(''), [begun, setBegun] = useState(!wait); useEffect(() => { if (run || free) setBegun(true) }, [run, free])
  const sideRef = useRef<HTMLElement>(null), small = useRef(phone), said = useRef<string[]>([]), ready = useRef(onReady); small.current = phone; ready.current = onReady
  const S = useRef({ p: {} as Params, base: {} as Params, i: -1, t: 0, run: false, busy: true, load: false, done: false, pace: 1, voice: false, talking: null as SpeechSynthesisUtterance | null, last: 0, inset: [0, 0], e: null as UniverseEngine | null, lab: null as LabInstance | null, d: null as Director | null, job: 0, seed: 1, rec: null as { stop: () => Promise<Blob> } | null, recWait: false, leg: legAt(topic, start), goal: Math.min(start, topic.shots.length - 1), how: 'jump' as 'next' | 'jump', way: false, reel: null as Reel | null, hold: 0, halt: false, quick: false, begun: false, broken: false, lost: false, arrive: null as ((there: boolean) => void) | null })
  /* A film can walk through several laboratories. One is open at a time. */
  const legs = useMemo(() => legsOf(topic), [topic]), [leg, setLeg] = useState(() => legAt(topic, start)), [tries, setTries] = useState(0), [way, setWay] = useState<{ from: number; to: number; still: HTMLCanvasElement | null; off?: boolean } | null>(null), place = useCallback((n: number) => (topic.legs ? labOf(legs[n].lab)! : entry), [topic, legs, entry])
  const shot: Shot = topic.shots[i], total = useMemo(() => until(topic), [topic])
  const R = useCallback((): Reads => Object.fromEntries((S.current.lab?.readouts?.() ?? []).map(q => [q.key, q.value])), [])
  const poll = useCallback(() => { const s = S.current; if (!s.lab) return; try { setReads(s.lab.readouts?.() ?? []); if (!s.busy && !s.done && s.i >= 0) said.current[s.i] = spoken(topic.shots[s.i].say, R(), s.p) } catch { /* a reading can be missing for one frame while the model rebuilds */ } }, [topic, R])
  /** Change settings the way the laboratory expects, and rebuild once if any of them asks for it. */
  const apply = useCallback((q: Params) => { const s = S.current; let again = false; const c = Object.entries(q).filter(([k, v]) => s.p[k] !== v); for (const [k, v] of c) s.p[k] = v; for (const [k, v] of c) if (!s.lab!.param || s.lab!.param(k, v, s.p) === 'reset') again = true; if (again) s.lab!.reset?.(); if (c.length) setParams({ ...s.p }); s.e!.wake(); return again }, [])
  const hush = () => { S.current.talking = null; if (typeof speechSynthesis === 'undefined') return; speechSynthesis.cancel(); if (speechSynthesis.paused) speechSynthesis.resume() /* a paused voice would stay silent in the next film */ }
  const talk = useCallback((line?: string) => { const s = S.current; const say = line ?? (s.way ? legs[s.leg].over : s.i >= 0 ? spoken(topic.shots[s.i].say, R(), s.p) : undefined); if (!say || !s.voice || typeof speechSynthesis === 'undefined') return; hush(); const u = new SpeechSynthesisUtterance(say.replace(/(\d)[\u202f\u2009 ](?=\d{3})/g, '$1').replace(/−/g, 'minus ')); u.lang = 'en'; u.rate = 0.97 * s.pace; s.talking = u; u.onend = u.onerror = () => { if (s.talking === u) s.talking = null /* the end of a cancelled sentence is reported late */ }; speechSynthesis.speak(u) }, [topic, legs, R])
  const go = useCallback((v: boolean) => { const s = S.current; s.run = v; setRun(v); s.halt = !v; if (s.way) { if (typeof speechSynthesis !== 'undefined') { if (v) speechSynthesis.resume(); else if (s.talking) speechSynthesis.pause() } return } if (!s.e || !s.d) return; if (s.done) { s.e.running = v; s.e.wake(); return } if (v) { if (!s.d.on) { s.d.resume(); setFree(false) } s.d.paused = false; s.e.running = true; if (typeof speechSynthesis !== 'undefined' && speechSynthesis.paused) speechSynthesis.resume() } else { poll(); setParams({ ...s.p }); s.d.paused = true; s.e.running = false; if (typeof speechSynthesis !== 'undefined' && s.talking) speechSynthesis.pause() } s.e.wake() }, [poll])
  /** Let the model run before the picture is shown, without freezing the page. */
  const skip = useCallback(async (secs: number, rate: number, job: number, most = 14000) => { const s = S.current; let left = Math.min(secs, 60); const t0 = performance.now(), dt = 1 / 60; const slow = setTimeout(() => setAhead(true), 260); try { while (left > 1e-6 && job === s.job && performance.now() - t0 < most) { const a = performance.now(); while (left > 1e-6 && performance.now() - a < 26) { s.lab!.update?.(dt * rate); left -= dt } await new Promise(r => setTimeout(r)) } } finally { clearTimeout(slow); setAhead(false) } }, [])
  /** Begin a shot of the laboratory that is open. */
  const begin = useCallback(async (k: number, how: 'next' | 'jump' = 'jump') => {
    const s = S.current, job = ++s.job, q = topic.shots[k]; if (!s.lab || !s.d) return false; hush(); s.busy = true; s.t = 0; s.done = false; setDone(false); if (!s.d.on) { s.d.take(); setFree(false) }
    const want = settings(topic, s.base, k), again = apply(want); if (how === 'jump' || q.reset) { if (!again) s.lab.reset?.() }
    /* A restart may put a slider back to its start, and new settings may need files or a long calculation. */
    apply(want); const asked = performance.now(); while ((s.load || (s.lab?.settled?.() === false && performance.now() - asked < 12000)) && job === s.job) await new Promise(r => setTimeout(r, 40)); if (job !== s.job || !s.lab) return false
    const pre = q.skip ?? 0; if (how === 'jump' && !q.reset && s.lab.update) { let past = 0; for (let j = k - 1; j >= legs[s.leg].from; j--) { const w = topic.shots[j]; past += (w.play === false ? 0 : lasts(w) * (w.speed ?? 1)) + (w.skip ?? 0); if (w.reset) break } if (past) { await skip(past, 1, job, 3500); if (job !== s.job || !s.lab) return false; apply(want) /* catching up may have moved a slider this shot has set */ } }
    if (pre && s.lab.update) await skip(pre, 1, job); if (job !== s.job || !s.lab) return false
    if (s.way) { while (job === s.job && (s.halt || performance.now() < s.hold || (s.talking && performance.now() < s.hold + 15000))) await new Promise(r => setTimeout(r, 40)); if (job !== s.job || !s.lab) return false; s.way = false; hush(); setWay(w => w && { ...w, off: true }) }
    s.i = k; setI(k); s.d.rate = s.pace; s.d.shot(q.cam ?? {}, lasts(q), q.tags); s.busy = false; poll(); setHeard(`${q.title}. ${spoken(q.say, R(), s.p)}`); onShot?.(k); if (s.run) { s.e!.running = true; s.d.paused = false } else s.d.paused = true; s.e!.wake(5000); talk(); return true
  }, [topic, legs, apply, skip, poll, talk, R, onShot])
  /** Go to a shot, on the way to another laboratory if it is filmed there. The promise says whether the film arrived. */
  const enter = useCallback((k: number, how: 'next' | 'jump' = 'jump') => {
    const s = S.current, to = legAt(topic, k); if (!s.way && to === s.leg && !s.broken) return begin(k, how)
    return new Promise<boolean>(ok => {
      s.arrive?.(false); s.arrive = ok; s.goal = k; s.how = how; s.done = false; setDone(false); setI(k); setFree(false); setFail(null); s.halt = false; s.hold = how === 'next' && !s.quick ? performance.now() + (crossing(legs[to]) * 1000) / s.pace : 0
      if (to === s.leg) { /* already on the way there, or it could not be opened */ s.job++; setTries(n => n + 1); return }
      let still: HTMLCanvasElement | null = null; if (!s.way) try { still = s.e?.still() ?? null } catch { /* the crossing works without a picture */ }
      const from = s.leg; s.job++; s.way = true; s.busy = true; s.t = 0; s.leg = to; setWay(w => { const q = w?.off ? null : w /* one that is fading out has arrived */; return { from: q?.from ?? from, to, still: still ?? q?.still ?? null } }); s.reel?.cross(still, (place(to).scale ?? 0) < (place(from).scale ?? 0), [place(to).title, legs[to].over ?? '']); setHeard(legs[to].over ?? ''); setLeg(to)
    })
  }, [topic, legs, begin, place])
  const finish = useCallback(() => { const s = S.current; s.done = true; setDone(true); hush(); if (s.rec) void stopRec(); if (topic.yours.set) apply(topic.yours.set); s.d!.shot(topic.shots.at(-1)!.cam ? { ...topic.shots.at(-1)!.cam, push: 1, turn: 0.5, move: 1.5 } : {}, 9999); s.d!.release(); setFree(true); s.run = true; setRun(true); s.e!.running = true; s.e!.wake(); onEnd?.() }, [topic, apply, onEnd])
  const turn = useCallback((k: number) => { const s = S.current; if (s.way && k === s.goal + 1) { /* pressed on the way: do not wait any longer */ s.hold = 0; s.halt = false; hush(); return } if (k >= topic.shots.length) { if (!S.current.done) finish() } else if (k >= 0) return enter(k, k === s.i + 1 && !s.done && !s.way ? 'next' : 'jump') }, [topic, enter, finish])
  const T = useRef(turn); T.current = turn
  if (handle) handle.current = { jump: k => { const w = turn(k); if (!embedded) box.current?.scrollIntoView({ block: 'start', behavior: calm() ? 'auto' : 'smooth' }); return w }, run: go, state: () => { const s = S.current; return { shot: (s.way ? s.goal : s.i) + 1, playing: s.run, done: s.done, params: { ...s.p }, readouts: s.lab?.readouts?.() ?? [] } } }

  useEffect(() => {
    let off = false, e: UniverseEngine | undefined, lab: LabInstance | undefined, timer = 0; const s = S.current; s.load = s.broken = s.lost = false
    if (!webglAvailable()) { setFail('This film needs WebGL 2, which this browser or device does not provide. The whole text is below.'); setBusy(null); return }
    const here = legs[s.leg]; if (s.way && s.hold && here.over) talk(here.over)
    void (async () => {
      const x = (await place(s.leg).load()).default as Experiment; if (off || !host.current) return
      const pre = here.preset ? x.presets?.find(q => slug(q.name) === here.preset)?.set : undefined; s.base = { ...defaults(x), ...pre }; s.p = settings(topic, s.base, s.goal); setExp(x); setParams({ ...s.p })
      e = new UniverseEngine(host.current, (recall('science.quality') as Quality) ?? 'auto'); s.e = e; e.after = () => { if (!s.way) s.reel?.take(e!.canvas) }; let slim = small.current; const q0 = topic.shots[s.goal]; s.inset[0] = !slim && (q0.show || q0.chart || q0.eq) ? 250 : 0; e.setInsets(0, s.inset[0], slim ? 0 : 34, slim ? 0 : 150)
      const set = (k: string, v: Value) => { if (s.p[k] === v) return; if (s.d?.on && !s.done) { s.p[k] = v; return } apply({ [k]: v }) }
      lab = await x.create({ engine: e, params: s.p, seed: s.seed, select: () => {}, setParam: set, notify: (m, tone) => { if (!off && tone === 'error') toast(m, 'error') }, busy: m => { if (off) return /* a laboratory that was left must not hold up the next one */; s.load = !!m; setBusy(m) }, setPlaying: () => {} }); if (off) { lab.dispose?.(); e.dispose(); return }
      s.lab = lab; e.controls.enableZoom = matchMedia('(pointer: fine)').matches; const d = new Director(e, n => lab!.spot?.(n) ?? null); s.d = d; d.take()
      e.tick = dt => {
        const q = topic.shots[s.i]; if (!q && !s.done) return; const wide = !small.current, w = [wide && !s.done && (q?.show || q?.chart || q?.eq) ? 250 : 0]; if (Math.abs(w[0] - s.inset[0]) > 1 || slim === wide) { slim = !wide; if (slim) s.inset[0] = 0; else s.inset[0] += (w[0] - s.inset[0]) * Math.min(1, dt * 4); e!.setInsets(0, s.inset[0], wide ? 34 : 0, wide ? 150 : 0) }
        e!.cover = wide && sideRef.current?.childElementCount ? [sideRef.current.offsetLeft, sideRef.current.offsetTop + sideRef.current.offsetHeight] : null
        if (s.done) { if (s.run) lab!.update?.(dt); lab!.frame?.(s.run ? dt : 0); return }
        if (!s.run || s.busy || s.load) { s.last = performance.now(); if (!s.busy && !s.load) lab!.frame?.(0) /* some laboratories draw here, so a paused picture must pass too */; return }
        const L = lasts(q), now = performance.now(); s.t += Math.min(0.25, Math.max(0, (now - s.last) / 1000)) * s.pace; s.last = now
        for (const [k, [a, b]] of Object.entries(q.ramp ?? {})) { const f = Math.min(1, Math.max(0, (s.t / L - 0.12) / 0.7)), v = +(a + (b - a) * f).toPrecision(5); if (s.p[k] !== v) { s.p[k] = v; if (!lab!.param || lab!.param(k, v, s.p) === 'reset') lab!.reset?.() } }
        if (q.play !== false) lab!.update?.(dt * (q.speed ?? 1) * s.pace); lab!.frame?.(dt)
        bar.current?.children[s.i]?.firstElementChild?.setAttribute('style', `--f:${Math.min(1, s.t / L)}`)
        if (s.t >= L && (!s.talking || s.t > L * 2 + 15)) { /* a voice that never reports its end must not hold the film */ s.busy = true; queueMicrotask(() => T.current(s.i + 1)) }
      }
      const grab = () => { if (s.d?.on) { hush(); s.run = false; setRun(false); poll(); setParams({ ...s.p }); s.d.release(); setFree(true); e!.running = false; e!.wake(2000) } }
      /* A finger that moves up or down scrolls the page. Only one that moves sideways, or a second one, takes the camera. */
      let from: [number, number, number] | null = null; const finger = (ev: PointerEvent) => { if (!s.d?.on) { from = null; return } if (ev.type === 'pointerdown') { if (ev.pointerType !== 'touch' || from) { from = null; grab() } else from = [ev.pointerId, ev.clientX, ev.clientY] } else if (ev.type === 'pointermove') { if (from?.[0] !== ev.pointerId) return; if (Math.abs(ev.clientX - from[1]) > 12) { from = null; grab() } else ev.stopPropagation() } else from = null }
      for (const k of ['pointerdown', 'pointermove', 'pointerup', 'pointercancel'] as const) e.canvas.addEventListener(k, finger, true); e.canvas.addEventListener('wheel', ev => { if (s.d?.on) ev.stopPropagation() }, { capture: true, passive: true }); e.onKey = ev => { if (ev.key === ' ') { go(!s.run); return true } if (/^(Arrow|[+=-]$)/.test(ev.key)) grab(); return false }
      setBusy(null); box.current?.setAttribute('data-open', ''); if (!s.begun) { s.begun = true; s.run = !wait && !calm() && route().query.get('play') !== '0'; setRun(s.run) } const there = await begin(s.goal, s.way ? s.how : 'jump'); if (off) return; timer = window.setInterval(() => { if (!document.hidden && (s.run || s.done)) { poll(); setParams({ ...s.p }) } }, 250)
      ;(window as any).__lab = { engine: e, lab, state: s }; (window as any).__film = {
        shots: topic.shots.length, go, enter: async (k: number) => { await enter(k) }, next: async (k: number) => { s.quick = true; try { await enter(k, 'next') } finally { s.quick = false } }, finish,
        /** Play one shot without waiting for the clock, and say whether what it claims came true. */
        prove: (k: number, budget = 9000) => { const q = topic.shots[k], L = lasts(q), t0 = performance.now(); for (let t = 0; t < L && performance.now() - t0 < budget; t += 1 / 30) { for (const [n, [a, b]] of Object.entries(q.ramp ?? {})) { const f = Math.min(1, Math.max(0, (t / L - 0.12) / 0.7)), v = +(a + (b - a) * f).toPrecision(5); if (s.p[n] !== v) { s.p[n] = v; if (!lab!.param || lab!.param(n, v, s.p) === 'reset') lab!.reset?.() } } if (q.play !== false) lab!.update?.((1 / 30) * (q.speed ?? 1)); lab!.frame?.(1 / 30); d.paused = false; d.step(1 / 30) } for (const [n, [, b]] of Object.entries(q.ramp ?? {})) if (s.p[n] !== b) { s.p[n] = b; if (!lab!.param || lab!.param(n, b, s.p) === 'reset') lab!.reset?.() } const r = R(); e!.render(); return { say: spoken(q.say, r, s.p), holds: q.holds ? !!q.holds(r, s.p) : null, lost: [q.cam?.at, ...(q.tags ?? []).map(z => z[1])].filter(z => z !== undefined && !d.where(z)), show: (q.show ?? []).filter(z => !(z in r)), chart: q.chart ? !!lab!.charts?.some(c => c.id === q.chart && (c.when?.() ?? true)) : true, reads: r, params: { ...s.p }, cam: [...e!.camera.position.toArray(), ...e!.controls.target.toArray()] } },
      }
      ready.current?.(); if (there) { s.arrive?.(true); s.arrive = null } const on = legs[s.leg + 1]; if (on) void place(s.leg + 1).load().catch(() => {}) /* have the next place at hand */
    })().catch(err => { console.error(err); if (!lab) { e?.dispose(); if (!off) s.e = null } if (!off) { s.broken = true; s.lost = /dynamically imported module|module script/i.test(String((err as Error).message)); s.arrive?.(false); s.arrive = null; hush(); if (s.rec) { toast('The recording ends here, because the next laboratory did not open.'); void stopRec() } setFail(s.lost ? 'This laboratory could not be loaded. Check your connection and try again.' : (err as Error).message || 'The film could not start'); setBusy(null) } })
    const hide = () => { if (document.hidden) hush() }; document.addEventListener('visibilitychange', hide)
    return () => { off = true; s.job++; hush(); clearInterval(timer); document.removeEventListener('visibilitychange', hide); s.d?.dispose(); lab?.dispose?.(); if (lab) e?.dispose(); s.e = null; s.lab = null; s.d = null; s.i = -1; delete (window as any).__film }
  }, [topic.id, leg, tries])
  useEffect(() => { if (!way?.off) return; const t = setTimeout(() => setWay(null), 900); return () => clearTimeout(t) }, [way?.off])
  useEffect(() => () => { const s = S.current; s.arrive?.(false); s.arrive = null; void s.reel?.stop(); s.reel = null }, [])
  useEffect(() => { S.current.pace = pace; if (S.current.d) S.current.d.rate = pace }, [pace])
  useEffect(() => { S.current.voice = voice; if (voice) talk(); else hush() }, [voice])
  useEffect(() => { const f = (ev: KeyboardEvent) => { if (wait && !box.current?.contains(ev.target as Node)) return; if ((ev.target as HTMLElement).closest('input,textarea,select,button,a,summary,dialog,[role=application]')) return; if (ev.key === ' ') { ev.preventDefault(); go(!S.current.run) } else if ((ev.key === 'ArrowRight' && !S.current.done) || ev.key === 'ArrowLeft') { const s = S.current; void T.current((s.way || s.i < 0 ? s.goal : s.i) + (ev.key === 'ArrowRight' ? 1 : -1)) } }; addEventListener('keydown', f); return () => removeEventListener('keydown', f) }, [go])

  const lab = S.current.lab, r = Object.fromEntries(reads.map(q => [q.key, q.value])), chart = lab?.charts?.find(c => c.id === (done ? topic.shots.findLast(s => s.chart)?.chart : shot.chart)), shown = done ? topic.shots.findLast(s => s.show)?.show : shot.show
  const cam = () => { const e = S.current.e; return e ? [...e.camera.position.toArray(), ...e.controls.target.toArray()] : undefined }
  const open = () => { if (leave) { visit(leave.to); return } const to = `${shareURL(place(leg).id, S.current.p, S.current.seed, cam()).split('#')[1]}&film=${topic.id}.${i + 1}${home ? `&from=${home}` : ''}`; if (embedded) window.open(`#${to}`, '_blank', 'noopener'); else visit(to) }
  const vtt = () => { poll(); const seen = topic.shots.map((s, k) => said.current[k] ?? s.say.replace(/\{[^}]*\}/g, '…')); if (seen.some(q => q.includes('…'))) toast('Numbers are read from the running experiment. Shots you have not watched yet have … in their place.'); save(`${slug(topic.title)}.vtt`, `WEBVTT\n\nNOTE ${topic.title}. SCIENCE\n\n` + topic.shots.flatMap((s, k) => { const b = until(topic, k), l = legs.find(q => q.from === k && q.over); return [...(l ? [`${clock(b - crossing(l))} --> ${clock(b - 0.05)}\n${l.over}\n`] : []), `${clock(b)} --> ${clock(b + lasts(s) - 0.05)}\n${seen[k]}\n`] }).map((c, n) => `${n + 1}\n${c}`).join('\n'), 'text/vtt') }
  const stopRec = async () => { const s = S.current; const w = s.rec; if (!w) return; s.rec = s.reel = null; const b = await w.stop(); setRec(''); save(`${slug(topic.title)}.${b.type.includes('mp4') ? 'mp4' : 'webm'}`, b) }
  const film = async () => {
    const s = S.current; if (s.rec) { void stopRec(); return } if (s.recWait) return; s.recWait = true; setRec('wait')
    try { const there = await enter(0); if (!s.e) return; if (!there) { toast('Nothing was recorded, because the film moved to another shot first.'); return } s.rec = topic.legs ? (s.reel = new Reel(s.e.canvas)) : s.e.startRecording(); go(true); toast('Recording from the first shot. The file is saved at the end.') } catch (e) { toast((e as Error).message, 'error') } finally { s.recWait = false; setRec(s.rec ? 'on' : '') }
  }
  const board = async () => { const bases = await Promise.all(legs.map(async (l, n) => { const x = (await place(n).load()).default; return { ...defaults(x), ...(l.preset ? x.presets?.find((q: { name: string }) => slug(q.name) === l.preset)?.set : undefined) } })); save(`${slug(topic.title)}-shots.json`, JSON.stringify({ format: 'science-shots', version: 1, topic: topic.id, title: topic.title, lab: place(0).id, ...(topic.legs && { laboratories: legs.map((_, n) => place(n).id) }), seconds: +total.toFixed(1), note: 'Angles in degrees. dist is a multiple of the laboratory’s own framing. at is a label, a named part or a point in scene units.', shots: topic.shots.map((s, k) => { const a = until(topic, k), n = legAt(topic, k); return { start: +a.toFixed(2), end: +(a + lasts(s)).toFixed(2), ...(topic.legs && { lab: place(n).id, ...(legs[n].from === k && legs[n].over && { crossing: legs[n].over }) }), title: s.title, narration: s.say, camera: s.cam ?? {}, settings: settings(topic, bases[n], k), glide: s.ramp } }) }, null, 2), 'application/json') }
  /* The button that was pressed is gone now. Keep the keys with the film. */
  const hold = () => box.current?.focus({ preventScroll: true })
  const full = () => { if (document.fullscreenElement) void document.exitFullscreen(); else void box.current?.requestFullscreen?.() }
  /* A program file that did not arrive may be gone for good after an update, so the page is loaded again, at this shot. */
  const again = () => { if (S.current.lost) { const r = route(), q = new URLSearchParams(r.query); q.set('shot', String(i + 1)); note(`/${r.path.map(encodeURIComponent).join('/')}?${q}`); location.reload(); return } void enter(i); hold() }
  const defs = (exp?.params ?? []).filter(d => topic.yours.keys.includes(d.key))
  const on = way && !way.off, shut = !!busy && !on, further = legs[leg + 1]
  return <section className={`film ${done ? 'done' : ''} ${free && !done ? 'free' : ''} ${on ? 'way' : ''}`} ref={box} tabIndex={-1} aria-label={`Film: ${topic.title}`}>
    <div className="stage" ref={host}>{busy && <Loading>{busy}</Loading>}{way && !fail && <Crossing key={`${way.from}.${way.to}`} from={place(way.from)} to={place(way.to)} still={way.still} off={way.off} />}{fail && <p className="stage-fail" role="alert">{topic.legs ? `${place(leg).title}: ${fail}` : fail}</p>}</div>
    {fail && topic.legs && <div className="film-again"><Btn tone="primary" onClick={again}>Try again</Btn>{further && <Btn onClick={() => { void enter(further.from); hold() }}>Go on to the next laboratory</Btn>}</div>}
    {!fail && <>
      <div className="film-shade" aria-hidden="true" />
      {!busy && !on && <aside ref={sideRef} className="film-side" aria-label="Instruments">
        {!!shown?.length && <dl>{shown.map(k => reads.find(q => q.key === k)).map(q => q && <div key={q.key}><dt>{q.label}</dt><dd>{typeof q.value === 'number' ? fmt(q.value, q.digits ?? 4) : q.value}{q.unit && <span><Sub>{q.unit}</Sub></span>}</dd></div>)}</dl>}
        {shot.eq && !done && <Tex block>{shot.eq}</Tex>}
        {chart && (chart.when?.() ?? true) && <Plot compact title={chart.title} x={chart.x} y={chart.y} series={(() => { try { return chart.series() } catch { return [] } })()} height={phone ? 150 : 176} xLog={chart.xLog} yLog={chart.yLog} yMin={chart.yMin} yMax={chart.yMax} xMin={chart.xMin} xMax={chart.xMax} mark={chart.mark?.()} />}
      </aside>}
      {ahead && <p className="film-ahead" role="status">Letting the model run ahead</p>}
      {on ? <div className="film-say" key={`way.${way.to}`}><h2>On to: {place(way.to).title}</h2><p>{legs[way.to].over}</p></div> : !done ? <div className="film-say" key={i}><h2>{shot.title}</h2><p><Say text={shot.say} r={r} p={params} /></p></div>
        : <div className="film-yours"><h2>Your turn</h2><p>{topic.yours.text}</p>{defs.map(d => <Field key={d.key} d={d} value={params[d.key]} onChange={v => apply({ [d.key]: v })} />)}<div className="actions"><Btn tone="primary" onClick={open}>{leave?.text ?? 'Open the whole laboratory'}</Btn><Btn icon="reset" onClick={() => { go(true); turn(0); hold() }}>Watch again</Btn>{lab?.reset && <Btn tone="ghost" onClick={() => { S.current.lab?.reset?.(); poll() }}>Start the model again</Btn>}</div>{after}</div>}
      {!begun && !busy && <button type="button" className="film-play" onClick={() => { go(true); hold() }}><Icon name="play" size={20} />Watch the film<small>{total < 90 ? `${Math.round(total)} seconds` : `${(total / 60).toFixed(1).replace('.0', '')} minutes`}</small></button>}
      <div className="film-bar"><Btn icon={done ? 'reset' : run ? 'pause' : 'play'} aria-label={done ? 'Watch again' : run ? 'Pause' : 'Play'} aria-disabled={shut} onClick={() => { if (!shut) (done ? (go(true), turn(0)) : go(!run)) }} />
        <ol ref={bar} aria-label="Shots">{topic.shots.map((s, k) => <li key={k} className={k && legs.some(l => l.from === k) ? 'leg' : undefined} style={{ flexGrow: lasts(s) }}><button type="button" style={{ '--f': k < i || done ? 1 : 0 } as React.CSSProperties} aria-current={k === i && !done ? 'step' : undefined} aria-label={`Shot ${k + 1} of ${topic.shots.length}: ${s.title}`} title={topic.legs ? `${place(legAt(topic, k)).title}: ${s.title}` : s.title} onClick={() => turn(k)} /></li>)}</ol>
        <Btn icon="left" aria-label="Previous shot" aria-disabled={shut || i === 0} onClick={() => { if (!shut && i > 0) turn(i - 1) }} /><Btn icon="right" aria-label={i === topic.shots.length - 1 ? 'Finish' : 'Next shot'} aria-disabled={shut || done} onClick={() => { if (!shut && !done) turn(i + 1) }} />
        <Btn small className="film-voice" active={voice} onClick={() => setVoice(!voice)}>{voice ? 'Voice on' : 'Voice off'}</Btn>
        <Menu label="More" align="right"><button type="button" onClick={() => setPace(pace === 1 ? 0.7 : pace === 0.7 ? 1.5 : 1)}>Speed: {pace === 1 ? 'normal' : pace < 1 ? 'slow' : 'fast'}</button><button type="button" onClick={full}>Full screen</button><button type="button" disabled={rec === 'wait'} onClick={() => void film()}>{rec === 'on' ? 'Stop recording and save' : rec ? 'Preparing the recording' : 'Record this film as video'}</button><button type="button" onClick={vtt}>Save captions (VTT)</button><button type="button" onClick={() => void board()}>Save shot list with camera (JSON)</button>{!leave && <button type="button" disabled={!!on || !!busy} onClick={open}>Open the laboratory at this moment</button>}</Menu></div>
      {free && !done && <div className="film-free"><p>You have the camera.</p><Btn small tone="primary" icon="play" onClick={() => { go(true); hold() }}>Carry on with the film</Btn>{!leave && <Btn small onClick={open}>Open the laboratory</Btn>}</div>}
      <p className="sr" role="status">{heard}</p>
    </>}
  </section>
}
