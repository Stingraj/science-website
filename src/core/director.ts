import * as THREE from 'three'
import type { UniverseEngine } from './engine'

/** One camera instruction. Angles are in degrees; dist is a multiple of the framing the laboratory chooses for itself. */
export interface Cam {
  /** Compass direction the camera stands in, and its height above the horizon. */
  az?: number; el?: number
  /** 1 is the laboratory’s own distance. 0.3 is close. With a named spot that has a size, 1 frames the spot. */
  dist?: number
  /** What to look at: a label, an object, a spot the laboratory names, or a point. The camera follows it when it moves. */
  at?: string | [number, number, number]
  /** Slow movement during the shot: degrees per second around and upwards, and the factor by which the distance has changed at the end. */
  turn?: number; rise?: number; push?: number
  /** Seconds for the flight into this position. */
  move?: number
  /** Jump instead of flying. */
  cut?: boolean
}
export interface Pose { t: THREE.Vector3; r: number; az: number; el: number }
const D = Math.PI / 180, still = () => typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches
export const ease = (x: number) => { const t = Math.max(0, Math.min(1, x)); return t * t * t * (t * (6 * t - 15) + 10) }
export const poseOf = (p: THREE.Vector3, t: THREE.Vector3): Pose => { const d = p.clone().sub(t), r = Math.max(1e-9, d.length()); return { t: t.clone(), r, az: Math.atan2(d.x, d.z) / D, el: Math.asin(Math.max(-1, Math.min(1, d.y / r))) / D } }
export const placeOf = (q: Pose, o = new THREE.Vector3()) => o.set(Math.sin(q.az * D) * Math.cos(q.el * D), Math.sin(q.el * D), Math.cos(q.az * D) * Math.cos(q.el * D)).multiplyScalar(q.r).add(q.t)
const near = (a: number, b: number) => a + ((((b - a) % 360) + 540) % 360) - 180
/** Between two poses. The distance changes by equal ratios, and the target moves in step with it, so that a long zoom stays on its subject. */
export function between(a: Pose, b: Pose, x: number): Pose {
  const r = a.r * (b.r / a.r) ** x, zoom = Math.abs(Math.log(b.r / a.r)) > 0.35 ? (r - a.r) / (b.r - a.r) : x
  return { t: a.t.clone().lerp(b.t, zoom), r, az: a.az + (near(a.az, b.az) - a.az) * x, el: a.el + (b.el - a.el) * x }
}

