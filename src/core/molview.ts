import * as THREE from 'three'
import { COV, type Structure } from '@/science/pdb'
import { GLOW, rampColor, rimMaterial, rods, setRod, setSphere, spheres } from './viz'
/** CPK-derived element colours tuned for a dark background. */
export const CPK: Record<string, string> = { H: '#e9eef8', C: '#76869f', N: '#4a7bff', O: '#ff4d4d', F: '#7fe07a', P: '#ff9a3c', S: '#ffd84a', Cl: '#4fe07a', Br: '#b0532f', I: '#8a4bd0', Fe: '#e07a3a', Mg: '#3fae4a', Ca: '#6fd35a', Zn: '#8f93c0', Na: '#a96bf0', K: '#8d50d8', Mn: '#9c7ac7', Cu: '#d08a4a', B: '#ffb5b5', Si: '#e6c49a', Se: '#ffa100' }
export const VDW: Record<string, number> = { H: 1.1, C: 1.7, N: 1.55, O: 1.52, F: 1.47, P: 1.8, S: 1.8, Cl: 1.75, Br: 1.85, I: 1.98, Fe: 2.0, Mg: 1.73, Ca: 2.31, Zn: 1.39, Na: 2.27, K: 2.75 }
export type Style = 'ball' | 'space' | 'stick' | 'ribbon' | 'surface'
export type ColorBy = 'element' | 'chain' | 'structure' | 'sequence' | 'bfactor'
export interface MolView { group: THREE.Group; radius: number; centre: THREE.Vector3; atomMesh: THREE.InstancedMesh | null; map: number[]; drawn: number }
const SS = { H: '#ff7fb0', E: '#ffc65c', C: '#7fb4d8' }, C1 = new THREE.Color()

export function colorOf(s: Structure, i: number, by: ColorBy, out = C1) {
  const a = s.atoms[i]
  if (a.het && a.res !== 'HOH' && by !== 'bfactor') return out.set(CPK[a.el] ?? '#ff8ad8')
  if (by === 'chain') return out.set(GLOW[Math.max(0, s.chains.indexOf(a.chain ?? '')) % GLOW.length])
  if (by === 'bfactor') { const [lo, hi] = brange(s); return rampColor('inferno', 0.15 + 0.85 * Math.min(1, Math.max(0, ((a.b ?? 0) - lo) / (hi - lo || 1))), out) }
  if ((by === 'structure' || by === 'sequence') && s.residues.length) { const r = resOf(s)[i]; if (r >= 0) { const R = s.residues[r]; if (by === 'structure') return out.set(R.nucleic ? '#9f8bff' : a.het ? (CPK[a.el] ?? '#ff8ad8') : SS[R.ss]); const L = chainSpan(s, R.chain); return rampColor('viridis', 0.12 + 0.88 * ((r - L[0]) / Math.max(1, L[1] - L[0])), out) } }
  return out.set(CPK[a.el] ?? '#ff8ad8')
}
const memo = new WeakMap<Structure, { res: Int32Array; b: [number, number]; spans: Map<string, [number, number]> }>()
function m(s: Structure) { let q = memo.get(s); if (!q) { const res = new Int32Array(s.atoms.length).fill(-1), spans = new Map<string, [number, number]>(); s.residues.forEach((r, i) => { res.fill(i, r.start, r.end); if (r.ca >= 0 || r.p >= 0) { const v = spans.get(r.chain); if (v) v[1] = i; else spans.set(r.chain, [i, i]) } }); const B = s.atoms.map(a => a.b ?? 0).sort((a, b) => a - b); q = { res, spans, b: [B[Math.floor(B.length * 0.02)], B[Math.floor(B.length * 0.98)]] }; memo.set(s, q) } return q }
const resOf = (s: Structure) => m(s).res, brange = (s: Structure) => m(s).b, chainSpan = (s: Structure, c: string) => m(s).spans.get(c) ?? [0, 1]

