import * as THREE from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js'
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js'
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js'
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js'

export type Quality = 'auto' | 'high' | 'medium' | 'low'
export interface Pick { object: THREE.Object3D; point: THREE.Vector3; instanceId?: number; index?: number; data: unknown }
export interface Label { el: HTMLElement; at: THREE.Vector3 | THREE.Object3D; offset: THREE.Vector3; radius: number; priority: number; visible: boolean; w: number; h: number; set(text: string): void; remove(): void }
export interface Stats { fps: number; ms: number; calls: number; triangles: number; points: number; dpr: number; tier: string; renderer: string }

const V = new THREE.Vector3(), reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches
let gl2: boolean | undefined /* asked once, because every question costs a graphics context */
export const webglAvailable = () => { try { return (gl2 ??= !!document.createElement('canvas').getContext('webgl2')) } catch { return (gl2 = false) } }

/**
 * Universe Engine: the one 3D runtime shared by every laboratory. It owns the renderer, camera, labels, picking,
 * capture and export, and renders only while something is moving so an idle laboratory costs nothing.
 */
export class UniverseEngine {
  renderer: THREE.WebGLRenderer; scene = new THREE.Scene(); camera: THREE.PerspectiveCamera; controls: OrbitControls
  root = new THREE.Group(); container: HTMLElement; canvas: HTMLCanvasElement
  private layer: HTMLElement; private composer: EffectComposer; private bloom: UnrealBloomPass; private labels = new Set<Label>()
  private raf = 0; private last = 0; private awakeUntil = 0; private ro: ResizeObserver; private ray = new THREE.Raycaster()
  private slow = 0; private frames = 0; private acc = 0; private scale = 1; private flight: ((dt: number) => boolean) | null = null
  private insets = { l: 0, r: 0, t: 0, b: 0 }; get room() { return this.insets }; /** Something laid over the top right corner of the picture, that labels must not run under: its left and bottom edge in pixels. */ cover: [number, number] | null = null; private bloomWanted = 0; readonly software: boolean
  quality: Quality = 'auto'; running = false; tick: ((dt: number) => void) | null = null; onStats: ((s: Stats) => void) | null = null
  pickables: THREE.Object3D[] = []; onPick: ((p: Pick | null) => void) | null = null; onKey: ((e: KeyboardEvent) => boolean) | null = null
  stats: Stats = { fps: 0, ms: 0, calls: 0, triangles: 0, points: 0, dpr: 1, tier: 'high', renderer: '' }
  width = 1; height = 1; recording: MediaRecorder | null = null; private dead = false
  /** Takes the camera over from the visitor and the laboratory while a film plays. Called after the laboratory has moved, with the real time passed in seconds. */
  director: ((dt: number) => void) | null = null
  /** Where the laboratory last asked the camera to go. */
  get flying() { return !!this.flight }
  /** Ends a flight where it is. Two cannot steer one camera. */
  halt() { this.flight = null }
  goal: { position: THREE.Vector3; target: THREE.Vector3; n: number } = { position: new THREE.Vector3(0, 2, 8), target: new THREE.Vector3(), n: 0 }

