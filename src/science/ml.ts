import { rng, type Rng } from './rng'
/** Fully connected network with tanh or ReLU hidden layers and a sigmoid output, trained by Adam on binary cross-entropy. */
export class MLP {
  sizes: number[]; W: Float64Array[] = []; B: Float64Array[] = []; private m: Float64Array[] = []; private v: Float64Array[] = []; private t = 0; act: 'tanh' | 'relu'; private A: Float64Array[]; R: Rng
  constructor(sizes: number[], act: 'tanh' | 'relu' = 'tanh', seed = 1) {
    this.sizes = sizes; this.act = act; this.R = rng(seed); this.A = sizes.map(n => new Float64Array(n))
    for (let l = 1; l < sizes.length; l++) { const a = sizes[l - 1], b = sizes[l], s = Math.sqrt((act === 'relu' ? 2 : 1) / a); this.W.push(Float64Array.from({ length: a * b }, () => this.R.normal() * s)); this.B.push(new Float64Array(b)) }
    for (const p of [...this.W, ...this.B]) { this.m.push(new Float64Array(p.length)); this.v.push(new Float64Array(p.length)) }
  }
  get parameters() { return [...this.W, ...this.B].reduce((s, p) => s + p.length, 0) }
  forward(x: ArrayLike<number>) {
    const { sizes, W, B, A, act } = this; for (let i = 0; i < sizes[0]; i++) A[0][i] = x[i]
    for (let l = 1; l < sizes.length; l++) { const a = A[l - 1], o = A[l], w = W[l - 1], last = l === sizes.length - 1; for (let j = 0; j < o.length; j++) { let s = B[l - 1][j]; for (let i = 0; i < a.length; i++) s += w[j * a.length + i] * a[i]; o[j] = last ? 1 / (1 + Math.exp(-s)) : act === 'tanh' ? Math.tanh(s) : Math.max(0, s) } }
    return A[A.length - 1][0]
  }
  /** Activation of hidden unit j in layer l after the last forward pass. */
  unit(l: number, j: number) { return this.A[l][j] }
  gradient(X: number[][], y: number[], idx: number[], l2 = 0) {
    const { sizes, W, B, A, act } = this, gW = W.map(w => new Float64Array(w.length)), gB = B.map(b => new Float64Array(b.length)); let loss = 0
    for (const k of idx) {
      const p = this.forward(X[k]); loss -= y[k] ? Math.log(p + 1e-12) : Math.log(1 - p + 1e-12)
      let d = new Float64Array([p - y[k]])
      for (let l = sizes.length - 1; l >= 1; l--) { const a = A[l - 1], w = W[l - 1], n = a.length, pd = new Float64Array(n); for (let j = 0; j < d.length; j++) { gB[l - 1][j] += d[j]; for (let i = 0; i < n; i++) { gW[l - 1][j * n + i] += d[j] * a[i]; pd[i] += d[j] * w[j * n + i] } } if (l > 1) for (let i = 0; i < n; i++) pd[i] *= act === 'tanh' ? 1 - a[i] * a[i] : a[i] > 0 ? 1 : 0; d = pd }
    }
    const s = 1 / idx.length; for (const g of [...gW, ...gB]) for (let i = 0; i < g.length; i++) g[i] *= s
    if (l2) gW.forEach((g, l) => { for (let i = 0; i < g.length; i++) g[i] += l2 * W[l][i] })
    return { gW, gB, loss: loss * s }
  }
  trainBatch(X: number[][], y: number[], idx: number[], lr: number, l2 = 0) {
    const { gW, gB, loss } = this.gradient(X, y, idx, l2), ps = [...this.W, ...this.B], gs = [...gW, ...gB]; this.t++
    const c1 = 1 - 0.9 ** this.t, c2 = 1 - 0.999 ** this.t
    ps.forEach((p, q) => { const g = gs[q], m = this.m[q], v = this.v[q]; for (let i = 0; i < p.length; i++) { m[i] = 0.9 * m[i] + 0.1 * g[i]; v[i] = 0.999 * v[i] + 0.001 * g[i] * g[i]; p[i] -= (lr * m[i]) / c1 / (Math.sqrt(v[i] / c2) + 1e-8) } })
    return loss
  }
}
export function evaluate(net: { forward(x: ArrayLike<number>): number }, X: number[][], y: number[]) {
  let tp = 0, tn = 0, fp = 0, fn = 0, loss = 0; const s: [number, number][] = []
  X.forEach((x, i) => { const p = net.forward(x); s.push([p, y[i]]); loss -= y[i] ? Math.log(p + 1e-12) : Math.log(1 - p + 1e-12); if (p >= 0.5) y[i] ? tp++ : fp++; else y[i] ? fn++ : tn++ })
  s.sort((a, b) => b[0] - a[0]); const P = tp + fn, N = tn + fp; let a = 0, b = 0, auc = 0; const roc: [number, number][] = [[0, 0]]; for (const [, t] of s) { if (t) a++; else { b++; auc += a } roc.push([b / (N || 1), a / (P || 1)]) }
  return { tp, tn, fp, fn, loss: loss / (y.length || 1), accuracy: (tp + tn) / (y.length || 1), precision: tp / (tp + fp || 1), recall: tp / (P || 1), auc: auc / (P * N || 1), roc }
}
export const datasets: Record<string, { name: string; make: (n: number, noise: number, R: Rng) => { X: number[][]; y: number[] } }> = {
  moons: { name: 'Two moons', make: (n, s, R) => gen(n, i => { const c = i % 2, t = R() * Math.PI; return [[(c ? 1 - Math.cos(t) : Math.cos(t)) * 1.2 - 0.6 + R.normal() * s, (c ? 0.4 - Math.sin(t) : Math.sin(t) - 0.1) * 1.2 + R.normal() * s], c] }) },
  spiral: { name: 'Spirals', make: (n, s, R) => gen(n, i => { const c = i % 2, r = Math.sqrt(R()) * 1.9, t = r * 2.6 + c * Math.PI; return [[r * Math.cos(t) + R.normal() * s * 0.6, r * Math.sin(t) + R.normal() * s * 0.6], c] }) },
  rings: { name: 'Rings', make: (n, s, R) => gen(n, i => { const c = i % 2, r = (c ? 1.6 : 0.7) + R.normal() * s, t = R() * 2 * Math.PI; return [[r * Math.cos(t), r * Math.sin(t)], c] }) },
  xor: { name: 'Exclusive or', make: (n, s, R) => gen(n, () => { const x = R() * 3.6 - 1.8, y = R() * 3.6 - 1.8; return [[x + R.normal() * s * 0.6, y + R.normal() * s * 0.6], x * y > 0 ? 1 : 0] }) },
  linear: { name: 'Linear', make: (n, s, R) => gen(n, i => { const c = i % 2; return [[(c ? 0.8 : -0.8) + R.normal() * (0.35 + s), (c ? 0.5 : -0.5) + R.normal() * (0.35 + s)], c] }) },
}
function gen(n: number, f: (i: number) => [number[], number]) { const X: number[][] = [], y: number[] = []; for (let i = 0; i < n; i++) { const [x, c] = f(i); X.push(x); y.push(c) } return { X, y } }
/** Lloyd's k-means with k-means++ seeding. */
export function kmeans(X: number[][], k: number, R: Rng, iters = 100) {
  const d2 = (a: number[], b: number[]) => a.reduce((s, v, i) => s + (v - b[i]) ** 2, 0), C = [[...X[R.int(X.length)]]]
  while (C.length < k) { const w = X.map(x => Math.min(...C.map(c => d2(x, c)))); let u = R() * w.reduce((a, b) => a + b, 0), i = 0; while ((u -= w[i]) > 0 && i < X.length - 1) i++; C.push([...X[i]]) }
  let lab = new Array(X.length).fill(0), inertia = Infinity
  for (let t = 0; t < iters; t++) { let s = 0; lab = X.map(x => { let b = 0, bd = Infinity; C.forEach((c, j) => { const d = d2(x, c); if (d < bd) { bd = d; b = j } }); s += bd; return b }); C.forEach((c, j) => { const m = X.filter((_, i) => lab[i] === j); if (m.length) c.forEach((_, d) => { c[d] = m.reduce((a, x) => a + x[d], 0) / m.length }) }); if (inertia - s < 1e-9) break; inertia = s }
  return { centroids: C, labels: lab as number[], inertia }
}
/** Principal components of standardised columns. */
export { eigSym } from './linalg'
