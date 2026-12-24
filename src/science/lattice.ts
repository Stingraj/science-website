import { rng, type Rng } from './rng'
/** Two-dimensional Ising model with checkerboard Metropolis updates (J = k_B = 1, zero or finite field). */
export class Ising {
  n: number; s: Int8Array; R: Rng; sweeps = 0
  constructor(n: number, seed = 1, hot = true) { this.n = n; this.R = rng(seed); this.s = Int8Array.from({ length: n * n }, () => (hot ? (this.R() < 0.5 ? -1 : 1) : 1)) }
  sweep(T: number, h = 0) {
    const { n, s, R } = this
    for (let c = 0; c < 2; c++) for (let y = 0; y < n; y++) for (let x = (y + c) & 1; x < n; x += 2) {
      const k = y * n + x, nb = s[y * n + (x + 1) % n] + s[y * n + (x + n - 1) % n] + s[((y + 1) % n) * n + x] + s[((y + n - 1) % n) * n + x], dE = 2 * s[k] * (nb + h)
      if (dE <= 0 || R() < Math.exp(-dE / T)) s[k] = -s[k] as -1 | 1
    }
    this.sweeps++
  }
  magnetisation() { let m = 0; for (const v of this.s) m += v; return m / this.s.length }
  energy(h = 0) { const { n, s } = this; let e = 0; for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { const k = y * n + x; e -= s[k] * (s[y * n + (x + 1) % n] + s[((y + 1) % n) * n + x] + h) } return e / s.length }
}
export const ISING_TC = 2 / Math.log(1 + Math.SQRT2)
/** Onsager–Yang spontaneous magnetisation. */
export const onsagerM = (T: number) => (T >= ISING_TC ? 0 : (1 - Math.sinh(2 / T) ** -4) ** 0.125)

/** Gray–Scott reaction–diffusion on a periodic grid, explicit Euler with a nine-point Laplacian. */
export class GrayScott {
  n: number; u: Float32Array; v: Float32Array; private a: Float32Array; private b: Float32Array; steps = 0
  constructor(n: number, seed = 1) { this.n = n; const N = n * n; this.u = new Float32Array(N).fill(1); this.v = new Float32Array(N); this.a = new Float32Array(N); this.b = new Float32Array(N); this.seed(seed) }
  seed(seed: number, blobs = 14) { const R = rng(seed), { n } = this; this.u.fill(1); this.v.fill(0); for (let i = 0; i < blobs; i++) this.poke(R.int(n), R.int(n), 5); this.steps = 0 }
  poke(cx: number, cy: number, r: number) { const { n } = this; for (let y = -r; y <= r; y++) for (let x = -r; x <= r; x++) if (x * x + y * y <= r * r) { const k = ((cy + y + n) % n) * n + ((cx + x + n) % n); this.u[k] = 0.5; this.v[k] = 0.25 } }
  step(F: number, K: number, Du = 1.0, Dv = 0.5) {
    const { n, u, v, a, b } = this
    for (let y = 0; y < n; y++) { const yu = ((y + n - 1) % n) * n, yd = ((y + 1) % n) * n, yy = y * n
      for (let x = 0; x < n; x++) { const l = x ? x - 1 : n - 1, r = x === n - 1 ? 0 : x + 1, k = yy + x, U = u[k], V = v[k], w = U * V * V
        const Lu = 0.2 * (u[yy + l] + u[yy + r] + u[yu + x] + u[yd + x]) + 0.05 * (u[yu + l] + u[yu + r] + u[yd + l] + u[yd + r]) - U, Lv = 0.2 * (v[yy + l] + v[yy + r] + v[yu + x] + v[yd + x]) + 0.05 * (v[yu + l] + v[yu + r] + v[yd + l] + v[yd + r]) - V
        a[k] = U + Du * Lu - w + F * (1 - U); b[k] = V + Dv * Lv + w - (F + K) * V } }
    this.u = a; this.v = b; this.a = u; this.b = v; this.steps++
  }
}
