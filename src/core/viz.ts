import * as THREE from 'three'
import { Line2 } from 'three/examples/jsm/lines/Line2.js'
import { LineGeometry } from 'three/examples/jsm/lines/LineGeometry.js'
import { LineMaterial } from 'three/examples/jsm/lines/LineMaterial.js'
import type { UniverseEngine } from './engine'

export { PALETTE, GLOW } from './colors'
const ramps: Record<string, string[]> = {
  viridis: ['#440154', '#482878', '#3e4989', '#31688e', '#26828e', '#1f9e89', '#35b779', '#6ece58', '#b5de2b', '#fde725'],
  inferno: ['#000004', '#1b0c41', '#4a0c6b', '#781c6d', '#a52c60', '#cf4446', '#ed6925', '#fb9b06', '#f7d13d', '#fcffa4'],
  ice: ['#040a1c', '#0a1f45', '#0e3d73', '#11649c', '#1b8dbf', '#39b4d8', '#74d3ea', '#b0eaf5', '#e4fbff'],
  calm: ['#a9f3ff', '#4fbdf0', '#2f7fd0', '#2c5bA0', '#2b437c', '#5b4a8c', '#a65484', '#ee7f6c', '#ffd3a3'],
  diverge: ['#7fe3ff', '#2aa7d8', '#1b6296', '#122f52', '#0c1426', '#4a2140', '#99385c', '#e06a6a', '#ffc09a'],
}
export type Ramp = keyof typeof ramps | string
const cache = new Map<string, Uint8Array>()
export function rampBytes(name: Ramp) { let b = cache.get(name); if (b) return b; const r = (ramps[name] ?? ramps.viridis).map(c => new THREE.Color().setStyle(c, THREE.LinearSRGBColorSpace)); b = new Uint8Array(1024); for (let i = 0; i < 256; i++) { const p = (i / 255) * (r.length - 1), k = Math.min(r.length - 2, Math.floor(p)), c = r[k].clone().lerp(r[k + 1], p - k); b.set([c.r * 255, c.g * 255, c.b * 255, 255], i * 4) } cache.set(name, b); return b }
/** Colour (display-referred RGB 0–1) at t in [0, 1]. */
export function ramp(name: Ramp, t: number): [number, number, number] { const b = rampBytes(name), i = Math.max(0, Math.min(255, Math.round(t * 255))) * 4; return [b[i] / 255, b[i + 1] / 255, b[i + 2] / 255] }
export const rampColor = (name: Ramp, t: number, c = new THREE.Color()) => c.setRGB(...ramp(name, t), THREE.SRGBColorSpace)
export const rampTexture = (name: Ramp) => { const t = new THREE.DataTexture(rampBytes(name).slice(), 256, 1); t.colorSpace = THREE.SRGBColorSpace; t.minFilter = t.magFilter = THREE.LinearFilter; t.needsUpdate = true; return t }
export const rampCSS = (name: Ramp) => `linear-gradient(90deg,${(ramps[name] ?? ramps.viridis).join(',')})`

let glow: THREE.Texture | null = null
export function glowTexture() { if (glow) return glow; const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d')!, r = g.createRadialGradient(64, 64, 0, 64, 64, 64); r.addColorStop(0, 'rgba(255,255,255,1)'); r.addColorStop(0.18, 'rgba(255,255,255,.75)'); r.addColorStop(0.45, 'rgba(255,255,255,.18)'); r.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = r; g.fillRect(0, 0, 128, 128); glow = new THREE.CanvasTexture(c); glow.dispose = () => {}; return glow }
export function glowSprite(color: THREE.ColorRepresentation, size: number, opacity = 1) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTexture(), color, transparent: true, opacity, blending: THREE.AdditiveBlending, depthWrite: false })); s.scale.setScalar(size); return s }