  constructor(container: HTMLElement, quality: Quality = 'auto') {
    this.container = container
    this.renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance', preserveDrawingBuffer: false, logarithmicDepthBuffer: false })
    this.canvas = this.renderer.domElement; this.canvas.tabIndex = 0; this.canvas.className = 'stage-canvas'
    this.canvas.setAttribute('role', 'application'); this.canvas.setAttribute('aria-label', '3D view. Drag or use the arrow keys to rotate, plus and minus to zoom.')
    const gl = this.renderer.getContext(), info = gl.getExtension('WEBGL_debug_renderer_info')
    this.stats.renderer = info ? String(gl.getParameter(info.UNMASKED_RENDERER_WEBGL)) : 'WebGL 2'
    this.software = /swiftshader|llvmpipe|software/i.test(this.stats.renderer)
    this.renderer.setClearColor(0x03060f); this.renderer.toneMapping = THREE.NeutralToneMapping; this.renderer.info.autoReset = false
    this.layer = document.createElement('div'); this.layer.className = 'stage-labels'; this.layer.setAttribute('aria-hidden', 'true')
    container.append(this.canvas, this.layer)
    this.camera = new THREE.PerspectiveCamera(42, 1, 0.01, 5000); this.camera.position.set(0, 2, 8)
    this.controls = new OrbitControls(this.camera, this.canvas); this.controls.enableDamping = !reduced(); this.controls.dampingFactor = 0.08; this.controls.zoomSpeed = 0.8
    this.controls.addEventListener('change', () => this.wake()); this.controls.addEventListener('start', () => { this.flight = null })
    this.scene.add(this.root); this.background()
    this.composer = new EffectComposer(this.renderer, new THREE.WebGLRenderTarget(1, 1, { type: THREE.HalfFloatType, samples: 4 }))
    this.composer.addPass(new RenderPass(this.scene, this.camera)); this.bloom = new UnrealBloomPass(new THREE.Vector2(256, 256), 0, 0.6, 0.85); this.bloom.enabled = false; this.composer.addPass(this.bloom); this.composer.addPass(new OutputPass())
    THREE.DefaultLoadingManager.onProgress = () => this.wake()
    this.pointer(); this.keys()
    this.canvas.addEventListener('webglcontextlost', e => { e.preventDefault(); container.dispatchEvent(new CustomEvent('contextlost', { bubbles: true })) })
    this.ro = new ResizeObserver(() => this.resize()); this.ro.observe(container)
    this.setQuality(new URLSearchParams(location.search).get('quality') as Quality ?? quality); this.resize(); this.wake(1500)
    const loop = (t: number) => { if (this.dead) return; this.raf = requestAnimationFrame(loop); this.frame(t) }
    this.raf = requestAnimationFrame(loop)
  }

  /** Keep rendering for a short while after a change. */
  wake(ms = 400) { this.awakeUntil = Math.max(this.awakeUntil, performance.now() + ms) }
  private frame(now: number) {
    const dt = Math.min(0.05, (now - this.last) / 1000 || 0.016), raw = now - this.last; this.last = now
    if (document.hidden) return
    if (!this.running && !this.flight && now > this.awakeUntil && !this.recording) { this.frames = 0; this.acc = 0; return }
    const t0 = performance.now()
    if (this.flight && this.flight(dt)) this.flight = null
    this.tick?.(dt); if (this.director) this.director(Math.min(0.25, raw / 1000 || 0.016)); else this.controls.update(dt); this.render(); this.after?.()
    const ms = performance.now() - t0; this.frames++; this.acc += raw
    if (this.acc > 500) {
      const s = this.stats, i = this.renderer.info.render
      s.fps = (1000 * this.frames) / this.acc; s.ms = ms; s.calls = i.calls; s.triangles = i.triangles; s.points = i.points; this.frames = 0; this.acc = 0; this.onStats?.({ ...s })
      if (this.quality === 'auto' && !this.software && this.running) { this.slow = s.fps < 38 ? this.slow + 1 : Math.max(0, this.slow - 1); if (this.slow >= 4) { this.slow = 0; if (this.scale > 0.6) { this.scale *= 0.82; this.applyQuality() } else if (this.bloom.enabled) { this.bloom.enabled = false; s.tier = 'low' } } }
    }
  }
  render() {
    this.renderer.info.reset()
    if (this.bloom.enabled) this.composer.render(); else this.renderer.render(this.scene, this.camera)
    this.placeLabels()
  }

  setQuality(q: Quality) { this.quality = q; this.scale = 1; this.applyQuality() }
  private applyQuality() {
    const q = this.quality === 'auto' ? (this.software ? 'low' : 'high') : this.quality, d = devicePixelRatio || 1
    const dpr = (q === 'high' ? Math.min(d, 2) : q === 'medium' ? Math.min(d, 1.25) : Math.min(d, 1)) * this.scale
    this.stats.dpr = dpr; this.stats.tier = q; this.renderer.setPixelRatio(dpr); this.composer.setPixelRatio(dpr); this.bloom.enabled = q !== 'low' && this.bloomWanted > 0; this.resize()
  }
  setBloom(strength: number, threshold = 0.85, radius = 0.6) { this.bloomWanted = strength; this.bloom.strength = strength; this.bloom.threshold = threshold; this.bloom.radius = radius; this.applyQuality() }
  /** Factor for particle counts and mesh detail. */
  get detail() { return this.stats.tier === 'high' ? 1 : this.stats.tier === 'medium' ? 0.7 : 0.45 }
  resize() {
    const w = Math.max(1, this.container.clientWidth), h = Math.max(1, this.container.clientHeight); this.width = w; this.height = h
    this.renderer.setSize(w, h); this.composer.setSize(w, h); this.camera.aspect = w / h; this.view(); this.wake()
  }
  /** Space covered by docked panels, so the subject is centred in what remains visible. */
  setInsets(l: number, r: number, t = 0, b = 0) { this.insets = { l, r, t, b }; this.view(); this.wake() }
  private view() { const { l, r, t, b } = this.insets; if (l || r || t || b) this.camera.setViewOffset(this.width, this.height, (r - l) / 2, (b - t) / 2, this.width, this.height); else this.camera.clearViewOffset(); this.camera.updateProjectionMatrix() }

