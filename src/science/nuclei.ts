/** Binding energies from AME2020 and decay data from NUBASE2020. */
export interface Table { symbols: string[]; nuclides: [number, number, number, number][] }
export const Y = 31556926, D = 86400, H = 3600
/** [Z, N, half-life in seconds, how it decays]. The last one in each chain is stable. */
export type Link = [number, number, number, 'α' | 'β' | '']
export const CHAINS: Record<string, { name: string; from: string; links: Link[] }> = {
  u238: { name: 'Uranium-238 to lead-206', from: 'uranium-238', links: [[92, 146, 4.463e9 * Y, 'α'], [90, 144, 24.107 * D, 'β'], [91, 143, 69.54, 'β'], [92, 142, 2.455e5 * Y, 'α'], [90, 140, 7.54e4 * Y, 'α'], [88, 138, 1600 * Y, 'α'], [86, 136, 3.8215 * D, 'α'], [84, 134, 185.88, 'α'], [82, 132, 27.06 * 60, 'β'], [83, 131, 19.71 * 60, 'β'], [84, 130, 163.47e-6, 'α'], [82, 128, 22.2 * Y, 'β'], [83, 127, 5.012 * D, 'β'], [84, 126, 138.376 * D, 'α'], [82, 124, Infinity, '']] },
  th232: { name: 'Thorium-232 to lead-208', from: 'thorium-232', links: [[90, 142, 1.4e10 * Y, 'α'], [88, 140, 5.75 * Y, 'β'], [89, 139, 6.15 * H, 'β'], [90, 138, 1.9125 * Y, 'α'], [88, 136, 3.6316 * D, 'α'], [86, 134, 55.6, 'α'], [84, 132, 0.144, 'α'], [82, 130, 10.622 * H, 'β'], [83, 129, 60.55 * 60, 'β'], [84, 128, 294.4e-9, 'α'], [82, 126, Infinity, '']] },
  u235: { name: 'Uranium-235 to lead-207', from: 'uranium-235', links: [[92, 143, 7.04e8 * Y, 'α'], [90, 141, 25.52 * H, 'β'], [91, 140, 3.265e4 * Y, 'α'], [89, 138, 21.772 * Y, 'β'], [90, 137, 18.693 * D, 'α'], [88, 135, 11.4352 * D, 'α'], [86, 133, 3.96, 'α'], [84, 131, 1.781e-3, 'α'], [82, 129, 36.1628 * 60, 'β'], [83, 128, 2.14 * 60, 'α'], [81, 126, 4.77 * 60, 'β'], [82, 125, Infinity, '']] },
}
/** Single decays people meet: carbon dating, medicine, homes and the heat of the Earth. */
export const SINGLES: Record<string, { name: string; half: number; use: string }> = { c14: { name: 'Carbon-14', half: 5700 * Y, use: 'dates wood, bone and cloth' }, tc99m: { name: 'Technetium-99m', half: 6.0066 * H, use: 'makes bones and hearts visible in hospital scans' }, i131: { name: 'Iodine-131', half: 8.0249 * D, use: 'treats the thyroid' }, rn222: { name: 'Radon-222', half: 3.8215 * D, use: 'seeps from rock into cellars' }, k40: { name: 'Potassium-40', half: 1.248e9 * Y, use: 'is in every banana and helps to heat the Earth' }, u238: { name: 'Uranium-238', half: 4.463e9 * Y, use: 'dates the oldest rocks' } }
export function duration(s: number): string { if (!Number.isFinite(s)) return 'stable'; const f = (v: number) => (v >= 1000 ? Math.round(v).toLocaleString('en').replace(/,/g, '\u202f') : v.toPrecision(3).replace(/\.?0+$/, '')); return s < 1e-6 ? `${f(s * 1e9)} ns` : s < 1e-3 ? `${f(s * 1e6)} µs` : s < 1 ? `${f(s * 1e3)} ms` : s < 120 ? `${f(s)} s` : s < 2 * H ? `${f(s / 60)} minutes` : s < 2 * D ? `${f(s / H)} hours` : s < 2 * Y ? `${f(s / D)} days` : s < 1e6 * Y ? `${f(s / Y)} years` : s < 1e9 * Y ? `${f(s / Y / 1e6)} million years` : `${f(s / Y / 1e9)} billion years` }
/** Bethe and Weizsäcker’s liquid drop, MeV per nucleon. */
export function drop(Z: number, N: number) { const A = Z + N, p = Z % 2 === 0 && N % 2 === 0 ? 1 : Z % 2 && N % 2 ? -1 : 0; return (15.75 * A - 17.8 * A ** (2 / 3) - (0.711 * Z * (Z - 1)) / A ** (1 / 3) - (23.7 * (N - Z) ** 2) / A + (11.18 * p) / Math.sqrt(A)) / A }
export class Nuclides {
  map = new Map<number, [number, number, number, number]>(); t: Table
  constructor(t: Table) { this.t = t; for (const q of t.nuclides) this.map.set(q[0] * 1000 + q[1], q) }
  /** Total binding energy in MeV. A lone proton or neutron has none. */
  total(Z: number, N: number) { const q = this.map.get(Z * 1000 + N); return q ? (q[2] * (Z + N)) / 1000 : Z + N === 1 ? 0 : NaN }
  per(Z: number, N: number) { return (this.map.get(Z * 1000 + N)?.[2] ?? NaN) / 1000 }
  name(Z: number, N: number) { return `${this.t.symbols[Z] ?? '?'}-${Z + N}` }
  /** Energy set free by α or β decay, MeV. β⁻ turns a neutron into a proton, which weighs less by 0.782 MeV with its electron. */
  q(l: Link) { return l[3] === 'α' ? this.total(l[0] - 2, l[1] - 2) + this.total(2, 2) - this.total(l[0], l[1]) : l[3] === 'β' ? this.total(l[0] + 1, l[1] - 1) - this.total(l[0], l[1]) + 0.78235 : 0 }
}
