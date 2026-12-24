import * as THREE from 'three'
import type { Label, UniverseEngine } from './engine'
import type { Params } from './experiment'
export interface ViewDef { r: number; /** Half the width of the scene, when it is wider than r. */ wide?: number; at?: [number, number, number]; dir?: [number, number, number] }
/** For laboratories that show several scenes: one group of objects and labels for each, and a framing of its own. */
export function views<T extends string>(e: UniverseEngine, p: Params, defs: Record<T, ViewDef>) {
  const G = {} as Record<T, THREE.Group>, L: { l: Label; v: T; when?: () => boolean }[] = []; let was = ''
  for (const k of Object.keys(defs) as T[]) { G[k] = new THREE.Group(); e.root.add(G[k]) }
  const sync = () => { for (const q of L) q.l.visible = q.v === p.view && (q.when?.() ?? true) }
  return {
    g: G, sync,
    /** `when` is asked for the first time in show(), when everything it may look at exists. */
    tag(v: T, text: string, at: THREE.Vector3 | THREE.Object3D, o: Parameters<UniverseEngine['label']>[2] = {}, when?: () => boolean) { const l = e.label(text, at, o); L.push({ l, v, when }); l.visible = v === p.view && !when; return l },
    /** Show the chosen scene. The camera moves only when the scene has changed. */
    show(first = false) { for (const k of Object.keys(defs) as T[]) G[k].visible = k === p.view; sync(); if (first || p.view !== was) { const d = defs[p.view as T]; e.fit(d.r, new THREE.Vector3(...(d.at ?? [0, 0, 0])), new THREE.Vector3(...(d.dir ?? [0.4, 0.4, 1])), first ? 0 : 0.8, d.wide); was = p.view } },
  }
}
export const paint = (color: THREE.ColorRepresentation, o: THREE.MeshPhysicalMaterialParameters = {}) => new THREE.MeshPhysicalMaterial({ color, roughness: 0.38, metalness: 0.05, clearcoat: 0.35, ...o })
export const glass = (color: THREE.ColorRepresentation, opacity = 0.28, o: THREE.MeshPhysicalMaterialParameters = {}) => paint(color, { transparent: true, opacity, depthWrite: false, side: THREE.DoubleSide, ...o })
export function put<T extends THREE.Object3D>(to: THREE.Object3D, o: T, x = 0, y = 0, z = 0) { o.position.set(x, y, z); to.add(o); return o }
export const solid = (g: THREE.BufferGeometry, m: THREE.Material) => new THREE.Mesh(g, m)
/** A surface y = f(x, z) over a round or square floor, rebuilt on demand. */
export class Sheet3D {
  mesh: THREE.Mesh; private f: (x: number, z: number) => number
  constructor(size: number, seg: number, f: (x: number, z: number) => number, mat: THREE.Material, round = false) { const g = round ? new THREE.RingGeometry(1e-4, size, Math.round(seg * 1.5), seg) : new THREE.PlaneGeometry(size * 2, size * 2, seg, seg); g.rotateX(-Math.PI / 2); this.mesh = new THREE.Mesh(g, mat); this.f = f; this.update() }
  update(f = this.f) { this.f = f; const a = this.mesh.geometry.attributes.position as THREE.BufferAttribute; for (let i = 0; i < a.count; i++) a.setY(i, f(a.getX(i), a.getZ(i))); a.needsUpdate = true; this.mesh.geometry.computeVertexNormals(); this.mesh.geometry.computeBoundingSphere() }
}