  background(inner = '#0b1530', outer = '#03060f') {
    const c = document.createElement('canvas'); c.width = 512; c.height = 512; const g = c.getContext('2d')!, r = g.createRadialGradient(256, 230, 20, 256, 256, 380); r.addColorStop(0, inner); r.addColorStop(1, outer); g.fillStyle = r; g.fillRect(0, 0, 512, 512)
    const d = g.getImageData(0, 0, 512, 512); for (let i = 0; i < d.data.length; i += 4) { const n = (Math.random() - 0.5) * 2.4; d.data[i] += n; d.data[i + 1] += n; d.data[i + 2] += n } g.putImageData(d, 0, 0)
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; (this.scene.background as THREE.Texture | null)?.dispose?.(); this.scene.background = t
  }
  /** Studio lighting: soft image-based light plus a key and a cool rim. */
  studio(env = 0.55, key = 1.6) {
    const p = new THREE.PMREMGenerator(this.renderer), s = new THREE.Scene(), box = (w: number, h: number, c: number, i: number, x: number, y: number, z: number) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(i), side: THREE.DoubleSide })); m.position.set(x, y, z); m.lookAt(0, 0, 0); s.add(m) }
    s.background = new THREE.Color(0x24345c); box(9, 5, 0xeaf2ff, 6.5, 0, 9, 3); box(7, 5, 0xffffff, 2.4, 3, 2, 10); box(4, 8, 0x6fd6ff, 3.2, -10, 2, -2); box(4, 8, 0x8a7bff, 2.6, 10, 1, -4); box(12, 2, 0xffffff, 1.6, 0, -6, 8)
    this.scene.environment = p.fromScene(s, 0.03).texture; this.scene.environmentIntensity = env; p.dispose()
    const k = new THREE.DirectionalLight(0xffffff, key * 1.2); k.position.set(4, 7, 6); const r = new THREE.DirectionalLight(0x6fbaff, key * 0.45); r.position.set(-6, 2, -5); this.camera.add(k); this.scene.add(this.camera, r)
    return { key: k, rim: r }
  }

  label(text: string, at: THREE.Vector3 | THREE.Object3D, o: { cls?: string; offset?: [number, number, number]; radius?: number; priority?: number } = {}): Label {
    const el = document.createElement('span'); el.className = 'tag ' + (o.cls ?? ''); this.layer.append(el)
    const l: Label = { el, at, offset: new THREE.Vector3(...(o.offset ?? [0, 0, 0])), radius: o.radius ?? 0, priority: o.priority ?? 0, visible: true, w: 0, h: 0, set: (s: string) => { if (el.textContent !== s) { el.textContent = s; l.w = 0 } this.wake() }, remove: () => { el.remove(); this.labels.delete(l) } }
    l.set(text); this.labels.add(l); return l
  }
  /** Where a label with this text, or an object with this name, is now. */
  find(name: string): THREE.Vector3 | null {
    for (const l of this.labels) if (l.el.textContent === name && !l.el.classList.contains('callout')) return (l.at instanceof THREE.Object3D ? l.at.getWorldPosition(new THREE.Vector3()) : l.at.clone()).add(l.offset)
    const o = this.root.getObjectByName(name); return o ? o.getWorldPosition(new THREE.Vector3()) : null
  }
  clearLabels() { for (const l of [...this.labels]) l.remove() }
  private placeLabels() {
    const boxes: number[][] = [], sorted = [...this.labels].sort((a, b) => b.priority - a.priority)
    for (const l of sorted) {
      let on = l.visible, gap = 0
      if (on) {
        if (l.at instanceof THREE.Object3D) { l.at.getWorldPosition(V); for (let o: THREE.Object3D | null = l.at; o; o = o.parent) if (!o.visible) { on = false; break } } else V.copy(l.at)
        V.add(l.offset); gap = l.radius ? (l.radius * this.height) / (2 * Math.tan((this.camera.fov * Math.PI) / 360) * V.distanceTo(this.camera.position)) : 0; V.project(this.camera); if (V.z > 1 || V.z < -1 || Math.abs(V.x) > 1.05 || Math.abs(V.y) > 1.05) on = false
      }
      if (on) {
        if (!l.w) { l.el.style.display = ''; l.w = l.el.offsetWidth; l.h = l.el.offsetHeight }
        const x = ((V.x + 1) / 2) * this.width + gap, y = ((1 - V.y) / 2) * this.height, b = [x + 6, y - l.h / 2, x + 6 + l.w, y + l.h / 2], edge = Math.min(this.width - this.insets.r, this.cover && y - l.h / 2 < this.cover[1] ? this.cover[0] - 8 : Infinity)
        // A label that would run under a panel on the right goes to the other side of its point.
        if (b[2] > edge && x - 2 * gap - 6 - l.w > this.insets.l) { b[2] = x - 2 * gap - 6; b[0] = b[2] - l.w }
        if (b[0] > edge || b[2] < this.insets.l || boxes.some(q => b[0] < q[2] + 4 && b[2] > q[0] - 4 && b[1] < q[3] && b[3] > q[1])) on = false
        else { boxes.push(b); l.el.style.transform = `translate(${b[0].toFixed(1)}px,${b[1].toFixed(1)}px)` }
      }
      const d = on ? '' : 'none'; if (l.el.style.display !== d) l.el.style.display = d
    }
  }

  /** Let the user drag objects across a plane. Camera control pauses while an object is held. */
  drag(objs: () => THREE.Object3D[], move: (o: THREE.Object3D, p: THREE.Vector3) => void, o: { plane?: THREE.Plane; end?: (o: THREE.Object3D) => void } = {}) {
    let held: THREE.Object3D | null = null; const plane = o.plane ?? new THREE.Plane(new THREE.Vector3(0, 1, 0), 0), hit = new THREE.Vector3(), aim = (e: PointerEvent) => { const b = this.canvas.getBoundingClientRect(); this.ray.setFromCamera(new THREE.Vector2(((e.clientX - b.left) / b.width) * 2 - 1, 1 - ((e.clientY - b.top) / b.height) * 2), this.camera) }
    const down = (e: PointerEvent) => { if (e.button) return; aim(e); const h = this.ray.intersectObjects(objs(), true)[0]; if (!h) return; let q: THREE.Object3D | null = h.object; const L = objs(); while (q && !L.includes(q)) q = q.parent; if (!q) return; held = q; this.controls.enabled = false; this.canvas.style.cursor = 'grabbing' }
    const mv = (e: PointerEvent) => { if (!held) { if (e.buttons) return; aim(e); this.canvas.style.cursor = this.ray.intersectObjects(objs(), true).length ? 'grab' : ''; return } aim(e); if (this.ray.ray.intersectPlane(plane, hit)) { move(held, hit); this.wake() } }
    const up = () => { if (held) { o.end?.(held); held = null; this.controls.enabled = true; this.canvas.style.cursor = '' } }
    this.canvas.addEventListener('pointerdown', down, true); this.canvas.addEventListener('pointermove', mv); this.canvas.addEventListener('pointerup', up); this.canvas.addEventListener('pointercancel', up)
  }
  private pointer() {
    let x = 0, y = 0, down = false
    this.canvas.addEventListener('pointerdown', e => { x = e.clientX; y = e.clientY; down = true; this.wake() })
    this.canvas.addEventListener('pointerup', e => { if (!down) return; down = false; if (e.button === 0 && Math.hypot(e.clientX - x, e.clientY - y) < 5) this.onPick?.(this.pick(e.clientX, e.clientY)) })
    let next = 0; this.canvas.addEventListener('pointermove', e => { if (down || !this.pickables.length || performance.now() < next) return; next = performance.now() + 90; this.canvas.style.cursor = this.pick(e.clientX, e.clientY) ? 'pointer' : '' })
  }
  pick(cx: number, cy: number): Pick | null {
    const r = this.canvas.getBoundingClientRect(); this.ray.setFromCamera(new THREE.Vector2(((cx - r.left) / r.width) * 2 - 1, 1 - ((cy - r.top) / r.height) * 2), this.camera)
    const d = this.camera.position.distanceTo(this.controls.target); this.ray.params.Points.threshold = d * 0.008; this.ray.params.Line.threshold = d * 0.006
    const h = this.ray.intersectObjects(this.pickables.filter(o => { for (let p: THREE.Object3D | null = o; p; p = p.parent) if (!p.visible) return false; return true }), true)[0]; if (!h) return null
    let o: THREE.Object3D | null = h.object; while (o && o.userData.pick === undefined) o = o.parent
    return { object: h.object, point: h.point, instanceId: h.instanceId, index: h.index, data: o?.userData.pick }
  }
  private keys() {
    this.canvas.addEventListener('keydown', e => {
      if (this.onKey?.(e)) { e.preventDefault(); return }
      const s = new THREE.Spherical().setFromVector3(V.copy(this.camera.position).sub(this.controls.target)), k = e.key
      if (k === 'ArrowLeft') s.theta -= 0.12; else if (k === 'ArrowRight') s.theta += 0.12; else if (k === 'ArrowUp') s.phi -= 0.1; else if (k === 'ArrowDown') s.phi += 0.1; else if (k === '+' || k === '=') s.radius *= 0.88; else if (k === '-') s.radius /= 0.88; else return
      e.preventDefault(); s.makeSafe(); s.radius = Math.max(this.controls.minDistance, Math.min(this.controls.maxDistance, s.radius)); this.camera.position.setFromSpherical(s).add(this.controls.target); this.wake()
    })
  }

  /** Smooth camera move; instant when the viewer prefers reduced motion. */
  flyTo(position: THREE.Vector3, target: THREE.Vector3, seconds = 1.4) {
    this.goal = { position: position.clone(), target: target.clone(), n: this.goal.n + 1 }; if (this.director) { this.flight = null; this.wake(); return }
    if (reduced() || seconds <= 0) { this.camera.position.copy(position); this.controls.target.copy(target); this.controls.update(); this.flight = null; this.wake(); return }
    const p0 = this.camera.position.clone(), t0 = this.controls.target.clone(), a = position.clone(), b = target.clone(); let t = 0
    const r0 = Math.max(1e-6, p0.distanceTo(t0)), r1 = Math.max(1e-6, a.distanceTo(b)), d0 = p0.sub(t0).normalize(), d1 = a.sub(b).normalize()
    this.flight = dt => { t = Math.min(1, t + dt / seconds); const k = t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2; this.controls.target.lerpVectors(t0, b, k); this.camera.position.copy(d0).lerp(d1, k).normalize().multiplyScalar(r0 * (r1 / r0) ** k).add(this.controls.target); return t >= 1 }
  }
  /** Frame a sphere inside the visible area. A scene that is wider than it is high says how wide, and that counts wherever the free area is narrow. */
  fit(radius: number, target = new THREE.Vector3(), dir = new THREE.Vector3(0.5, 0.35, 1), seconds = 0, wide = radius) {
    const { l, r, t, b } = this.insets, vh = Math.max(0.3, (this.height - t - b) / this.height), vw = Math.max(0.25, (this.width - l - r) / this.width), f = Math.tan((this.camera.fov * Math.PI) / 360)
    const d = Math.max(radius / vh, wide / (this.camera.aspect * vw)) / f * 1.06; this.flyTo(dir.clone().normalize().multiplyScalar(d).add(target), target, seconds)
  }

  async screenshot(o: { scale?: number; caption?: string[]; labels?: boolean; width?: number } = {}): Promise<Blob> {
    const base = this.stats.dpr, s = o.width ? o.width / this.width : (o.scale ?? Math.max(2, base)), W = Math.round(this.width * s), H = Math.round(this.height * s)
    this.renderer.setPixelRatio(s); this.composer.setPixelRatio(s); this.renderer.setSize(this.width, this.height); this.composer.setSize(this.width, this.height); this.render()
    const c = document.createElement('canvas'); c.width = W; c.height = H; const g = c.getContext('2d')!; g.drawImage(this.canvas, 0, 0, W, H)
    if (o.labels !== false) { g.font = `500 ${12 * s}px "Archivo Variable", sans-serif`; g.textBaseline = 'middle'; for (const l of this.labels) if (l.el.style.display !== 'none') { const m = /translate\(([-\d.]+)px,\s*([-\d.]+)px/.exec(l.el.style.transform); if (m) { g.fillStyle = 'rgba(3,6,15,.72)'; g.fillRect(+m[1] * s, +m[2] * s, l.w * s, l.h * s); g.fillStyle = '#e8effc'; g.fillText(l.el.textContent ?? '', (+m[1] + 6) * s, (+m[2] + l.h / 2) * s) } } }
    if (o.caption?.length) { const f = 11.5 * s, h = (o.caption.length * 16 + 14) * s; g.fillStyle = 'rgba(3,6,15,.82)'; g.fillRect(0, H - h, W, h); g.textBaseline = 'top'; o.caption.forEach((t, i) => { g.font = `${i ? 400 : 600} ${f}px "Archivo Variable", sans-serif`; g.fillStyle = i ? '#8c9bbd' : '#e8effc'; g.fillText(t, 14 * s, H - h + (8 + i * 16) * s, W - 28 * s) }) }
    this.renderer.setPixelRatio(base); this.composer.setPixelRatio(base); this.renderer.setSize(this.width, this.height); this.composer.setSize(this.width, this.height); this.wake()
    return new Promise((ok, no) => c.toBlob(b => (b ? ok(b) : no(new Error('The browser could not encode the image'))), 'image/png'))
  }
  thumbnail(w = 480) { this.render(); const c = document.createElement('canvas'), h = Math.round(w * 0.6); c.width = w; c.height = h; const { l, r, t, b } = this.insets, cw = this.canvas.width, ch = this.canvas.height, k = cw / this.width, vw = Math.max(80, this.width - l - r) * k, vh = Math.max(80, this.height - t - b) * k, sw = Math.min(vw, vh / 0.6), sh = sw * 0.6; c.getContext('2d')!.drawImage(this.canvas, l * k + (vw - sw) / 2, Math.min(ch - sh, t * k + (vh - sh) / 2), sw, sh, 0, 0, w, h); return c.toDataURL('image/jpeg', 0.82) }
  /** The present picture as a canvas of its own, for the moment after this view is gone. */
  still(most = 1600) { this.render(); const c = document.createElement('canvas'), k = Math.min(1, most / this.canvas.width); c.width = Math.max(1, Math.round(this.canvas.width * k)); c.height = Math.max(1, Math.round(this.canvas.height * k)); c.getContext('2d')!.drawImage(this.canvas, 0, 0, c.width, c.height); return c }
  /** Called after each picture, while it can still be copied. */
  after?: () => void
  startRecording() {
    const type = ['video/webm;codecs=vp9', 'video/webm;codecs=vp8', 'video/webm', 'video/mp4'].find(t => window.MediaRecorder?.isTypeSupported(t)); if (!type) throw new Error('This browser cannot record video from the 3D view')
    const chunks: Blob[] = [], r = new MediaRecorder(this.canvas.captureStream(60), { mimeType: type, videoBitsPerSecond: 16e6 }); r.ondataavailable = e => e.data.size && chunks.push(e.data)
    const done = new Promise<Blob>(ok => { r.onstop = () => { this.recording = null; ok(new Blob(chunks, { type: type.split(';')[0] })) } }); r.start(500); this.recording = r
    return { stop: () => { r.stop(); return done } }
  }
  dispose() {
    this.dead = true; cancelAnimationFrame(this.raf); this.ro.disconnect(); this.recording?.stop(); this.controls.dispose(); disposeTree(this.scene); this.composer.dispose(); this.bloom.dispose(); (this.scene.background as THREE.Texture)?.dispose?.(); this.scene.environment?.dispose(); this.renderer.dispose(); this.renderer.forceContextLoss(); this.canvas.remove(); this.layer.remove()
  }
}
export function disposeTree(o: THREE.Object3D) {
  o.traverse(c => { const m = c as THREE.Mesh; m.geometry?.dispose(); for (const t of Array.isArray(m.material) ? m.material : m.material ? [m.material] : []) { for (const v of Object.values(t)) if (v instanceof THREE.Texture) v.dispose(); const u = (t as THREE.ShaderMaterial).uniforms; if (u) for (const v of Object.values(u)) if (v?.value instanceof THREE.Texture) v.value.dispose(); t.dispose() } if (c instanceof THREE.InstancedMesh) c.dispose() })
}
