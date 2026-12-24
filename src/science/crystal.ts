/** Crystal structures from published cell dimensions, and the X-ray powder pattern they give. Lengths in Å, angles in degrees. */
export interface Structure { name: string; formula: string; cell: [number, number, number, number, number, number]; atoms: [string, number, number, number][]; bond: number; note: string; density: number; ref: string }
const F: [number, number, number][] = [[0, 0, 0], [0, 0.5, 0.5], [0.5, 0, 0.5], [0.5, 0.5, 0]]
const fcc = (el: string, dx = 0, dy = 0, dz = 0) => F.map(f => [el, (f[0] + dx) % 1, (f[1] + dy) % 1, (f[2] + dz) % 1] as [string, number, number, number])
const Zs: Record<string, [number, number]> = { H: [1, 1.008], C: [6, 12.011], O: [8, 15.999], F: [9, 18.998], Na: [11, 22.99], Mg: [12, 24.305], Si: [14, 28.085], S: [16, 32.06], Cl: [17, 35.45], Ca: [20, 40.078], Ti: [22, 47.867], Fe: [26, 55.845], Cu: [29, 63.546], Zn: [30, 65.38], Sr: [38, 87.62], Cs: [55, 132.905] }
const u = 0.4697, [xo, yo, zo] = [0.4135, 0.2669, 0.1191], T = 1 / 3
export const CRYSTALS: Record<string, Structure> = {
  salt: { name: 'Table salt', formula: 'NaCl', cell: [5.6402, 5.6402, 5.6402, 90, 90, 90], atoms: [...fcc('Na'), ...fcc('Cl', 0.5, 0, 0)], bond: 2.9, note: 'Every sodium touches six chlorines, every chlorine six sodiums. No molecule of salt can be picked out.', density: 2.165, ref: 'halite' },
  diamond: { name: 'Diamond', formula: 'C', cell: [3.5671, 3.5671, 3.5671, 90, 90, 90], atoms: [...fcc('C'), ...fcc('C', 0.25, 0.25, 0.25)], bond: 1.6, note: 'Each carbon holds four others at equal angles, all the way through.', density: 3.515, ref: 'diamond' },
  graphite: { name: 'Graphite', formula: 'C', cell: [2.464, 2.464, 6.711, 90, 90, 120], atoms: [['C', 0, 0, 0.25], ['C', 0, 0, 0.75], ['C', T, 2 * T, 0.25], ['C', 2 * T, T, 0.75]], bond: 1.5, note: 'Strong sheets, one atom thick, stacked 3.36 Å apart with almost nothing between them.', density: 2.26, ref: 'graphite' },
  copper: { name: 'Copper', formula: 'Cu', cell: [3.6149, 3.6149, 3.6149, 90, 90, 90], atoms: fcc('Cu'), bond: 2.6, note: 'Packed as tightly as equal spheres can be: twelve neighbours each.', density: 8.96, ref: 'copper' },
  iron: { name: 'Iron', formula: 'Fe', cell: [2.8665, 2.8665, 2.8665, 90, 90, 90], atoms: [['Fe', 0, 0, 0], ['Fe', 0.5, 0.5, 0.5]], bond: 2.6, note: 'Eight nearest neighbours, with room to spare. Heat it to 912 °C and it repacks like copper.', density: 7.874, ref: 'iron' },
  quartz: { name: 'Quartz', formula: 'SiO₂', cell: [4.9137, 4.9137, 5.4047, 90, 90, 120], atoms: [['Si', u, 0, 0], ['Si', 0, u, 2 * T], ['Si', 1 - u, 1 - u, T], ['O', xo, yo, zo], ['O', 1 - yo, xo - yo, zo + 2 * T], ['O', yo - xo + 1, 1 - xo, zo + T], ['O', yo, xo, 1 - zo], ['O', 1 - xo, yo - xo + 1, 2 * T - zo], ['O', xo - yo, 1 - yo, T - zo]], bond: 1.7, note: 'Tetrahedra of silicon and oxygen wind around each other in spirals. Some crystals turn left, some right.', density: 2.649, ref: 'quartz' },
  fluorite: { name: 'Fluorite', formula: 'CaF₂', cell: [5.4626, 5.4626, 5.4626, 90, 90, 90], atoms: [...fcc('Ca'), ...fcc('F', 0.25, 0.25, 0.25), ...fcc('F', 0.75, 0.75, 0.75)], bond: 2.45, note: 'Calcium packed like copper, with fluorine in every gap between four of them.', density: 3.18, ref: 'fluorite' },
  perovskite: { name: 'Strontium titanate', formula: 'SrTiO₃', cell: [3.905, 3.905, 3.905, 90, 90, 90], atoms: [['Sr', 0, 0, 0], ['Ti', 0.5, 0.5, 0.5], ['O', 0.5, 0.5, 0], ['O', 0.5, 0, 0.5], ['O', 0, 0.5, 0.5]], bond: 2.05, note: 'The perovskite pattern, shared by ferroelectrics, superconductors and new solar cells.', density: 5.12, ref: 'perovskite' },
}
type V3 = [number, number, number]
export function vectors([a, b, c, al, be, ga]: Structure['cell']): [V3, V3, V3] { const r = Math.PI / 180, ca = Math.cos(al * r), cb = Math.cos(be * r), cg = Math.cos(ga * r), sg = Math.sin(ga * r), cx = cb, cy = (ca - cb * cg) / sg; return [[a, 0, 0], [b * cg, b * sg, 0], [c * cx, c * cy, c * Math.sqrt(Math.max(0, 1 - cx * cx - cy * cy))]] }
export const place = (B: [V3, V3, V3], f: ArrayLike<number>): V3 => [0, 1, 2].map(k => f[0] * B[0][k] + f[1] * B[1][k] + f[2] * B[2][k]) as V3
const cross = (a: V3, b: V3): V3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], dot = (a: ArrayLike<number>, b: ArrayLike<number>) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]
export const volume = (B: [V3, V3, V3]) => Math.abs(dot(B[0], cross(B[1], B[2])))
/** Normal of the planes (h k l), with length 1/d. */
export function normal(B: [V3, V3, V3], h: number, k: number, l: number): V3 { const V = dot(B[0], cross(B[1], B[2])), r = [cross(B[1], B[2]), cross(B[2], B[0]), cross(B[0], B[1])]; return [0, 1, 2].map(i => (h * r[0][i] + k * r[1][i] + l * r[2][i]) / V) as V3 }
export const spacing = (B: [V3, V3, V3], h: number, k: number, l: number) => 1 / Math.hypot(...normal(B, h, k, l))
/** g/cm³ from what is in the cell. */
export const density = (s: Structure) => (s.atoms.reduce((m, a) => m + Zs[a[0]][1], 0) * 1.66053907) / volume(vectors(s.cell))
/** Distance to the nearest neighbours and how many there are, for the first atom. */
export function neighbours(s: Structure, i = 0) { const B = vectors(s.cell), o = place(B, s.atoms[i].slice(1) as number[]), D: number[] = []; for (const a of s.atoms) for (let x = -2; x <= 2; x++) for (let y = -2; y <= 2; y++) for (let z = -2; z <= 2; z++) { const q = place(B, [(a[1] as number) + x, (a[2] as number) + y, (a[3] as number) + z]), d = Math.hypot(q[0] - o[0], q[1] - o[1], q[2] - o[2]); if (d > 0.1) D.push(d) } const m = Math.min(...D); return { d: m, n: D.filter(d => d < m * 1.02).length } }
/** Strength of the reflection from the planes (h k l). Atoms scatter in proportion to their electrons, less at steep angles. */
export function structureFactor(s: Structure, h: number, k: number, l: number) { const d = spacing(vectors(s.cell), h, k, l), q = 1 / (4 * d * d); let re = 0, im = 0; for (const [el, x, y, z] of s.atoms) { const f = (Zs[el][0] / (1 + 1.6 * q * 4) ** 0.9) * Math.exp(-0.8 * q), a = 2 * Math.PI * (h * x + k * y + l * z); re += f * Math.cos(a); im += f * Math.sin(a) } return Math.hypot(re, im) }
export const CU_KA = 1.54056
export interface Peak { tt: number; d: number; I: number; hkl: string }
/** Every reflection of a powder, for one wavelength. */
export function powder(s: Structure, lambda = CU_KA, max = 120): Peak[] {
  const B = vectors(s.cell), by = new Map<string, Peak & { list: number[][] }>(), N = 7
  for (let h = -N; h <= N; h++) for (let k = -N; k <= N; k++) for (let l = -N; l <= N; l++) { if (!h && !k && !l) continue; const d = spacing(B, h, k, l), x = lambda / (2 * d); if (x >= 1) continue; const t = Math.asin(x), tt = (2 * t * 180) / Math.PI; if (tt > max) continue; const F2 = structureFactor(s, h, k, l) ** 2; if (F2 < 1e-3) continue; const key = d.toFixed(4), I = (F2 * (1 + Math.cos(2 * t) ** 2)) / (Math.sin(t) ** 2 * Math.cos(t)), q = by.get(key); if (q) { q.I += I; q.list.push([h, k, l]) } else by.set(key, { tt, d, I, hkl: '', list: [[h, k, l]] }) }
  const L = [...by.values()], top = Math.max(...L.map(q => q.I)); for (const q of L) { q.I = (100 * q.I) / top; q.hkl = q.list.sort((a, b) => b.reduce((s, v) => s + v, 0) - a.reduce((s, v) => s + v, 0) || b[0] - a[0] || b[1] - a[1])[0].join(' ') } return L.filter(q => q.I > 0.05).sort((a, b) => a.tt - b.tt)
}
