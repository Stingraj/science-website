import * as THREE from 'three'
import { deflateSync, inflateSync, strFromU8, strToU8 } from 'fflate'
import type { Params } from './experiment'
export function save(name: string, data: Blob | string, type = 'text/plain') { const b = typeof data === 'string' ? new Blob([data], { type: `${type};charset=utf-8` }) : data, u = URL.createObjectURL(b), a = document.createElement('a'); a.href = u; a.download = name; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 4000) }
export const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 60) || 'science'
const cell = (v: unknown) => { const s = v == null || (typeof v === 'number' && Number.isNaN(v)) ? '' : String(v); return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s }
export const toCSV = (head: string[], rows: unknown[][]) => [head, ...rows].map(r => r.map(cell).join(',')).join('\n') + '\n'
/** Series with different sampling are written as separate x, y column pairs. */
export function seriesCSV(s: { name: string; x: string; y: string; xs: ArrayLike<number>; ys: ArrayLike<number> }[]) { const same = s.every(q => q.xs.length === s[0].xs.length && q.xs[0] === s[0].xs[0] && q.xs[q.xs.length - 1] === s[0].xs[s[0].xs.length - 1]), n = Math.max(...s.map(q => q.xs.length)); return same ? toCSV([s[0].x, ...s.map(q => `${q.name}: ${q.y}`)], Array.from({ length: n }, (_, i) => [s[0].xs[i], ...s.map(q => q.ys[i])])) : toCSV(s.flatMap(q => [`${q.name}: ${q.x}`, `${q.name}: ${q.y}`]), Array.from({ length: n }, (_, i) => s.flatMap(q => [q.xs[i], q.ys[i]]))) }
const b64 = (u: Uint8Array) => btoa(String.fromCharCode(...u)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '')
export const encodeState = (o: unknown) => b64(deflateSync(strToU8(JSON.stringify(o)), { level: 9 }))
export function decodeState(s: string): any { if (s.length > 12000) throw new Error('This link is too long to be a SCIENCE share link'); const u = Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0)); const out = inflateSync(u, { out: new Uint8Array(200000) }); return JSON.parse(strFromU8(out)) }
export const shareURL = (lab: string, params: Params, seed: number, camera?: number[]) => `${location.href.split('#')[0]}#/lab/${lab}?s=${encodeState({ p: params, n: seed, c: camera?.map(v => +v.toPrecision(5)) })}`

/** Turn a live scene into plain meshes other tools can read: instances become geometry and shader materials become standard ones. */
export function bake(root: THREE.Object3D) {
  const out = new THREE.Group(); out.name = 'SCIENCE'; root.updateMatrixWorld(true); let verts = 0; const M = new THREE.Matrix4(), C = new THREE.Color(), v = new THREE.Vector3()
  const std = (m: any, vc: boolean) => { const s = new THREE.MeshStandardMaterial({ color: vc ? 0xffffff : (m?.color ?? 0xb8c4dc), roughness: m?.roughness ?? 0.6, metalness: m?.metalness ?? 0, vertexColors: vc, transparent: !!m?.transparent && (m.opacity ?? 1) < 1, opacity: m?.opacity ?? 1, side: m?.side ?? THREE.FrontSide }); if (m?.map && m.map.image) s.map = m.map; return s }
  root.traverseVisible(o => {
    const m = o as THREE.Mesh; if (!m.isMesh || (o as any).isLine2 || (o as any).isLineSegments2 || o.userData.noExport || !m.geometry?.attributes.position) return
    if (m instanceof THREE.InstancedMesh) {
      const g = m.geometry.index ? m.geometry.toNonIndexed() : m.geometry, p = g.attributes.position, nr = g.attributes.normal, n = m.count, N = p.count; if (verts + n * N > 6e6) throw new Error('This scene has too many instances to export as geometry. Lower the particle count and try again.'); verts += n * N
      const P = new Float32Array(n * N * 3), R = new Float32Array(n * N * 3), K = new Float32Array(n * N * 3), Nm = new THREE.Matrix3()
      for (let i = 0; i < n; i++) { m.getMatrixAt(i, M); M.premultiply(m.matrixWorld); Nm.getNormalMatrix(M); if (m.instanceColor) m.getColorAt(i, C); else C.copy((m.material as THREE.MeshStandardMaterial).color); for (let j = 0; j < N; j++) { const k = (i * N + j) * 3; v.fromBufferAttribute(p, j).applyMatrix4(M).toArray(P, k); if (nr) v.fromBufferAttribute(nr, j).applyMatrix3(Nm).normalize().toArray(R, k); K[k] = C.r; K[k + 1] = C.g; K[k + 2] = C.b } }
      const q = new THREE.BufferGeometry(); q.setAttribute('position', new THREE.BufferAttribute(P, 3)); q.setAttribute('normal', new THREE.BufferAttribute(R, 3)); q.setAttribute('color', new THREE.BufferAttribute(K, 3)); const e = new THREE.Mesh(q, std(m.material, true)); e.name = m.name || 'instances'; out.add(e)
    } else { const c = m.geometry.clone().applyMatrix4(m.matrixWorld); for (const k of Object.keys(c.attributes)) if (!['position', 'normal', 'uv', 'color'].includes(k)) c.deleteAttribute(k); const e = new THREE.Mesh(c, std(Array.isArray(m.material) ? m.material[0] : m.material, !!c.attributes.color)); e.name = m.name || 'mesh'; out.add(e) }
  })
  if (!out.children.length) throw new Error('This view draws lines, points or shaders, so there is no solid geometry to export'); return out
}
export async function toGLB(root: THREE.Object3D) { const { GLTFExporter } = await import('three/examples/jsm/exporters/GLTFExporter.js'); const r = await new GLTFExporter().parseAsync(bake(root), { binary: true, maxTextureSize: 2048 }); return new Blob([r as ArrayBuffer], { type: 'model/gltf-binary' }) }
export async function toSTL(root: THREE.Object3D) { const { STLExporter } = await import('three/examples/jsm/exporters/STLExporter.js'); return new Blob([new STLExporter().parse(bake(root), { binary: true }) as unknown as BlobPart], { type: 'model/stl' }) }