/** Screen-space line of constant width. */
export function line(points: ArrayLike<number>, color: THREE.ColorRepresentation, width = 1.6, o: { opacity?: number; dashed?: boolean; colors?: ArrayLike<number>; additive?: boolean } = {}) {
  const g = new LineGeometry(); g.setPositions(points as number[]); if (o.colors) g.setColors(o.colors as number[])
  const m = new LineMaterial({ color: o.colors ? 0xffffff : color, linewidth: width, transparent: true, opacity: o.opacity ?? 1, vertexColors: !!o.colors, dashed: !!o.dashed, dashSize: 0.1, gapSize: 0.08, depthWrite: false, blending: o.additive ? THREE.AdditiveBlending : THREE.NormalBlending })
  const l = new Line2(g, m); if (o.dashed) l.computeLineDistances(); return l
}
/** Show a line whose number of points changes from frame to frame, always in a buffer of the same size. */
export function feedLine(l: Line2, points: number[], most: number) { const n = Math.min(most, points.length / 3), a = new Float32Array(most * 3); for (let i = 0; i < most; i++) for (let k = 0; k < 3; k++) a[i * 3 + k] = points[Math.min(i, n - 1) * 3 + k]; l.geometry.setPositions(a); l.geometry.instanceCount = Math.max(0, n - 1) }
export function setLine(l: Line2, points: ArrayLike<number>, colors?: ArrayLike<number>) { l.geometry.dispose(); const g = new LineGeometry(); g.setPositions(points as number[]); if (colors) g.setColors(colors as number[]); l.geometry = g; if ((l.material as LineMaterial).dashed) l.computeLineDistances() }
export const ring = (r: number, color: THREE.ColorRepresentation, width = 1, opacity = 0.5, seg = 128) => { const p: number[] = []; for (let i = 0; i <= seg; i++) { const a = (i / seg) * 2 * Math.PI; p.push(r * Math.cos(a), 0, r * Math.sin(a)) } return line(p, color, width, { opacity }) }

/** Trail with a fading tail, drawn as one GPU line strip per body. */
export class Trails {
  obj: THREE.LineSegments; private pos: Float32Array; private col: Float32Array; private hist: Float32Array[]; private n: number; private len: number; private count = 0; private colors: THREE.Color[]
  constructor(n: number, len: number, colors: THREE.ColorRepresentation[]) { this.n = n; this.len = len; this.colors = colors.map(c => new THREE.Color(c)); this.hist = Array.from({ length: n }, () => new Float32Array(len * 3)); const s = n * (len - 1) * 2; this.pos = new Float32Array(s * 3); this.col = new Float32Array(s * 3); const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(this.pos, 3).setUsage(THREE.DynamicDrawUsage)); g.setAttribute('color', new THREE.BufferAttribute(this.col, 3).setUsage(THREE.DynamicDrawUsage)); this.obj = new THREE.LineSegments(g, new THREE.LineBasicMaterial({ vertexColors: true, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false })); this.obj.frustumCulled = false; g.setDrawRange(0, 0) }
  push(p: (i: number) => ArrayLike<number>) { const { len, n } = this; if (this.count < len) this.count++; for (let i = 0; i < n; i++) { const h = this.hist[i]; h.copyWithin(3, 0, (len - 1) * 3); const q = p(i); h[0] = q[0]; h[1] = q[1]; h[2] = q[2] } this.write() }
  private write() { const { pos, col, len, n, count } = this; let k = 0; for (let i = 0; i < n; i++) { const h = this.hist[i], c = this.colors[i % this.colors.length]; for (let j = 0; j < count - 1; j++) for (let e = 0; e < 2; e++) { const s = (j + e) * 3, f = (1 - (j + e) / len) ** 1.6; pos[k] = h[s]; pos[k + 1] = h[s + 1]; pos[k + 2] = h[s + 2]; col[k] = c.r * f; col[k + 1] = c.g * f; col[k + 2] = c.b * f; k += 3 } } const g = this.obj.geometry; g.setDrawRange(0, k / 3); g.attributes.position.needsUpdate = true; g.attributes.color.needsUpdate = true }
  clear() { this.count = 0; this.obj.geometry.setDrawRange(0, 0) }
}