export async function buildMolecule(s: Structure, o: { style: Style; color: ColorBy; hydrogens: boolean; water: boolean; hetero?: boolean; detail: number }): Promise<MolView> {
  const g = new THREE.Group(), b = new THREE.Box3(), V = new THREE.Vector3(); s.atoms.forEach(a => { if (a.res !== 'HOH') b.expandByPoint(V.set(a.x, a.y, a.z)) }); const centre = b.getCenter(new THREE.Vector3()); let radius = 0; s.atoms.forEach(a => { if (a.res !== 'HOH') radius = Math.max(radius, V.set(a.x, a.y, a.z).distanceTo(centre)) }); radius += 1.6
  const big = s.atoms.length > 3000, ribbon = o.style === 'ribbon' && s.residues.some(r => r.ca >= 0 || r.p >= 0), poly = (i: number) => { const a = s.atoms[i], r = resOf(s)[i]; return r >= 0 && !a.het && (s.residues[r].ca >= 0 || s.residues[r].nucleic) }
  const keep = s.atoms.map((a, i) => (o.hydrogens || a.el !== 'H') && (o.water || a.res !== 'HOH') && !(ribbon && poly(i)) && !(o.style === 'surface')), map: number[] = []; keep.forEach((k, i) => k && map.push(i)); const idx = new Int32Array(s.atoms.length).fill(-1); map.forEach((i, k) => { idx[i] = k })
  let atomMesh: THREE.InstancedMesh | null = null
  if (map.length) {
    atomMesh = spheres(map.length, big ? (map.length > 9000 ? 1 : 2) : o.detail > 0.8 ? 5 : 3); atomMesh.name = 'atoms'; atomMesh.userData.pick = 'atom'
    map.forEach((i, k) => { const a = s.atoms[i], r = o.style === 'space' ? (VDW[a.el] ?? 1.7) : o.style === 'stick' ? 0.17 : 0.18 + 0.17 * (VDW[a.el] ?? 1.7); setSphere(atomMesh!, k, a.x - centre.x, a.y - centre.y, a.z - centre.z, a.res === 'HOH' ? 0.3 : r); atomMesh!.setColorAt(k, colorOf(s, i, o.color)) }); g.add(atomMesh)
    if (o.style !== 'space') {
      const B = s.bonds.filter(q => keep[q[0]] && keep[q[1]]), n = B.reduce((t, q) => t + 2 * (q[2] === 2 || q[2] === 3 ? q[2] : 1), 0)
      if (n) { const R = rods(n, { roughness: 0.4 }, big ? 7 : 16); R.name = 'bonds'; let k = 0; const p = new THREE.Vector3(), q = new THREE.Vector3(), mid = new THREE.Vector3(), side = new THREE.Vector3(), nb = neighbours(s)
        for (const [i, j, ord] of B) { const a = s.atoms[i], c = s.atoms[j], cnt = ord === 2 || ord === 3 ? ord : 1, r = o.style === 'stick' ? 0.17 : cnt > 1 ? 0.065 : 0.1; p.set(a.x, a.y, a.z).sub(centre); q.set(c.x, c.y, c.z).sub(centre); const w = nb[i].find(z => z !== j) ?? nb[j].find(z => z !== i); if (w !== undefined) { side.set(s.atoms[w].x, s.atoms[w].y, s.atoms[w].z).sub(centre).sub(p); mid.copy(q).sub(p); side.sub(mid.multiplyScalar(side.dot(mid) / mid.lengthSq())) } else side.set(0.3, 1, 0.2); side.normalize()
          for (let d = 0; d < cnt; d++) { const off = (d - (cnt - 1) / 2) * (o.style === 'stick' ? 0 : 0.2), P = p.clone().addScaledVector(side, off), Q = q.clone().addScaledVector(side, off), M = P.clone().lerp(Q, 0.5); setRod(R, k, P.toArray(), M.toArray(), r); R.setColorAt(k++, colorOf(s, i, o.color)); setRod(R, k, M.toArray(), Q.toArray(), r); R.setColorAt(k++, colorOf(s, j, o.color)) } } g.add(R) }
    }
  }
  if (ribbon) cartoon(s, g, centre, o.color)
  if (o.style === 'surface') g.add(await surface(s, centre, radius, o.color, o.detail))
  return { group: g, radius, centre, atomMesh, map, drawn: map.length }
}
function neighbours(s: Structure) { const n: number[][] = s.atoms.map(() => []); for (const [i, j] of s.bonds) { n[i].push(j); n[j].push(i) } return n }
/** Cartoon: a swept section through Cα positions, oriented by the peptide plane. Helices are flat ribbons, strands are arrows. */
function cartoon(s: Structure, g: THREE.Group, centre: THREE.Vector3, by: ColorBy) {
  const P: number[] = [], N: number[] = [], K: number[] = [], I: number[] = [], SEG = 6, SIDES = 14; const at = (i: number) => new THREE.Vector3(s.atoms[i].x, s.atoms[i].y, s.atoms[i].z).sub(centre)
  let run: number[] = []; const runs: number[][] = []; const key = (r: number) => (s.residues[r].ca >= 0 ? s.residues[r].ca : s.residues[r].p)
  s.residues.forEach((r, i) => { const ok = r.ca >= 0 || r.p >= 0, lim = r.nucleic ? 8.5 : 4.6; if (!ok) return; const last = run[run.length - 1]; if (last !== undefined && (s.residues[last].chain !== r.chain || at(key(last)).distanceTo(at(key(i))) > lim)) { runs.push(run); run = [] } run.push(i) }); runs.push(run)
  for (const R of runs) {
    if (R.length < 3) continue; const ca = R.map(i => at(key(i))), nuc = s.residues[R[0]].nucleic
    // Smooth strands so sheets do not zigzag
    const pos = ca.map((c, i) => (s.residues[R[i]].ss === 'E' && i && i < ca.length - 1 ? c.clone().multiplyScalar(0.5).addScaledVector(ca[i - 1], 0.25).addScaledVector(ca[i + 1], 0.25) : c))
    let prev: THREE.Vector3 | null = null; const nor = R.map((ri, i) => { const r = s.residues[ri], t = ca[Math.min(i + 1, ca.length - 1)].clone().sub(ca[Math.max(0, i - 1)]).normalize(); let v = r.o >= 0 ? at(r.o).sub(ca[i]) : i && i < ca.length - 1 ? ca[i].clone().multiplyScalar(2).sub(ca[i - 1]).sub(ca[i + 1]) : new THREE.Vector3(0, 1, 0.1); v.addScaledVector(t, -v.dot(t)); if (v.lengthSq() < 1e-6) v.set(t.y, -t.x, 0.01); v.normalize(); if (prev && prev.dot(v) < 0) v = v.negate(); prev = v; return v })
    const curve = new THREE.CatmullRomCurve3(pos, false, 'centripetal'), nc = new THREE.CatmullRomCurve3(nor, false, 'catmullrom', 0.5), M = (R.length - 1) * SEG, base = P.length / 3
    for (let i = 0; i <= M; i++) {
      const f = i / SEG, ri = Math.min(R.length - 1, Math.round(f)), r = s.residues[R[ri]], u = i / M, c = curve.getPoint(u), t = curve.getTangent(u), w = nc.getPoint(u); w.addScaledVector(t, -w.dot(t)).normalize(); const h = new THREE.Vector3().crossVectors(t, w)
      let W = nuc ? 0.9 : 0.26, H = nuc ? 0.34 : 0.26; if (r.ss === 'H') { W = 1.35; H = 0.2 } else if (r.ss === 'E') { let e = ri; while (e + 1 < R.length && s.residues[R[e + 1]].ss === 'E') e++; const d = e + 0.5 - f; W = d < 1.3 ? Math.max(0.1, 1.9 * (d / 1.3)) : 1.05; H = 0.2 }
      const col = colorOf(s, key(R[ri]), by === 'element' ? 'structure' : by, new THREE.Color())
      for (let q = 0; q <= SIDES; q++) { const a = (q / SIDES) * 2 * Math.PI, ca2 = Math.cos(a), sa = Math.sin(a), pw = W > 0.6 ? 0.55 : 1, x = Math.sign(ca2) * Math.abs(ca2) ** pw * W, y = Math.sign(sa) * Math.abs(sa) ** pw * H; P.push(c.x + w.x * x + h.x * y, c.y + w.y * x + h.y * y, c.z + w.z * x + h.z * y); const nx = ca2 / W, ny = sa / H, l = Math.hypot(nx, ny); N.push((w.x * nx + h.x * ny) / l, (w.y * nx + h.y * ny) / l, (w.z * nx + h.z * ny) / l); K.push(col.r, col.g, col.b); if (i < M && q < SIDES) { const A = base + i * (SIDES + 1) + q; I.push(A, A + SIDES + 1, A + 1, A + 1, A + SIDES + 1, A + SIDES + 2) } }
    }
    if (nuc) { const B = R.map(i => { const r = s.residues[i]; let end = -1; for (let k = r.start; k < r.end; k++) if (s.atoms[k].name === ('AG'.includes(r.name.slice(-1)) ? 'N1' : 'N3')) end = k; return [key(i), end] }).filter(q => q[1] >= 0), D = rods(B.length, { roughness: 0.4 }); const pal: Record<string, string> = { A: '#4fe0ff', T: '#ffb05c', U: '#ffb05c', G: '#b5a5ff', C: '#d3e06a' }; B.forEach(([a, b], i) => { setRod(D, i, at(a).toArray(), at(b).toArray(), 0.34); D.setColorAt(i, C1.set(pal[s.atoms[a].res!.slice(-1)] ?? '#cfd8ea')) }); D.name = 'bases'; g.add(D) }
  }
  if (!P.length) return; const q = new THREE.BufferGeometry(); q.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); q.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3)); q.setAttribute('color', new THREE.Float32BufferAttribute(K, 3)); q.setIndex(I); const mesh = new THREE.Mesh(q, rimMaterial({ vertexColors: true, side: THREE.DoubleSide, roughness: 0.62, rim: 0xbcd4ff, rimStrength: 0.22, rimPower: 2 })); mesh.name = 'ribbon'; g.add(mesh)
}
/** Gaussian molecular surface contoured by marching cubes. */
async function surface(s: Structure, centre: THREE.Vector3, radius: number, by: ColorBy, detail: number) {
  const { MarchingCubes } = await import('three/examples/jsm/objects/MarchingCubes.js'), n = Math.round((s.atoms.length > 1200 ? 88 : 72) * (0.6 + 0.4 * detail)), L = radius * 1.12, mc = new MarchingCubes(n, new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: 0.42, clearcoat: 0.35, side: THREE.DoubleSide }), false, true, 400000); mc.isolation = 1
  const f = mc.field as unknown as Float32Array, K = mc.palette as unknown as Float32Array, W = new Float32Array(n ** 3), c = new THREE.Color(), h = (2 * L) / n
  s.atoms.forEach((a, i) => { if (a.res === 'HOH' || (a.el === 'H' && s.atoms.length > 400)) return; const r = (VDW[a.el] ?? 1.7) * 1.05, cut = r * 2.1, p = [a.x - centre.x, a.y - centre.y, a.z - centre.z].map(v => (v / L + 1) * (n / 2)), w = Math.ceil(cut / h); colorOf(s, i, by, c); const [x0, y0, z0] = p.map(Math.round)
    for (let z = Math.max(0, z0 - w); z <= Math.min(n - 1, z0 + w); z++) for (let y = Math.max(0, y0 - w); y <= Math.min(n - 1, y0 + w); y++) for (let x = Math.max(0, x0 - w); x <= Math.min(n - 1, x0 + w); x++) { const d2 = ((x - p[0]) ** 2 + (y - p[1]) ** 2 + (z - p[2]) ** 2) * h * h; if (d2 > cut * cut) continue; const q = (z * n + y) * n + x, v = Math.exp(-2.3 * (d2 / (r * r) - 1)); f[q] += v; const cw = Math.exp(-4 * d2 / (r * r)); W[q] += cw; K[q * 3] += c.r * cw; K[q * 3 + 1] += c.g * cw; K[q * 3 + 2] += c.b * cw } })
  for (let q = 0; q < W.length; q++) if (W[q] > 0) { K[q * 3] /= W[q]; K[q * 3 + 1] /= W[q]; K[q * 3 + 2] /= W[q] }
  mc.update(); mc.scale.setScalar(L); mc.frustumCulled = false; mc.name = 'surface'; return mc
}
export const bondKind = (n: number) => ({ 1: 'single', 2: 'double', 3: 'triple', 4: 'aromatic' })[n] ?? 'single'
void COV
