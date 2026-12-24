/** Hodgkin and Huxley's squid axon (1952) as a chain of compartments. Voltages in mV, times in ms, lengths in cm, conductances in mS/cm². */
export const HH = { C: 1, gNa: 120, gK: 36, gL: 0.3, ENa: 50, EK: -77, EL: -54.387, Ri: 0.0354 /* kΩ cm */, rest: -65, T0: 6.3 }
const vtrap = (x: number, y: number) => (Math.abs(x / y) < 1e-6 ? y * (1 - x / y / 2) : x / (Math.exp(x / y) - 1))
export const rates = (V: number) => ({ am: 0.1 * vtrap(-(V + 40), 10), bm: 4 * Math.exp(-(V + 65) / 18), ah: 0.07 * Math.exp(-(V + 65) / 20), bh: 1 / (1 + Math.exp(-(V + 35) / 10)), an: 0.01 * vtrap(-(V + 55), 10), bn: 0.125 * Math.exp(-(V + 65) / 80) })
export interface NerveOptions { d: number /* µm */; T: number; wrapped: boolean; na?: number; k?: number; L?: number /* mm */; n?: number }
export class Axon {
  n: number; V: Float64Array; m: Float64Array; h: Float64Array; q: Float64Array; x: Float64Array; node: Uint8Array; t = 0; L: number; I: Float64Array
  private area: Float64Array; private cap: Float64Array; private dens: Float64Array; private leak: Float64Array; private ga: Float64Array; private a: Float64Array; private b: Float64Array; private phi: number; na = 1; k = 1; iNa: Float64Array; iK: Float64Array; private up: Uint8Array; private who: Int32Array; private first = new Map<number, number>(); private last = { who: -1, v: NaN }; private pushes = 0; private fired = 0; private e1: number; private e2: number
  constructor(o: NerveOptions) {
    const d = o.d * 1e-4, seg: number[] = [], kind: number[] = []
    if (o.wrapped) { // nodes of Ranvier 1 µm long, 100 fibre diameters apart, with ten times the usual density of channels
      const gap = 100 * d, parts = 9, nodes = 34; for (let i = 0; i < nodes; i++) { seg.push(1e-4); kind.push(1); if (i < nodes - 1) for (let j = 0; j < parts; j++) { seg.push(gap / parts); kind.push(0) } }
    } else { const n = o.n ?? 420, L = (o.L ?? 80) / 10; for (let i = 0; i < n; i++) { seg.push(L / n); kind.push(1) } }
    const n = (this.n = seg.length), z = () => new Float64Array(n); this.V = z().fill(HH.rest); this.m = z(); this.h = z(); this.q = z(); this.x = z(); this.I = z(); this.area = z(); this.cap = z(); this.dens = z(); this.leak = z(); this.ga = z(); this.a = z(); this.b = z(); this.iNa = z(); this.iK = z(); this.up = new Uint8Array(n); this.who = new Int32Array(n).fill(-1); this.node = Uint8Array.from(kind); this.phi = 3 ** ((o.T - HH.T0) / 10); this.na = o.na ?? 1; this.k = o.k ?? 1
    let s = 0; for (let i = 0; i < n; i++) { this.x[i] = (s + seg[i] / 2) * 10; s += seg[i]; const A = Math.PI * d * seg[i], w = o.wrapped; this.area[i] = A; this.cap[i] = HH.C * A * (w && !kind[i] ? 1 / 150 : 1); this.dens[i] = A * (w ? (kind[i] ? 10 : 0) : 1); this.leak[i] = A * HH.gL * (w && !kind[i] ? 1 / 150 : w ? 10 : 1) }
    this.L = s * 10; for (let i = 0; i < n - 1; i++) this.ga[i] = (Math.PI * d * d) / 4 / (HH.Ri * 0.5 * (seg[i] + seg[i + 1]))
    const at = (f: number) => { let k = 0; for (let i = 0; i < n; i++) if (kind[i] && this.x[i] <= f * this.L) k = i; return k }; this.e1 = at(0.3); this.e2 = at(0.7)
    const r = rates(HH.rest); this.m.fill(r.am / (r.am + r.bm)); this.h.fill(r.ah / (r.ah + r.bh)); this.q.fill(r.an / (r.an + r.bn))
  }
  /** Current per area pushed into the first part of the axon, µA/cm². */
  push(amount: number, share = 0.02) { for (let i = 0; i < this.n; i++) this.I[i] = this.x[i] < this.L * share || i === 0 ? amount * this.area[i] * (this.dens[i] / this.area[i] || 0) : 0 }
  step(dt: number) {
    const { n, V, m, h, q, ga, cap, a, b } = this, f = -dt * this.phi
    for (let i = 0; i < n; i++) if (this.dens[i]) { const r = rates(V[i]); let s = r.am + r.bm; m[i] += (r.am / s - m[i]) * (1 - Math.exp(f * s)); s = r.ah + r.bh; h[i] += (r.ah / s - h[i]) * (1 - Math.exp(f * s)); s = r.an + r.bn; q[i] += (r.an / s - q[i]) * (1 - Math.exp(f * s)) }
    for (let i = 0; i < n; i++) { // implicit in voltage, solved with the Thomas algorithm
      const gN = HH.gNa * this.na * this.dens[i] * m[i] ** 3 * h[i], gK = HH.gK * this.k * this.dens[i] * q[i] ** 4, l = i ? ga[i - 1] : 0, r = i < n - 1 ? ga[i] : 0, c = cap[i] / dt; this.iNa[i] = gN * (V[i] - HH.ENa); this.iK[i] = gK * (V[i] - HH.EK)
      let D = c + gN + gK + this.leak[i] + l + r, R = c * V[i] + gN * HH.ENa + gK * HH.EK + this.leak[i] * HH.EL + this.I[i]; if (i) { D -= l * a[i - 1]; R += l * b[i - 1] } a[i] = r / D; b[i] = R / D
    }
    for (let i = n - 1; i >= 0; i--) V[i] = b[i] + (i < n - 1 ? a[i] * V[i + 1] : 0); this.t += dt
    for (let i = 0, was = -1; i < n; i++) if (this.node[i]) { if (V[i] < -40) this.up[i] = 0; else if (V[i] > -20 && !this.up[i]) { this.up[i] = 1; this.pass(i, was < 0 || this.x[i] < this.L * 0.02 ? this.pushes : this.who[was]) } was = i }
  }
  /* Every impulse carries the number of the push that started it, handed on from place to place, so that two of them on one fibre are never mixed up. */
  private pass(i: number, who: number) { this.who[i] = who; if (i === this.e1) this.first.set(who, this.t); else if (i === this.e2 && this.first.has(who)) { this.last = { who, v: (this.x[i] - this.x[this.e1]) / (this.t - this.first.get(who)!) }; this.first.delete(who) } }
  /** Count a new push. */
  pulse() { this.pushes++; this.fired = this.t }
  /** What became of the latest push. An impulse that shows nowhere after the time of grace (ms) is lost. */
  state(grace: number): 'waiting' | 'carried' | 'lost' { if (this.last.who === this.pushes) return 'carried'; if (!this.pushes || this.t < this.fired + grace) return 'waiting'; for (let i = 0; i < this.n; i++) if (this.node[i] && this.who[i] === this.pushes && this.V[i] > -40) return 'waiting'; return 'lost' }
  /** Speed of the latest impulse that passed 30% and 70% of the way, m/s. NaN until one has. */
  speed() { return this.last.v }
}
