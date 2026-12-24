import { C, H, KB, SIGMA_SB } from './constants'
import type { Rng } from './rng'
/** Power radiated by a black surface, in watts for each square metre and each metre of wavelength, into the half-space above it. */
export const planckLaw = (m: number, T: number) => (2 * Math.PI * H * C * C) / m ** 5 / Math.expm1((H * C) / (m * KB * T))
/** The same from physics before 1900: every way to vibrate gets kT. */
export const classicalLaw = (m: number, T: number) => (2 * Math.PI * C * KB * T) / m ** 4
export const peak = (T: number) => 2.897771955e-3 / T
export const total = (T: number) => SIGMA_SB * T ** 4
/** Share of the radiated power between two wavelengths in metres. */
export function between(a: number, b: number, T: number) { const F = (m: number) => { const x = (H * C) / (m * KB * T); let s = 0; for (let n = 1; n < 200; n++) { const q = Math.exp(-n * x) * (x ** 3 / n + (3 * x * x) / n ** 2 + (6 * x) / n ** 3 + 6 / n ** 4); s += q; if (q < 1e-14 * s) break } return (15 / Math.PI ** 4) * s }; return F(b) - F(a) }
/** Mean number of energy coins of size hf in one way to vibrate, x = hf/kT. */
export const coins = (x: number) => 1 / Math.expm1(x)
export const drawCoins = (x: number, R: Rng) => Math.floor(Math.log(1 - R()) / -x)

/** Particles in a round, harmonic trap in three dimensions. Shelf k has (k+1)(k+2)/2 places. Energies in units of the step between shelves. */
export const places = (k: number) => ((k + 1) * (k + 2)) / 2
export type Kind = 'fermions' | 'bosons' | 'marbles'
export class Trap {
  readonly kind: Kind; readonly K: number; readonly shelf: number[] = []; readonly n: Int32Array; readonly at: Int32Array; private R: Rng
  constructor(kind: Kind, N: number, K: number, R: Rng) { this.kind = kind; this.K = K; this.R = R; for (let k = 0; k < K; k++) for (let i = 0; i < places(k); i++) this.shelf.push(k); this.n = new Int32Array(this.shelf.length); this.at = new Int32Array(N); for (let i = 0; i < N; i++) { const s = kind === 'fermions' ? i : 0; this.at[i] = s; this.n[s]++ } }
  /** Random steps that lead to the balance of a crowd in contact with something of temperature T. Returns the number of moves made. */
  step(T: number, tries: number) {
    let made = 0; const { R, n, at, shelf, kind } = this
    for (let q = 0; q < tries; q++) { const i = Math.floor(R() * at.length), s = at[i], t = Math.floor(R() * shelf.length); if (s === t || (kind === 'fermions' && n[t])) continue; const w = Math.exp(-(shelf[t] - shelf[s]) / Math.max(T, 1e-3)) * (kind === 'bosons' ? (n[t] + 1) / n[s] : 1); if (w >= 1 || R() < w) { at[i] = t; n[s]--; n[t]++; made++ } }
    return made
  }
  on(k: number) { let c = 0; for (const s of this.at) if (this.shelf[s] === k) c++; return c }
  energy() { let e = 0; for (const s of this.at) e += this.shelf[s]; return e / this.at.length }
}
/** Expected number on each shelf for exactly N particles at temperature T. Every way to share them out is counted, with its weight; logarithms keep the huge numbers in hand. */
export function expected(kind: Kind, N: number, K: number, T: number) {
  const t = Math.max(T, 1e-3), one = Array.from({ length: N + 1 }, (_, j) => (j ? -Infinity : 0))
  /* the ways to put j particles on shelf k: without sharing, with sharing, and with names on them */
  const ways = Array.from({ length: K }, (_, k) => { const g = places(k); let c = 0; return Array.from({ length: N + 1 }, (_, j) => { if (j) c += Math.log((kind === 'fermions' ? Math.max(0, g - j + 1) : kind === 'bosons' ? g + j - 1 : g) / j); return c - (j * k) / t }) })
  const both = (a: number[], b: number[]) => a.map((_, n) => { let m = -Infinity, s = 0; for (let i = 0; i <= n; i++) m = Math.max(m, a[i] + b[n - i]); if (m === -Infinity) return m; for (let i = 0; i <= n; i++) s += Math.exp(a[i] + b[n - i] - m); return m + Math.log(s) })
  const above = [one]; for (let k = K - 1; k > 0; k--) above.unshift(both(ways[k], above[0])); let below = one
  return ways.map((w, k) => { const rest = both(below, above[k]), v = w.map((q, j) => q + rest[N - j]), m = Math.max(...v); let s = 0, n = 0; v.forEach((q, j) => { const c = Math.exp(q - m); s += c; n += j * c }); below = both(below, w); return n / s })
}
/** Temperature, in steps of the trap, below which bosons gather on the lowest shelf (for a large crowd). */
export const gather = (N: number) => (N / 1.2020569) ** (1 / 3)
