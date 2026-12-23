import type { Rng } from './rng'
/** Quantum bits as lists of complex amplitudes [re0, im0, re1, im1, …]. The first bit is the leftmost digit. */
export type State = Float64Array
const D = Math.PI / 180
/** Chance that a spin pointing along one direction is found along another, with the angle between them in degrees. */
export const agree = (deg: number) => Math.cos((deg * D) / 2) ** 2
/** Share of light that passes a filter turned by this angle against the light (Malus). */
export const malus = (deg: number) => Math.cos(deg * D) ** 2
/** Average product of the two results for a pair with total spin zero, as quantum theory has it, and for cards written in advance with one hidden arrow. */
export const quantumPair = (a: number, b: number) => -Math.cos((a - b) * D)
export const cardPair = (a: number, b: number) => { let d = Math.abs(((a - b) % 360) + 360) % 360; if (d > 180) d = 360 - d; return -1 + d / 90 }
/** The sum of Clauser, Horne, Shimony and Holt for the four settings. */
export const chsh = (E: (a: number, b: number) => number, a: number, a2: number, b: number, b2: number) => Math.abs(E(a, b) - E(a, b2) + E(a2, b) + E(a2, b2))
/** One pair measured. Each side sees only its own angle in the model with cards. */
export function pair(model: 'quantum' | 'cards', a: number, b: number, R: Rng): [number, number] {
  if (model === 'cards') { const l = R() * 360, s = (x: number) => (Math.cos((x - l) * D) >= 0 ? 1 : -1); return [s(a), -s(b)] }
  const A = R() < 0.5 ? 1 : -1; return [A, R() < Math.sin(((a - b) * D) / 2) ** 2 ? A : -A]
}
export type Gate = { g: 'H' | 'X' | 'Z' | 'S' | 'T'; q: number } | { g: 'CX' | 'CZ'; c: number; q: number } | { g: 'mark'; at: number } | { g: 'flip' }
const R2 = Math.SQRT1_2
const U: Record<string, [number, number, number, number, number, number, number, number]> = { H: [R2, 0, R2, 0, R2, 0, -R2, 0], X: [0, 0, 1, 0, 1, 0, 0, 0], Z: [1, 0, 0, 0, 0, 0, -1, 0], S: [1, 0, 0, 0, 0, 0, 0, 1], T: [1, 0, 0, 0, 0, 0, R2, R2] }
/** A register of n bits as a density matrix, so that noise can be described too. rho[i][j] is stored as re, im. */
export class Register {
  readonly n: number; readonly N: number; re: Float64Array; im: Float64Array
  constructor(n: number) { this.n = n; this.N = 1 << n; this.re = new Float64Array(this.N ** 2); this.im = new Float64Array(this.N ** 2); this.re[0] = 1 }
  /** ρ → M ρ M†, with M given by its action on a column. */
  private both(f: (re: Float64Array, im: Float64Array, o: number, s: number) => void) { const { N } = this; for (let j = 0; j < N; j++) f(this.re, this.im, j, N); /* conjugate for the rows */ for (let i = 0; i < N * N; i++) this.im[i] = -this.im[i]; for (let i = 0; i < N; i++) f(this.re, this.im, i * N, 1); for (let i = 0; i < N * N; i++) this.im[i] = -this.im[i] }
  apply(G: Gate) {
    const { n, N } = this
    if (G.g === 'mark') return this.both((_r, _i, o, s) => { const k = o + G.at * s; this.re[k] = -this.re[k]; this.im[k] = -this.im[k] })
    if (G.g === 'flip') return this.both((r, m, o, s) => { let a = 0, b = 0; for (let i = 0; i < N; i++) { a += r[o + i * s]; b += m[o + i * s] } a *= 2 / N; b *= 2 / N; for (let i = 0; i < N; i++) { r[o + i * s] = a - r[o + i * s]; m[o + i * s] = b - m[o + i * s] } })
    const bit = 1 << (n - 1 - G.q), u = G.g === 'CX' ? U.X : G.g === 'CZ' ? U.Z : U[G.g], ctl = 'c' in G ? 1 << (n - 1 - G.c) : 0
    this.both((r, m, o, s) => { for (let i = 0; i < N; i++) { if (i & bit || (ctl && !(i & ctl))) continue; const a = o + i * s, b = o + (i | bit) * s, ar = r[a], ai = m[a], br = r[b], bi = m[b]; r[a] = u[0] * ar - u[1] * ai + u[2] * br - u[3] * bi; m[a] = u[0] * ai + u[1] * ar + u[2] * bi + u[3] * br; r[b] = u[4] * ar - u[5] * ai + u[6] * br - u[7] * bi; m[b] = u[4] * ai + u[5] * ar + u[6] * bi + u[7] * br } })
  }
  /** Every bit loses a share of its phase to the surroundings. */
  blur(share: number) { const { N } = this; for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) { let d = i ^ j, c = 0; while (d) { c += d & 1; d >>= 1 } const f = (1 - share) ** c; this.re[i * N + j] *= f; this.im[i * N + j] *= f } }
  chance(i: number) { return Math.max(0, this.re[i * this.N + i]) }
  /** 1 for a definite quantum state, 1/N for complete disorder. */
  purity() { let s = 0; for (let k = 0; k < this.re.length; k++) s += this.re[k] ** 2 + this.im[k] ** 2; return s }
  /** Phase of an amplitude against the largest one, in radians. Only meaningful while the state is nearly pure. */
  phase(i: number) { const { N } = this; let k = 0; for (let j = 1; j < N; j++) if (this.chance(j) > this.chance(k) + 1e-9) k = j; return Math.atan2(this.im[i * N + k], this.re[i * N + k]) }
}
