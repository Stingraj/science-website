/** Time-dependent Schrödinger equation in two dimensions: Strang-split Fourier propagation on a periodic grid. Units ħ = m = 1. */
export function fft(re: Float64Array, im: Float64Array, off: number, stride: number, n: number, inv: boolean, cos: Float64Array, sin: Float64Array) {
  for (let i = 1, j = 0; i < n; i++) { let b = n >> 1; for (; j & b; b >>= 1) j ^= b; j ^= b; if (i < j) { const a = off + i * stride, c = off + j * stride; let t = re[a]; re[a] = re[c]; re[c] = t; t = im[a]; im[a] = im[c]; im[c] = t } }
  for (let len = 2; len <= n; len <<= 1) {
    const h = len >> 1, st = n / len
    for (let i = 0; i < n; i += len) for (let k = 0; k < h; k++) {
      const wr = cos[k * st], wi = inv ? sin[k * st] : -sin[k * st], a = off + (i + k) * stride, b = off + (i + k + h) * stride
      const xr = re[b] * wr - im[b] * wi, xi = re[b] * wi + im[b] * wr
      re[b] = re[a] - xr; im[b] = im[a] - xi; re[a] += xr; im[a] += xi
    }
  }
  if (inv) for (let i = 0; i < n; i++) { re[off + i * stride] /= n; im[off + i * stride] /= n }
}
export class Schrodinger2D {
  n: number; L: number; dx: number; re: Float64Array; im: Float64Array; V: Float64Array; t = 0; absorbed = 0
  private cos: Float64Array; private sin: Float64Array; private mask: Float64Array
  constructor(n: number, L: number, absorb = true) {
    this.n = n; this.L = L; this.dx = L / n; this.re = new Float64Array(n * n); this.im = new Float64Array(n * n); this.V = new Float64Array(n * n)
    this.cos = Float64Array.from({ length: n / 2 }, (_, i) => Math.cos((2 * Math.PI * i) / n)); this.sin = Float64Array.from({ length: n / 2 }, (_, i) => Math.sin((2 * Math.PI * i) / n))
    const w = Math.round(n * 0.1); this.mask = Float64Array.from({ length: n }, (_, i) => { const d = Math.max(w - i, i - (n - 1 - w), 0) / w; return absorb ? Math.cos((d * Math.PI) / 2) ** 0.125 : 1 })
  }
  packet(x0: number, y0: number, sx: number, sy: number, kx: number, ky: number) {
    const { n, dx } = this
    for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { const x = (i - n / 2) * dx, y = (j - n / 2) * dx, a = Math.exp(-((x - x0) ** 2) / (4 * sx * sx) - (y - y0) ** 2 / (4 * sy * sy)), p = kx * x + ky * y; this.re[j * n + i] = a * Math.cos(p); this.im[j * n + i] = a * Math.sin(p) }
    const s = 1 / Math.sqrt(this.norm()); for (let k = 0; k < n * n; k++) { this.re[k] *= s; this.im[k] *= s }
    this.t = 0; this.absorbed = 0
  }
  norm(from = 0, to = this.n) { let s = 0; const { n } = this; for (let j = 0; j < n; j++) for (let i = from; i < to; i++) { const k = j * n + i; s += this.re[k] ** 2 + this.im[k] ** 2 } return s * this.dx ** 2 }
  private phase(k: number, p: number) { const c = Math.cos(p), s = Math.sin(p), a = this.re[k], b = this.im[k]; this.re[k] = a * c - b * s; this.im[k] = a * s + b * c }
  step(dt: number) {
    const { n, re, im, V, L, cos, sin, mask } = this
    for (let k = 0; k < n * n; k++) if (V[k]) this.phase(k, (-V[k] * dt) / 2)
    for (let j = 0; j < n; j++) fft(re, im, j * n, 1, n, false, cos, sin)
    for (let i = 0; i < n; i++) fft(re, im, i, n, n, false, cos, sin)
    const q = (2 * Math.PI) / L
    for (let j = 0; j < n; j++) { const ky = q * (j < n / 2 ? j : j - n); for (let i = 0; i < n; i++) { const kx = q * (i < n / 2 ? i : i - n); this.phase(j * n + i, (-(kx * kx + ky * ky) * dt) / 2) } }
    for (let i = 0; i < n; i++) fft(re, im, i, n, n, true, cos, sin)
    for (let j = 0; j < n; j++) fft(re, im, j * n, 1, n, true, cos, sin)
    for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { const k = j * n + i; if (V[k]) this.phase(k, (-V[k] * dt) / 2); const m = mask[i] * mask[j]; if (m < 1) { re[k] *= m; im[k] *= m } }
    this.t += dt
  }
}
/** Transmission through a rectangular barrier of height V and width a at energy E (ħ = m = 1). */
export function barrierT(E: number, V: number, a: number) {
  if (E === V) return 1 / (1 + (V * a * a) / 2)
  if (E < V) { const k = Math.sqrt(2 * (V - E)); return 1 / (1 + (V * V * Math.sinh(k * a) ** 2) / (4 * E * (V - E))) }
  const k = Math.sqrt(2 * (E - V)); return 1 / (1 + (V * V * Math.sin(k * a) ** 2) / (4 * E * (E - V)))
}
