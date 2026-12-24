import { HBAR, ME, QE } from './constants'
/** One particle in one dimension. Lengths in nanometres, energies in electronvolts, times in femtoseconds. */
export const HB2M = (HBAR ** 2 / (2 * ME) / QE) * 1e18 /* ħ²/2m for an electron: 0.0381 eV nm² */
export const HBAR_EVFS = (HBAR / QE) * 1e15 /* 0.658 eV fs */
/** The lowest k states of a symmetric tridiagonal matrix: energies by bisection, vectors by inverse iteration. */
export function lowest(d: Float64Array, e: Float64Array, k: number) {
  const n = d.length, below = (x: number) => { let c = 0, q = 1; for (let i = 0; i < n; i++) { q = d[i] - x - (i ? (e[i - 1] * e[i - 1]) / (q || 1e-300) : 0); if (q < 0) c++ } return c }
  let lo = Infinity, hi = -Infinity; for (let i = 0; i < n; i++) { const r = Math.abs(e[i - 1] ?? 0) + Math.abs(i < n - 1 ? e[i] : 0); lo = Math.min(lo, d[i] - r); hi = Math.max(hi, d[i] + r) }
  const E: number[] = [], V: Float64Array[] = []
  for (let j = 0; j < k; j++) {
    let a = lo, b = hi; for (let i = 0; i < 90 && b - a > 1e-13 * Math.max(1, Math.abs(a) + Math.abs(b)); i++) { const m = (a + b) / 2; if (below(m) > j) b = m; else a = m }
    const x = (a + b) / 2, v = new Float64Array(n); for (let i = 0; i < n; i++) v[i] = Math.sin(((i + 1) * (j + 1) * Math.PI) / (n + 1)) + 0.01 * Math.cos(i * 1.7 + j)
    const shift = x + 1e-10 * Math.max(1, Math.abs(x)), dd = new Float64Array(n), du = new Float64Array(n), du2 = new Float64Array(n), dl = new Float64Array(n), sw = new Uint8Array(n)
    for (let i = 0; i < n; i++) { dd[i] = d[i] - shift; du[i] = i < n - 1 ? e[i] : 0; dl[i] = i < n - 1 ? e[i] : 0 }
    for (let i = 0; i < n - 1; i++) { if (Math.abs(dd[i]) >= Math.abs(dl[i])) { const f = dl[i] / (dd[i] || 1e-300); dl[i] = f; dd[i + 1] -= f * du[i] } else { const f = dd[i] / dl[i]; dd[i] = dl[i]; dl[i] = f; const t = du[i]; du[i] = dd[i + 1]; dd[i + 1] = t - f * dd[i + 1]; if (i < n - 2) { du2[i] = du[i + 1]; du[i + 1] = -f * du[i + 1] } sw[i] = 1 } }
    for (let it = 0; it < 4; it++) {
      for (let i = 0; i < n - 1; i++) { if (sw[i]) { const t = v[i]; v[i] = v[i + 1]; v[i + 1] = t - dl[i] * v[i] } else v[i + 1] -= dl[i] * v[i] }
      for (let i = n - 1; i >= 0; i--) v[i] = (v[i] - (i < n - 1 ? du[i] * v[i + 1] : 0) - (i < n - 2 ? du2[i] * v[i + 2] : 0)) / (Math.abs(dd[i]) < 1e-290 ? 1e-290 : dd[i])
      for (const w of V) { let s = 0; for (let i = 0; i < n; i++) s += w[i] * v[i]; for (let i = 0; i < n; i++) v[i] -= s * w[i] }
      let s = 0; for (let i = 0; i < n; i++) s += v[i] * v[i]; s = 1 / Math.sqrt(s); for (let i = 0; i < n; i++) v[i] *= s
    }
    let f = 0; for (let i = 0; i < n; i++) if (Math.abs(v[i]) > 0.02) { f = v[i]; break } if (f < 0) for (let i = 0; i < n; i++) v[i] = -v[i]
    E.push(x); V.push(v)
  }
  return { E, V }
}
export interface Well { x: Float64Array; V: Float64Array; dx: number; E: number[]; psi: Float64Array[] }
/** States of an electron in the landscape U(x) between two hard walls at a and b. ψ is normalised so that the sum of ψ² dx is 1. */
export function states(U: (x: number) => number, a: number, b: number, k: number, n = 600): Well {
  const dx = (b - a) / (n + 1), x = Float64Array.from({ length: n }, (_, i) => a + (i + 1) * dx), V = x.map(U), t = HB2M / dx ** 2, { E, V: v } = lowest(V.map(u => u + 2 * t), new Float64Array(n - 1).fill(-t), k), s = 1 / Math.sqrt(dx)
  return { x, V, dx, E, psi: v.map(q => q.map(y => y * s)) }
}
/** Mean place, spread of place and spread of momentum (in units of ħ per nanometre) of a wave given by its real and imaginary parts. */
export function spreads(re: ArrayLike<number>, im: ArrayLike<number>, x: ArrayLike<number>, dx: number) {
  let N = 0, m = 0, q = 0, p = 0, k = 0; const n = x.length
  for (let i = 0; i < n; i++) { const w = re[i] ** 2 + im[i] ** 2; N += w; m += w * x[i]; q += w * x[i] ** 2; const a = i ? re[i - 1] : 0, b = i ? im[i - 1] : 0, c = i < n - 1 ? re[i + 1] : 0, d = i < n - 1 ? im[i + 1] : 0, dr = (c - a) / 2, di = (d - b) / 2; p += (re[i] * di - im[i] * dr) / dx; k += ((re[i] - a) ** 2 + (im[i] - b) ** 2) / dx ** 2 }
  k += (re[n - 1] ** 2 + im[n - 1] ** 2) / dx ** 2
  m /= N; p /= N; return { mean: m, dx: Math.sqrt(Math.max(0, q / N - m * m)), k: p, dk: Math.sqrt(Math.max(0, k / N - p * p)) }
}
/** A free packet of waves at time t (femtoseconds): starts at x0 with spread s (nm) and wavenumber k (1/nm). Real and imaginary part at x. */
export function packet(x: number, t: number, s: number, k: number, x0 = 0): [number, number] {
  const w = HB2M / HBAR_EVFS /* ħ/2m in nm²/fs */, tau = (w * t) / (s * s), D = 1 + tau * tau, y = x - x0 - 2 * w * k * t, A = (2 * Math.PI * s * s * D) ** -0.25 * Math.exp((-y * y) / (4 * s * s * D)), f = k * (x - x0) - w * k * k * t + (tau * y * y) / (4 * s * s * D) - Math.atan(tau) / 2
  return [A * Math.cos(f), A * Math.sin(f)]
}
export const packetSpread = (t: number, s: number) => s * Math.sqrt(1 + ((HB2M / HBAR_EVFS) * t / (s * s)) ** 2)
export const nmOf = (eV: number) => 1239.841984 / eV
