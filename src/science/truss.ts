import { solve } from './linalg'
/** Three-dimensional pin-jointed truss by the direct stiffness method. SI units; small displacements, linear elasticity. */
export interface Truss { nodes: [number, number, number][]; members: { a: number; b: number; A: number; kind: string }[]; supports: { node: number; fix: [boolean, boolean, boolean] }[] }
export interface TrussResult { u: Float64Array; force: Float64Array; stress: Float64Array; length: Float64Array; util: Float64Array; reactions: Float64Array; mass: number; worst: number; buckled: boolean[] }
export function solveTruss(t: Truss, loads: Float64Array, mat: { E: number; rho: number; fy: number }, selfWeight = true, g = 9.81): TrussResult {
  const N = t.nodes.length * 3, K = new Float64Array(N * N), F = Float64Array.from(loads), M = t.members.length
  const L = new Float64Array(M); let mass = 0
  t.members.forEach((m, i) => {
    const p = t.nodes[m.a], q = t.nodes[m.b], d = [q[0] - p[0], q[1] - p[1], q[2] - p[2]], l = Math.hypot(...d); L[i] = l; const c = d.map(v => v / l), k = (mat.E * m.A) / l, w = mat.rho * m.A * l; mass += w
    for (let r = 0; r < 3; r++) for (let s = 0; s < 3; s++) { const v = k * c[r] * c[s], a = m.a * 3 + r, b = m.b * 3 + r, a2 = m.a * 3 + s, b2 = m.b * 3 + s; K[a * N + a2] += v; K[b * N + b2] += v; K[a * N + b2] -= v; K[b * N + a2] -= v }
    if (selfWeight) { F[m.a * 3 + 1] -= (w * g) / 2; F[m.b * 3 + 1] -= (w * g) / 2 }
  })
  const fixed = new Set<number>(); for (const s of t.supports) s.fix.forEach((f, d) => f && fixed.add(s.node * 3 + d))
  const free = [...Array(N).keys()].filter(i => !fixed.has(i)), n = free.length, Kr = new Float64Array(n * n), Fr = new Float64Array(n)
  free.forEach((i, r) => { Fr[r] = F[i]; free.forEach((j, s) => { Kr[r * n + s] = K[i * N + j] }) })
  const ur = solve(Kr, Fr, n), u = new Float64Array(N); free.forEach((i, r) => { u[i] = ur[r] })
  const force = new Float64Array(M), stress = new Float64Array(M), util = new Float64Array(M), buckled: boolean[] = []
  t.members.forEach((m, i) => {
    const p = t.nodes[m.a], q = t.nodes[m.b]; let e = 0; for (let d = 0; d < 3; d++) e += ((q[d] - p[d]) / L[i]) * (u[m.b * 3 + d] - u[m.a * 3 + d])
    force[i] = ((mat.E * m.A) / L[i]) * e; stress[i] = force[i] / m.A
    // Euler buckling of a pin-ended thin tube with radius of gyration estimated from area (t = r/10)
    const r = Math.sqrt(m.A / (0.2 * Math.PI)), I = (m.A * r * r) / 2, Pcr = (Math.PI ** 2 * mat.E * I) / L[i] ** 2
    const y = Math.abs(stress[i]) / mat.fy, b = force[i] < 0 ? -force[i] / Pcr : 0; util[i] = Math.max(y, b); buckled.push(b > y && b > 1)
  })
  const reactions = new Float64Array(N); for (const i of fixed) { let s = -F[i]; for (let j = 0; j < N; j++) s += K[i * N + j] * u[j]; reactions[i] = s }
  return { u, force, stress, length: L, util, reactions, mass, worst: util.indexOf(Math.max(...util)), buckled }
}
export type BridgeKind = 'warren' | 'pratt' | 'howe'
/** Through-truss bridge with two planes, floor beams and lateral bracing. */
export function bridge(kind: BridgeKind, panels: number, span: number, height: number, width: number, area: number): Truss {
  const nodes: Truss['nodes'] = [], members: Truss['members'] = [], w = span / panels, id: Record<string, number> = {}
  const add = (k: string, x: number, y: number, z: number) => { id[k] = nodes.length; nodes.push([x, y, z]) }
  for (const s of [0, 1]) { const z = (s - 0.5) * width; for (let i = 0; i <= panels; i++) add(`b${s}${i}`, i * w - span / 2, 0, z); if (kind === 'warren') for (let i = 0; i < panels; i++) add(`t${s}${i}`, (i + 0.5) * w - span / 2, height, z); else for (let i = 1; i < panels; i++) add(`t${s}${i}`, i * w - span / 2, height, z) }
  const m = (a: string, b: string, k: string, f = 1) => { if (a in id && b in id) members.push({ a: id[a], b: id[b], A: area * f, kind: k }) }
  for (const s of [0, 1]) {
    for (let i = 0; i < panels; i++) m(`b${s}${i}`, `b${s}${i + 1}`, 'bottom chord')
    if (kind === 'warren') { for (let i = 0; i < panels - 1; i++) m(`t${s}${i}`, `t${s}${i + 1}`, 'top chord', 1.3); for (let i = 0; i < panels; i++) { m(`b${s}${i}`, `t${s}${i}`, 'diagonal', 0.9); m(`t${s}${i}`, `b${s}${i + 1}`, 'diagonal', 0.9) } }
    else { for (let i = 1; i < panels - 1; i++) m(`t${s}${i}`, `t${s}${i + 1}`, 'top chord', 1.3); for (let i = 1; i < panels; i++) m(`b${s}${i}`, `t${s}${i}`, 'vertical', 0.7); m(`b${s}0`, `t${s}1`, 'end post', 1.3); m(`b${s}${panels}`, `t${s}${panels - 1}`, 'end post', 1.3)
      for (let i = 1; i < panels - 1; i++) { const left = i < panels / 2, down = kind === 'pratt' ? left : !left; if (down) m(`t${s}${i}`, `b${s}${i + 1}`, 'diagonal', 0.7); else m(`b${s}${i}`, `t${s}${i + 1}`, 'diagonal', 0.7) } }
  }
  for (let i = 0; i <= panels; i++) m(`b0${i}`, `b1${i}`, 'floor beam', 0.8)
  for (let i = 0; i < panels; i++) { m(`b0${i}`, `b1${i + 1}`, 'lateral bracing', 0.4); m(`b1${i}`, `b0${i + 1}`, 'lateral bracing', 0.4) }
  const T = Object.keys(id).filter(k => k.startsWith('t0')).map(k => +k.slice(2))
  for (const i of T) { m(`t0${i}`, `t1${i}`, 'top strut', 0.5); m(`t0${i}`, `t1${i + 1}`, 'lateral bracing', 0.4); m(`t1${i}`, `t0${i + 1}`, 'lateral bracing', 0.4)
    // Portal and sway frames keep the two planes from racking
    m(`b0${i}`, `t1${i}`, 'sway brace', 0.4); m(`b1${i}`, `t0${i}`, 'sway brace', 0.4) }
  const supports: Truss['supports'] = [{ node: id.b00, fix: [true, true, true] }, { node: id.b10, fix: [true, true, true] }, { node: id[`b0${panels}`], fix: [false, true, true] }, { node: id[`b1${panels}`], fix: [false, true, true] }]
  return { nodes, members, supports }
}
