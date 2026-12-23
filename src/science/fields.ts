import type { Rng } from './rng'
/** A springy sheet: φ'' = ∇²φ − m²φ on a square grid. With m = 0 every wave runs at speed 1; with m > 0 long waves are slow and a poke leaves the middle ringing. */
export class Sheet {
  readonly n: number; readonly dx: number; m = 0; a: Float32Array; private b: Float32Array; t = 0; readonly dt: number; private edge: Float32Array
  constructor(n: number, size: number) { this.n = n; this.dx = size / n; this.dt = this.dx * 0.5; this.a = new Float32Array(n * n); this.b = new Float32Array(n * n); const w = Math.round(n * 0.12); this.edge = Float32Array.from({ length: n }, (_, i) => { const d = Math.max(w - i, i - (n - 1 - w), 0) / w; return 1 - 0.09 * d * d }) }
  clear() { this.a.fill(0); this.b.fill(0); this.t = 0 }
  /** Push the sheet up in a round spot. */
  poke(x: number, y: number, s: number, h: number) { const { n, dx } = this; for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { const g = h * Math.exp(-(((i - n / 2) * dx - x) ** 2 + ((j - n / 2) * dx - y) ** 2) / (2 * s * s)); this.a[j * n + i] += g; this.b[j * n + i] += g } }
  /** A travelling group of waves with wavenumber k along x. */
  group(x: number, s: number, k: number, h: number) { const { n, dx, dt } = this, w = Math.sqrt(k * k + this.m * this.m), v = k / w; for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { const X = (i - n / 2) * dx, Y = (j - n / 2) * dx, f = (t: number) => h * Math.exp(-((X - x - v * t) ** 2 + Y * Y) / (2 * s * s)) * Math.cos(k * (X - x) - w * t); this.a[j * n + i] += f(0); this.b[j * n + i] += f(-dt) } }
  step() { const { n, a, b, edge } = this, c = (this.dt / this.dx) ** 2, mm = (this.m * this.dt) ** 2; for (let j = 1; j < n - 1; j++) for (let i = 1; i < n - 1; i++) { const k = j * n + i, q = a[k]; b[k] = (2 * q - b[k] + c * (a[k - 1] + a[k + 1] + a[k - n] + a[k + n] - 4 * q) - mm * q) } this.a = b; this.b = a; for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { const f = edge[i] * edge[j]; if (f < 1) { this.a[j * n + i] *= f; this.b[j * n + i] *= f } } this.t += this.dt }
}
/** Speed of the group of waves with wavenumber k, in units of the speed of light. */
export const groupSpeed = (k: number, m: number) => k / Math.sqrt(k * k + m * m)
/** Reach of a force whose carrier has this mass (in GeV), in femtometres. */
export const reachFm = (GeV: number) => 0.1973269804 / GeV
/** Strength of the pull at distance r, compared with that of a carrier without mass. */
export const weaker = (r: number, reach: number) => (Number.isFinite(reach) ? (1 + r / reach) * Math.exp(-r / reach) : 1)
/** The field in its lowest state on a grid, taken as one random picture: every wave with its own random height, of spread √(1/2ω). */
export class Vacuum {
  private k: { x: number; y: number; w: number; a: number; b: number }[] = []; readonly L: number
  constructor(L: number, most: number, m: number, R: Rng) { this.L = L; for (let i = -most; i <= most; i++) for (let j = 0; j <= most; j++) { if ((j === 0 && i <= 0) || i * i + j * j > most * most) continue; const x = (2 * Math.PI * i) / L, y = (2 * Math.PI * j) / L, w = Math.sqrt(x * x + y * y + m * m), s = Math.sqrt(1 / w) / L; this.k.push({ x, y, w, a: s * R.normal(), b: s * R.normal() }) } }
  get waves() { return this.k.length }
  /** Mean square height, summed over all waves: grows without limit when shorter and shorter waves are let in. */
  static square(L: number, most: number, m: number) { let s = 0; for (let i = -most; i <= most; i++) for (let j = 0; j <= most; j++) { if ((j === 0 && i <= 0) || i * i + j * j > most * most) continue; const w = Math.sqrt(((2 * Math.PI) / L) ** 2 * (i * i + j * j) + m * m); s += 1 / (w * L * L) } return s }
  fill(out: Float32Array, n: number, t: number) { out.fill(0); const { L } = this, cx = new Float64Array(n), sx = new Float64Array(n); for (const q of this.k) { const c = q.a * Math.cos(q.w * t) + q.b * Math.sin(q.w * t), s = q.b * Math.cos(q.w * t) - q.a * Math.sin(q.w * t); for (let i = 0; i < n; i++) { const p = q.x * (i / n - 0.5) * L; cx[i] = Math.cos(p); sx[i] = Math.sin(p) } for (let j = 0; j < n; j++) { const p = q.y * (j / n - 0.5) * L, cy = Math.cos(p), sy = Math.sin(p), A = c * cy + s * sy, B = s * cy - c * sy; for (let i = 0; i < n; i++) out[j * n + i] += A * cx[i] + B * sx[i] } } }
}
/** Inverse strength of the three forces at energy Q (GeV): one-loop formula with all known particles, starting from the measured values at the mass of the Z. Valid above that mass. */
export const MZ = 91.188, START = [59.02, 29.58, 1 / 0.118], SLOPE = [41 / 10, -19 / 6, -7]
export const inverse = (i: number, Q: number) => START[i] - (SLOPE[i] / (2 * Math.PI)) * Math.log(Q / MZ)
/** The hat: energy of the Higgs field at height h, with temperature x in units of the turning point. The bottom of the brim lies at 1 for x = 0. */
export const brim = (x: number) => Math.sqrt(Math.max(0, 1 - x * x))
export const hat = (h: number, x: number) => 0.25 * h ** 4 - 0.5 * (1 - x * x) * h * h
export const V0 = 246.22 /* GeV */, MH = 125.2
/** Energy of compasses on a grid, each compared with its right and lower neighbour by way of the link between them. */
export function strainOf(th: Float64Array, ax: Float64Array, ay: Float64Array, n: number) { let e = 0; for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { const k = j * n + i; if (i < n - 1) e += 1 - Math.cos(th[k + 1] - th[k] - ax[k]); if (j < n - 1) e += 1 - Math.cos(th[k + n] - th[k] - ay[k]) } return e }
/** Turn every compass by its own angle and let the links make up for it. */
export function regauge(th: Float64Array, ax: Float64Array, ay: Float64Array, n: number, by: (k: number) => number, links: boolean) { const g = Float64Array.from(th, (_, k) => by(k)); for (let k = 0; k < th.length; k++) th[k] += g[k]; if (links) for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { const k = j * n + i; if (i < n - 1) ax[k] += g[k + 1] - g[k]; if (j < n - 1) ay[k] += g[k + n] - g[k] } }
/** What cannot be turned away: the sum of the links round one square. */
export const twist = (ax: Float64Array, ay: Float64Array, n: number, i: number, j: number) => { const k = j * n + i; return ax[k] + ay[k + 1] - ax[k + n] - ay[k] }