/** Round luminous points with per-point colour and size. Size is in world units when attenuate is set. */
export function points(pos: Float32Array, col: Float32Array, size: number | Float32Array, o: { attenuate?: boolean; additive?: boolean; opacity?: number; soft?: number; scaled?: boolean } = {}) {
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.BufferAttribute(col, 3)); g.setAttribute('aSize', new THREE.BufferAttribute(typeof size === 'number' ? new Float32Array(pos.length / 3).fill(size) : size, 1))
  const m = new THREE.ShaderMaterial({ uniforms: { uScale: { value: 1 }, uOpacity: { value: o.opacity ?? 1 }, uSoft: { value: o.soft ?? 0.5 } }, vertexColors: true, transparent: true, depthWrite: false, blending: o.additive === false ? THREE.NormalBlending : THREE.AdditiveBlending,
    vertexShader: `attribute float aSize; varying vec3 vC; uniform float uScale; void main(){ vC=color; vec4 m=modelViewMatrix*vec4(position,1.); gl_Position=projectionMatrix*m; gl_PointSize=${o.attenuate ? 'clamp(aSize*uScale/-m.z,1.,220.)' : 'aSize*uScale'}; }`,
    fragmentShader: `varying vec3 vC; uniform float uOpacity,uSoft; void main(){ float d=length(gl_PointCoord-.5)*2.; if(d>1.) discard; float a=pow(1.-d,uSoft*4.); gl_FragColor=vec4(vC,a*uOpacity);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}` })
  const p = new THREE.Points(g, m); p.onBeforeRender = (r, _s, c) => { const h = r.getDrawingBufferSize(new THREE.Vector2()).y; m.uniforms.uScale.value = o.attenuate ? (h / (2 * Math.tan(((c as THREE.PerspectiveCamera).fov * Math.PI) / 360))) * (o.scaled ? p.matrixWorld.getMaxScaleOnAxis() : 1) : r.getPixelRatio() }
  return p
}
/** Instanced lit spheres. */
export function spheres(n: number, detail: number, mat: Partial<THREE.MeshPhysicalMaterialParameters> = {}) { const m = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1, detail), new THREE.MeshPhysicalMaterial({ roughness: 0.32, metalness: 0, clearcoat: 0.5, clearcoatRoughness: 0.3, ...mat }), n); m.instanceMatrix.setUsage(THREE.DynamicDrawUsage); m.frustumCulled = false; return m }
const M4 = new THREE.Matrix4(), Q = new THREE.Quaternion(), S = new THREE.Vector3(), P = new THREE.Vector3(), UP = new THREE.Vector3(0, 1, 0), D = new THREE.Vector3()
export const setSphere = (m: THREE.InstancedMesh, i: number, x: number, y: number, z: number, r: number) => { M4.makeScale(r, r, r); M4.setPosition(x, y, z); m.setMatrixAt(i, M4) }
/** Cylinder from a to b on an InstancedMesh with a unit-height, unit-radius geometry. */
export function setRod(m: THREE.InstancedMesh, i: number, a: ArrayLike<number>, b: ArrayLike<number>, r: number) { D.set(b[0] - a[0], b[1] - a[1], b[2] - a[2]); const l = D.length() || 1e-9; Q.setFromUnitVectors(UP, D.divideScalar(l)); P.set((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2); S.set(r, l, r); m.setMatrixAt(i, M4.compose(P, Q, S)) }
export const rods = (n: number, mat: Partial<THREE.MeshPhysicalMaterialParameters> = {}, seg = 14) => { const m = new THREE.InstancedMesh(new THREE.CylinderGeometry(1, 1, 1, seg, 1), new THREE.MeshPhysicalMaterial({ roughness: 0.35, ...mat }), n); m.instanceMatrix.setUsage(THREE.DynamicDrawUsage); m.frustumCulled = false; return m }
export function arrow(from: THREE.Vector3, vec: THREE.Vector3, color: THREE.ColorRepresentation, r = 0.02) { const g = new THREE.Group(), l = vec.length() || 1e-6, h = Math.min(l * 0.35, r * 7), mat = new THREE.MeshStandardMaterial({ color, emissive: color, emissiveIntensity: 0.35, roughness: 0.5 }); const s = new THREE.Mesh(new THREE.CylinderGeometry(r, r, 1, 12), mat), c = new THREE.Mesh(new THREE.ConeGeometry(r * 2.6, 1, 16), mat); g.add(s, c); const set = (f: THREE.Vector3, v: THREE.Vector3) => { const L = v.length(); g.visible = L > 1e-6; if (!g.visible) return; const H = Math.min(L * 0.4, r * 8); s.scale.y = Math.max(1e-6, L - H); s.position.y = (L - H) / 2; c.scale.y = H; c.position.y = L - H / 2; g.position.copy(f); g.quaternion.setFromUnitVectors(UP, D.copy(v).normalize()) }; void h; set(from, vec); return Object.assign(g, { set }) }

/** Scalar field on a plane: values are uploaded as a float texture and coloured on the GPU. */
export class Field {
  mesh: THREE.Mesh; data: Float32Array; tex: THREE.DataTexture; mat: THREE.ShaderMaterial
  constructor(nx: number, ny: number, w: number, h: number, o: { ramp?: Ramp; min?: number; max?: number; height?: number; seg?: number; mask?: boolean; interleaved?: number; /** Where on the colour ramp the lowest value sits, so that it does not sink into the dark background. */ low?: number } = {}) {
    const c = o.interleaved ?? 1; this.data = new Float32Array(nx * ny * c); this.tex = new THREE.DataTexture(this.data, nx, ny, c === 1 ? THREE.RedFormat : c === 2 ? THREE.RGFormat : THREE.RGBAFormat, THREE.FloatType); this.tex.minFilter = this.tex.magFilter = THREE.LinearFilter; this.tex.needsUpdate = true
    const s = o.seg ?? 1, asp = ny / nx, g = new THREE.PlaneGeometry(w, h, o.height ? Math.min(nx, 256) * s : 1, o.height ? Math.max(1, Math.round(Math.min(nx, 256) * s * asp)) : 1); g.rotateX(-Math.PI / 2)
    this.mat = new THREE.ShaderMaterial({ side: THREE.DoubleSide, uniforms: { uT: { value: this.tex }, uR: { value: rampTexture(o.ramp ?? 'viridis') }, uMin: { value: o.min ?? 0 }, uMax: { value: o.max ?? 1 }, uH: { value: o.height ?? 0 }, uPx: { value: new THREE.Vector2(1 / nx, 1 / ny) }, uSize: { value: new THREE.Vector2(w, h) } },
      vertexShader: `uniform sampler2D uT; uniform float uMin,uMax,uH; varying vec2 vUv; varying vec3 vP; void main(){ vUv=vec2(uv.x,1.-uv.y); float v=(texture2D(uT,vUv).r-uMin)/(uMax-uMin); vec3 p=position; p.y+=clamp(v,-1.,2.)*uH; vP=(modelMatrix*vec4(p,1.)).xyz; gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.); }`,
      fragmentShader: `uniform sampler2D uT,uR; uniform float uMin,uMax,uH; uniform vec2 uPx,uSize; varying vec2 vUv; varying vec3 vP; void main(){ vec4 s=texture2D(uT,vUv); ${o.mask ? 'if(s.g>.5){ gl_FragColor=vec4(.05,.07,.12,1.); return; }' : ''} float v=clamp((s.r-uMin)/(uMax-uMin),0.,1.); vec3 c=texture2D(uR,vec2((${(o.low ?? 0).toFixed(3)}+${(1 - (o.low ?? 0)).toFixed(3)}*v)*.996+.002,.5)).rgb; if(uH!=0.){ float dx=texture2D(uT,vUv+vec2(uPx.x,0.)).r-texture2D(uT,vUv-vec2(uPx.x,0.)).r, dy=texture2D(uT,vUv+vec2(0.,uPx.y)).r-texture2D(uT,vUv-vec2(0.,uPx.y)).r; float k=uH/(uMax-uMin); vec3 n=normalize(vec3(-dx*k/(2.*uPx.x*uSize.x),1.,-dy*k/(2.*uPx.y*uSize.y))); vec3 L=normalize(vec3(.45,.8,.35)), V=normalize(cameraPosition-vP); if(dot(n,V)<0.) n=-n; float d=max(dot(n,L),0.), sp=pow(max(dot(n,normalize(L+V)),0.),40.); c=c*(.42+.75*d)+sp*.22; } gl_FragColor=vec4(c,1.);\n#include <colorspace_fragment>\n}` })
    this.mesh = new THREE.Mesh(g, this.mat)
  }
  upload(min?: number, max?: number) { this.tex.needsUpdate = true; if (min !== undefined) this.mat.uniforms.uMin.value = min; if (max !== undefined) this.mat.uniforms.uMax.value = max }
  setRamp(r: Ramp) { this.mat.uniforms.uR.value.dispose(); this.mat.uniforms.uR.value = rampTexture(r) }
}
export function floorGrid(size: number, step: number, color = 0x6f8fd0, opacity = 0.16) { const p: number[] = []; for (let i = -size; i <= size + 1e-9; i += step) p.push(-size, 0, i, size, 0, i, i, 0, -size, i, 0, size); const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); return new THREE.LineSegments(g, new THREE.LineBasicMaterial({ color, transparent: true, opacity, depthWrite: false })) }
/** Boxed axes with tick labels, for data and surface scenes. */
export function axes(e: UniverseEngine, o: { size: [number, number, number]; x: [number, number, string]; y: [number, number, string]; z: [number, number, string]; ticks?: number; fmt?: (v: number, axis: string) => string }) {
  const [w, h, d] = o.size.map(v => v / 2), g = new THREE.Group(), p: number[] = [], L: { remove(): void }[] = [], n = o.ticks ?? 4, f = o.fmt ?? ((v: number) => String(+v.toPrecision(3)))
  for (let i = 0; i <= n; i++) { const t = -1 + (2 * i) / n; p.push(-w, -h, t * d, w, -h, t * d, t * w, -h, -d, t * w, -h, d, -w, t * h, -d, w, t * h, -d, -w, t * h, -d, -w, t * h, d, t * w, -h, -d, t * w, h, -d, -w, -h, t * d, -w, h, t * d) }
  const b = new THREE.BufferGeometry(); b.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.add(new THREE.LineSegments(b, new THREE.LineBasicMaterial({ color: 0x7f9ad6, transparent: true, opacity: 0.13, depthWrite: false })))
  const mix = (r: [number, number, string], i: number) => r[0] + ((r[1] - r[0]) * i) / n
  for (let i = 0; i <= n; i++) { const t = -1 + (2 * i) / n; L.push(e.label(f(mix(o.x, i), 'x'), new THREE.Vector3(t * w, -h, d * 1.06), { cls: 'tick' }), e.label(f(mix(o.z, i), 'z'), new THREE.Vector3(w * 1.06, -h, t * d), { cls: 'tick' })); if (i) L.push(e.label(f(mix(o.y, i), 'y'), new THREE.Vector3(-w * 1.04, t * h, d), { cls: 'tick' })) }
  L.push(e.label(o.x[2], new THREE.Vector3(0, -h, d * 1.22), { cls: 'axis', priority: 5 }), e.label(o.z[2], new THREE.Vector3(w * 1.22, -h, 0), { cls: 'axis', priority: 5 }), e.label(o.y[2], new THREE.Vector3(-w * 1.04, h * 1.12, d), { cls: 'axis', priority: 5 }))
  return { group: g, dispose: () => L.forEach(l => l.remove()) }
}
const texCache = new Map<string, Promise<THREE.Texture>>()
export function texture(name: string, srgb = true): Promise<THREE.Texture> { const k = name + srgb; let p = texCache.get(k); if (!p) { p = new THREE.TextureLoader().loadAsync(`./textures/${name}.webp`).then(t => { t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace; t.anisotropy = 8; const d = t.dispose.bind(t); t.dispose = () => { texCache.delete(k); d() }; return t }); p.catch(() => texCache.delete(k)); texCache.set(k, p) } return p }