/** Flies the camera through a laboratory. The laboratory keeps running and may still move its own framing; the director stays relative to it. */
export class Director {
  private e: UniverseEngine; private spot: (n: string) => { at: THREE.Vector3; r?: number } | null
  home: Pose; private from: Pose; private now: Pose; private cam: Cam = {}; private secs = 8; private t = 0; private way = 0; private aim: THREE.Vector3 | null = null; private seen = 0
  private lt = new THREE.Vector3(); private lp = new THREE.Vector3(); private tags: { l: ReturnType<UniverseEngine['label']>; at: Cam['at'] }[] = []; rate = 1
  constructor(e: UniverseEngine, spot?: (n: string) => { at: THREE.Vector3; r?: number } | null) { this.e = e; this.spot = spot ?? (() => null); this.home = e.flying ? poseOf(e.goal.position, e.goal.target) : poseOf(e.camera.position, e.controls.target); /* a model that has just been loaded is still being approached */ this.from = this.now = { ...this.home, t: this.home.t.clone() }; this.seen = e.goal.n }
  get on() { return this.e.director !== null }
  /** Where a name or a point is at this moment. Null when the laboratory does not show it. */
  where(at: Cam['at']) { if (at === undefined) return null; if (Array.isArray(at)) return { at: new THREE.Vector3(...at) as THREE.Vector3, r: undefined as number | undefined }; const s = this.spot(at); if (s) return { at: s.at.clone(), r: s.r }; const f = this.e.find(at); return f ? { at: f, r: undefined } : null }
  private relearn() { const g = this.e.goal; if (g.n !== this.seen) { this.seen = g.n; this.home = poseOf(g.position, g.target) } }
  private want(): Pose {
    const c = this.cam, w = this.where(c.at); let t = this.home.t, r = this.home.r
    if (w) { if (!this.aim) this.aim = w.at.clone(); t = this.aim; if (w.r) { const { l, r: ri, t: tp, b } = this.e.room, f = Math.tan((this.e.camera.fov * D) / 2); r = (w.r * 1.12) / Math.min(f * Math.max(0.3, (this.e.height - tp - b) / this.e.height), f * this.e.camera.aspect * Math.max(0.25, (this.e.width - l - ri) / this.e.width)) } }
    const k = still() ? 0 : this.way, u = still() ? 0 : Math.min(1, this.t / this.secs)
    return { t: t.clone(), r: r * (c.dist ?? 1) * (c.push ?? 1) ** ease(u * 0.9 + 0.05), az: (c.az ?? this.home.az) + (c.turn ?? 1.2) * k, el: Math.max(-88, Math.min(88, (c.el ?? this.home.el) + (c.rise ?? 0) * k)) }
  }
  /** Begin a shot. */
  shot(cam: Cam, secs: number, tags: [string, NonNullable<Cam['at']>][] = []) {
    this.follow(); this.relearn(); this.from = { ...this.now, t: this.now.t.clone() }; this.cam = cam; this.secs = secs; this.t = this.way = 0; this.aim = null
    this.tags.forEach(q => q.l.remove()); this.tags = tags.map(([text, at]) => { const w = this.where(at); return { at, l: this.e.label(text, w?.at ?? new THREE.Vector3(1e9, 0, 0), { cls: 'callout', priority: 20 }) } })
    if (cam.cut || still()) this.from = this.want()
  }
  /** Take the camera. It starts from wherever the visitor left it. */
  take() { this.relearn(); this.e.halt(); this.now = poseOf(this.e.camera.position, this.e.controls.target); this.from = { ...this.now, t: this.now.t.clone() }; this.lt.copy(this.e.controls.target); this.lp.copy(this.e.camera.position); this.e.director = dt => this.step(dt); this.e.canvas.style.touchAction = 'pan-y'; this.e.wake() }
  /** Give the camera back. */
  release() { this.e.director = null; this.e.canvas.style.touchAction = 'none'; this.e.controls.update() }
  /** Carry on with the present shot from where the camera is now. */
  resume() { this.take(); this.t = this.way = 0 }
  /** When the laboratory has moved its own framing since the last frame, go along with it. */
  private follow() {
    const T = this.e.controls.target, P = this.e.camera.position, s = T.clone().sub(this.lt), eps = this.now.r * 1e-6
    if (s.length() > eps || P.distanceTo(this.lp) > eps) { if (P.clone().sub(this.lp).distanceTo(s) > eps * 10) this.home = poseOf(P, T); else this.home.t.add(s); for (const q of [this.from, this.now]) q.t.add(s); this.aim?.add(s) }
    this.lt.copy(T); this.lp.copy(P)
  }
  paused = false
  step(dt: number) {
    const e = this.e, T = e.controls.target, P = e.camera.position; this.follow()
    this.relearn(); if (!this.paused) { this.t += dt; this.way += dt * this.rate }
    const w = this.where(this.cam.at); if (w && this.aim) this.aim.lerp(w.at, 1 - Math.exp(-dt * 9)); for (const q of this.tags) { const f = this.where(q.at); if (f && q.l.at instanceof THREE.Vector3) q.l.at.copy(f.at) }
    const goal = this.want(), m = this.cam.cut || still() ? 0 : (this.cam.move ?? 3.2), x = m ? ease(this.t / m) : 1
    this.now = x >= 1 ? goal : between(this.from, goal, x); placeOf(this.now, P); T.copy(this.now.t); e.camera.lookAt(T); this.lt.copy(T); this.lp.copy(P)
  }
  dispose() { this.tags.forEach(q => q.l.remove()); this.tags = []; this.e.director = null }
}
