/** A population of individuals with two heritable traits on a landscape of fitness. Wright and Fisher’s model: each child picks a parent with a chance in proportion to fitness, and inherits its traits with a small random change. */
export type Land = 'one' | 'two' | 'ridge' | 'flat' | 'moving'
export const LANDS: [string, string][] = [['one', 'One hill'], ['two', 'A low hill and a high hill'], ['ridge', 'A winding ridge'], ['moving', 'A hill that moves'], ['flat', 'Flat: no selection']]
const G = (x: number, y: number, a: number, b: number, s: number) => Math.exp(-((x - a) ** 2 + (y - b) ** 2) / (2 * s * s))
/** Height of the landscape between 0 and 1 at traits x and y, which run from -1 to 1. */
export function height(l: Land, x: number, y: number, t = 0) { if (l === 'flat') return 0.5; if (l === 'one') return G(x, y, 0.45, -0.35, 0.5); if (l === 'two') return Math.max(0.58 * G(x, y, -0.45, 0.4, 0.27), G(x, y, 0.5, -0.4, 0.3)); if (l === 'moving') return G(x, y, 0.55 * Math.cos(t / 90), 0.55 * Math.sin(t / 90), 0.4); const c = 0.5 * Math.sin(2.6 * x); return Math.exp(-((y - c) ** 2) / 0.022) * (0.3 + 0.35 * (x + 1)) }
export class Population {
  n: number; x: Float64Array; y: Float64Array; line: Int32Array; gen = 0; land: Land; s: number; mu: number; private rnd: () => number; shift = 0; /** Change of the mean trait that selection alone predicts, from the Price equation, and the change that happened. */ price = 0; moved = 0
  constructor(n: number, land: Land, s: number, mu: number, at: [number, number], spread: number, rnd: () => number) { this.n = n; this.land = land; this.s = s; this.mu = mu; this.rnd = rnd; this.x = new Float64Array(n); this.y = new Float64Array(n); this.line = new Int32Array(n); for (let i = 0; i < n; i++) { this.x[i] = at[0] + spread * this.g(); this.y[i] = at[1] + spread * this.g(); this.line[i] = i } }
  private g() { return Math.sqrt(-2 * Math.log(1 - this.rnd())) * Math.cos(2 * Math.PI * this.rnd()) }
  fitness(i: number) { return Math.exp(this.s * height(this.land, this.x[i], this.y[i], this.gen)) }
  step() {
    const n = this.n, c = new Float64Array(n); let W = 0; for (let i = 0; i < n; i++) c[i] = W += this.fitness(i)
    const x = new Float64Array(n), y = new Float64Array(n), l = new Int32Array(n); let mx = 0, wx = 0; for (let i = 0; i < n; i++) { mx += this.x[i] / n; wx += (this.x[i] * (c[i] - (i ? c[i - 1] : 0))) / W } this.price = wx - mx
    for (let i = 0; i < n; i++) { const r = this.rnd() * W; let a = 0, b = n - 1; while (a < b) { const m = (a + b) >> 1; if (c[m] < r) a = m + 1; else b = m } const e = (v: number) => (v > 1 ? 2 - v : v < -1 ? -2 - v : v); x[i] = e(this.x[a] + this.mu * this.g()); y[i] = e(this.y[a] + this.mu * this.g()); l[i] = this.line[a] }
    this.moved = x.reduce((s, v) => s + v, 0) / n - mx; this.x = x; this.y = y; this.line = l; this.gen++
  }
  mean() { let h = 0, x = 0, y = 0; for (let i = 0; i < this.n; i++) { h += height(this.land, this.x[i], this.y[i], this.gen); x += this.x[i]; y += this.y[i] } const n = this.n; x /= n; y /= n; let v = 0; for (let i = 0; i < n; i++) v += (this.x[i] - x) ** 2 + (this.y[i] - y) ** 2; return { h: h / n, x, y, spread: Math.sqrt(v / n) } }
  /** How many of the first individuals still have descendants. */
  lines() { return new Set(this.line).size }
}