/** Physically based material with a coloured grazing-angle glow, used for biological and planetary surfaces. */
export function rimMaterial(p: THREE.MeshPhysicalMaterialParameters & { rim?: THREE.ColorRepresentation; rimPower?: number; rimStrength?: number }) {
  const { rim = 0x8fd8ff, rimPower = 2.5, rimStrength = 0.6, ...rest } = p, m = new THREE.MeshPhysicalMaterial({ roughness: 0.5, ...rest }), u = { uRim: { value: new THREE.Color(rim).multiplyScalar(rimStrength) }, uRimP: { value: rimPower } }; m.userData.rim = u
  m.onBeforeCompile = s => { Object.assign(s.uniforms, u); s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform vec3 uRim; uniform float uRimP;').replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance += uRim * pow(1. - abs(dot(normalize(vViewPosition), normal)), uRimP);') }; m.customProgramCacheKey = () => 'rim'; return m
}
/** Real naked-eye and catalogue stars from HYG as a background at a fixed radius. Coordinates: equatorial J2000 with an optional rotation. */
export async function starSphere(radius: number, limit = 6.5, rot?: THREE.Matrix4) {
  const [{ bvToT, blackbody }, buf] = await Promise.all([import('@/science/astro'), starData()]), n = buf.length / 6, P: number[] = [], C: number[] = [], S: number[] = [], v = new THREE.Vector3()
  for (let i = 0; i < n; i++) { const m = buf[i * 6 + 3]; if (m > limit || m < -20) continue; v.set(buf[i * 6], buf[i * 6 + 1], buf[i * 6 + 2]).normalize().multiplyScalar(radius); if (rot) v.applyMatrix4(rot); P.push(v.x, v.z, -v.y); const c = blackbody(bvToT(Math.max(-0.35, Math.min(2, buf[i * 6 + 5] || 0.6)))), b = Math.min(1, 0.22 + 0.78 * 10 ** (-0.16 * m)); C.push(c[0] * b, c[1] * b, c[2] * b); S.push(Math.max(1.1, 4.6 - 0.62 * m)) }
  const o = points(Float32Array.from(P), Float32Array.from(C), Float32Array.from(S), { soft: 0.35 }); o.frustumCulled = false; o.renderOrder = -10; return o
}
/** The panorama of the Milky Way on a sphere, in the frame of the star catalogue. It has the Large Magellanic Cloud above the plane, so its top is the south galactic pole. */
export async function milkyWay(radius: number, opacity: number) {
  const map = await texture('milkyway'), o = new THREE.Mesh(new THREE.SphereGeometry(radius, 48, 32), new THREE.MeshBasicMaterial({ map, side: THREE.BackSide, transparent: true, opacity, depthWrite: false })); o.renderOrder = -20
  const gp = new THREE.Vector3(-0.8676, 0.4560, 0.1981), gc = new THREE.Vector3(-0.0549, -0.4838, 0.8734), y = gp.normalize().negate(), x = gc.addScaledVector(y, -gc.dot(y)).normalize(), z = new THREE.Vector3().crossVectors(x, y); o.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(x, y, z)); return o
}
let stars: Promise<Float32Array> | null = null
export const starData = () => (stars ??= fetch('./data/stars.bin').then(r => { if (!r.ok) throw new Error('The star catalogue could not be loaded'); return r.arrayBuffer() }).then(b => new Float32Array(b)))
export async function loadGLB(url: string) { const [{ GLTFLoader }, { MeshoptDecoder }] = await Promise.all([import('three/examples/jsm/loaders/GLTFLoader.js'), import('three/examples/jsm/libs/meshopt_decoder.module.js')]); const l = new GLTFLoader(); l.setMeshoptDecoder(MeshoptDecoder); const g = await l.loadAsync(url); g.scene.traverse(o => { const m = o as THREE.Mesh; if (m.isMesh && inwardNormals(m.geometry)) { m.geometry.deleteAttribute('normal'); m.geometry.computeVertexNormals() } }); return g }
/** Some published models store normals that point into the surface. Compare them with the winding of a sample of triangles. */
function inwardNormals(g: THREE.BufferGeometry) { const p = g.attributes.position, n = g.attributes.normal, ix = g.index; if (!n) return false; const T = Math.floor((ix ? ix.count : p.count) / 3), step = Math.max(1, Math.floor(T / 200)), v = [0, 1, 2].map(() => new THREE.Vector3()), q = new THREE.Vector3(); let s = 0; for (let t = 0; t < T; t += step) { const i = [0, 1, 2].map(k => (ix ? ix.getX(t * 3 + k) : t * 3 + k)); v.forEach((x, k) => x.fromBufferAttribute(p, i[k])); q.fromBufferAttribute(n, i[0]); s += Math.sign(v[1].sub(v[0]).cross(v[2].sub(v[0])).dot(q)) } return s < 0 }
/** One-pixel lines from a flat xyz list (segments or a strip). */
export function wires(p: number[] | Float32Array, color: THREE.ColorRepresentation, o: { opacity?: number; strip?: boolean; colors?: number[] | Float32Array; additive?: boolean } = {}): THREE.LineSegments { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(p instanceof Float32Array ? p : Float32Array.from(p), 3)); if (o.colors) g.setAttribute('color', new THREE.BufferAttribute(o.colors instanceof Float32Array ? o.colors : Float32Array.from(o.colors), 3)); const m = new THREE.LineBasicMaterial({ color: o.colors ? 0xffffff : color, vertexColors: !!o.colors, transparent: true, opacity: o.opacity ?? 1, depthWrite: false, blending: o.additive ? THREE.AdditiveBlending : THREE.NormalBlending }); return (o.strip ? new THREE.Line(g, m) : new THREE.LineSegments(g, m)) as unknown as THREE.LineSegments }
/** Tube swept along points with constant or varying radius. */
export function tube(pts: THREE.Vector3[], r: number, mat: THREE.Material, seg = pts.length * 6, sides = 10, closed = false) { return new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts, closed, 'centripetal'), seg, r, sides, closed), mat) }
