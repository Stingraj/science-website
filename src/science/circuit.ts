import { solve } from './linalg'
/** Transient circuit analysis by modified nodal analysis. Trapezoidal companion models for L and C, damped Newton iteration for diodes and lamps. SI units. */
export type Kind = 'wire' | 'resistor' | 'lamp' | 'capacitor' | 'inductor' | 'battery' | 'ac' | 'switch' | 'diode' | 'led'
export interface Part { id: string; kind: Kind; a: [number, number]; b: [number, number]; value: number; freq?: number; closed?: boolean; v?: number; i?: number; heat?: number }
export const KINDS: Record<Kind, { name: string; unit: string; value: number; min: number; max: number }> = {
  wire: { name: 'Wire', unit: '', value: 0, min: 0, max: 0 }, resistor: { name: 'Resistor', unit: 'Ω', value: 100, min: 0.1, max: 1e6 }, lamp: { name: 'Lamp', unit: 'Ω when hot', value: 30, min: 1, max: 1000 }, capacitor: { name: 'Capacitor', unit: 'F', value: 1e-3, min: 1e-9, max: 0.1 }, inductor: { name: 'Coil', unit: 'H', value: 0.5, min: 1e-6, max: 10 },
  battery: { name: 'Battery', unit: 'V', value: 9, min: 0.1, max: 48 }, ac: { name: 'Alternating source', unit: 'V peak', value: 9, min: 0.1, max: 48 }, switch: { name: 'Switch', unit: '', value: 0, min: 0, max: 0 }, diode: { name: 'Diode', unit: '', value: 0, min: 0, max: 0 }, led: { name: 'LED', unit: '', value: 0, min: 0, max: 0 },
}
const VT = 0.02585, RW = 1e-3, ROFF = 1e9
const D = { diode: { is: 1e-12, n: 1 }, led: { is: 1e-18, n: 1.9 } }
export class Circuit {
  parts: Part[]; n = 0; t = 0; node: [number, number][] = []; error: string | null = null; V = new Float64Array(0); iterations = 0
  constructor(parts: Part[]) {
    this.parts = parts; const id = new Map<string, number>(), key = (p: [number, number]) => `${p[0]},${p[1]}`, up: number[] = [], find = (x: number): number => (up[x] === x ? x : (up[x] = find(up[x])))
    const at = (p: [number, number]) => { const k = key(p); let v = id.get(k); if (v === undefined) { v = up.length; up.push(v); id.set(k, v) } return v }
    this.node = parts.map(p => [at(p.a), at(p.b)]); this.node.forEach(([a, b]) => { up[find(a)] = find(b) })
    this.n = up.length; this.V = new Float64Array(this.n); this.roots = [...new Set(up.map((_, i) => find(i)))]; for (const p of parts) { p.v ??= 0; p.i ??= 0; p.heat ??= 0 }
  }
  /** One reference node for each separate island. */
  private roots: number[] = []
  static source(p: Part, t: number) { return p.kind === 'ac' ? p.value * Math.sin(2 * Math.PI * (p.freq ?? 1) * t) : p.value }
  /** Lamp filament: cold resistance about one twelfth of the hot value, rising with temperature. */
  static lampR(p: Part) { return p.value * (1 / 12 + (11 / 12) * Math.min(1, p.heat ?? 0)) }
  step(h: number) {
    const { n, parts, node } = this, t = this.t + h, G = new Float64Array(n * n), I = new Float64Array(n); let x = Float64Array.from(this.V)
    const stamp = (A: Float64Array, a: number, b: number, g: number) => { A[a * n + a] += g; A[b * n + b] += g; A[a * n + b] -= g; A[b * n + a] -= g }, push = (r: Float64Array, a: number, b: number, i: number) => { r[a] -= i; r[b] += i }
    parts.forEach((p, k) => { const [a, b] = node[k]; if (a === b) return
      if (p.kind === 'wire') stamp(G, a, b, 1 / RW); else if (p.kind === 'switch') stamp(G, a, b, 1 / (p.closed ? RW : ROFF)); else if (p.kind === 'resistor') stamp(G, a, b, 1 / Math.max(RW, p.value)); else if (p.kind === 'lamp') stamp(G, a, b, 1 / Circuit.lampR(p))
      else if (p.kind === 'battery' || p.kind === 'ac') { const g = 20, v = Circuit.source(p, t); stamp(G, a, b, g); push(I, a, b, g * v) } // 50 mΩ internal resistance; b is the positive terminal
      else if (p.kind === 'capacitor') { const g = (2 * p.value) / h; stamp(G, a, b, g); push(I, a, b, -(g * p.v! + p.i!)) } else if (p.kind === 'inductor') { const g = h / (2 * p.value); stamp(G, a, b, g); push(I, a, b, p.i! + g * p.v!) } })
    for (const r of this.roots) G[r * n + r] += 1e3
    const nl = parts.some(p => p.kind === 'diode' || p.kind === 'led'); this.iterations = 0
    for (let it = 0; it < (nl ? 60 : 1); it++) { const A = Float64Array.from(G), r = Float64Array.from(I); if (nl) parts.forEach((p, k) => { if (p.kind !== 'diode' && p.kind !== 'led') return; const { is, n: nf } = D[p.kind], [a, b] = node[k], vt = VT * nf, vc = vt * Math.log(vt / (Math.SQRT2 * is)); let v = x[a] - x[b]; const old = p.heat!; if (v > vc && Math.abs(v - old) > 2 * vt) v = old > 0 ? (1 + (v - old) / vt > 0 ? old + vt * Math.log(1 + (v - old) / vt) : vc) : vt * Math.log(Math.max(v / vt, 1e-9)); p.heat = v; const ex = Math.exp(Math.max(-60, v / vt)), g = (is / vt) * ex + 1e-10, i = is * (ex - 1) + 1e-10 * v; stamp(A, a, b, g); push(r, a, b, i - g * v) })
      const y = solve(A, r, n); let d = 0; for (let k = 0; k < n; k++) d = Math.max(d, Math.abs(y[k] - x[k])); x = y; this.iterations++; if (nl && d < 1e-7) break }
    if (!x.every(Number.isFinite)) { this.error = 'The circuit has no solution with these values.'; return } this.error = null; this.V = x; this.t = t
    parts.forEach((p, k) => { const [a, b] = node[k], v = x[a] - x[b]
      if (p.kind === 'capacitor') p.i = ((2 * p.value) / h) * (v - p.v!) - p.i!; else if (p.kind === 'inductor') p.i = p.i! + (h / (2 * p.value)) * (v + p.v!); else if (p.kind === 'battery' || p.kind === 'ac') p.i = 20 * (v + Circuit.source(p, t)); else if (p.kind === 'diode' || p.kind === 'led') { const q = D[p.kind]; p.i = q.is * (Math.exp(Math.max(-60, v / (VT * q.n))) - 1) + 1e-10 * v } else p.i = v / (p.kind === 'wire' ? RW : p.kind === 'switch' ? (p.closed ? RW : ROFF) : p.kind === 'lamp' ? Circuit.lampR(p) : Math.max(RW, p.value))
      if (p.kind === 'lamp') { const P = v * p.i!, rated = 81 / p.value; p.heat = Math.max(0, p.heat! + (h / 0.06) * (P / rated - Math.min(1.6, p.heat!) ** 2.2)) } p.v = v })
  }
}
