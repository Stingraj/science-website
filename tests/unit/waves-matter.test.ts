import { describe, expect, it } from 'vitest'
import { FDTD } from '@/science/fdtd'
import { Schrodinger2D, barrierT } from '@/science/quantum'
import { HardGas, LJ, maxwellBoltzmann } from '@/science/md'
import { GrayScott, Ising, onsagerM } from '@/science/lattice'
import { SPH } from '@/science/sph'

describe('FDTD', () => {
  it('propagates at c and absorbs outgoing waves', () => {
    const f = new FDTD(200), c = 100, at = (r: number) => Math.abs(f.ez[c * 200 + c + r])
    let pk = 0, tp = 0; let e0 = 0
    for (let i = 0; i < 700; i++) { f.step((t, add) => add(c, c, t < 60 ? Math.exp(-((t - 24) ** 2) / 50) * Math.sin(0.5 * (t - 24)) : 0)); if (at(60) > pk) { pk = at(60); tp = f.t } if (i === 140) e0 = f.energy() }
    expect(tp).toBeGreaterThan(75); expect(tp).toBeLessThan(97); expect(f.energy() / e0).toBeLessThan(2e-3)
  })
})
describe('Quantum propagation', () => {
  it('conserves the norm and moves at the group velocity', () => {
    const q = new Schrodinger2D(128, 40, false); q.packet(-8, 0, 1.5, 1.5, 3, 0); for (let i = 0; i < 100; i++) q.step(0.02)
    expect(q.norm()).toBeCloseTo(1, 9); let x = 0; for (let j = 0; j < 128; j++) for (let i = 0; i < 128; i++) x += (i - 64) * q.dx * (q.re[j * 128 + i] ** 2 + q.im[j * 128 + i] ** 2) * q.dx ** 2
    expect(x).toBeCloseTo(-8 + 3 * 2, 2)
  })
  it('tunnels with the analytic transmission', () => {
    const q = new Schrodinger2D(256, 120, false), V = 2.2, a = 0.9375, k = 1.8; const w = Math.round(a / q.dx)
    for (let j = 0; j < 256; j++) for (let i = 128; i < 128 + w; i++) q.V[j * 256 + i] = V
    q.packet(-22, 0, 5, 8, k, 0); for (let i = 0; i < 620; i++) q.step(0.04)
    const T = q.norm(128 + w), th = barrierT((k * k) / 2, V, w * q.dx); console.log('barrier: numeric', T.toFixed(4), 'plane wave', th.toFixed(4)); expect(Math.abs(T - th)).toBeLessThan(0.025)
  })
})
describe('Molecular dynamics', () => {
  it('conserves energy for a Lennard-Jones liquid', () => { const s = new LJ(4, 0.8442, 0.9, 2); for (let i = 0; i < 300; i++) { s.step(0.004); if (i < 200) s.rescale(0.9, 0.1) } const E = s.U + s.kinetic(); for (let i = 0; i < 600; i++) s.step(0.002); expect(Math.abs((s.U + s.kinetic() - E) / s.n)).toBeLessThan(4e-3) })
  it('gives PV = NkT for a dilute gas and a Maxwell–Boltzmann speed distribution', () => {
    const g = new HardGas(1500, 1, [4, 4, 4], 0.02, 1, 5); let p = 0, n = 0; for (let i = 0; i < 4000; i++) { g.step(0.01); if (i > 1000 && i % 50 === 0) { p += g.pressure; n++ } }
    const Z = ((p / n) * g.volume()) / (g.n * g.temperature()); console.log('compressibility Z', Z.toFixed(3)); expect(Z).toBeGreaterThan(0.95); expect(Z).toBeLessThan(1.08)
    const mean = Array.from({ length: g.n }, (_, i) => Math.hypot(g.v[i * 3], g.v[i * 3 + 1], g.v[i * 3 + 2])).reduce((a, b) => a + b, 0) / g.n; expect(mean).toBeCloseTo(Math.sqrt(8 / Math.PI), 1)
    let s = 0; for (let v = 0; v < 10; v += 0.01) s += maxwellBoltzmann(v, 1, 1) * 0.01; expect(s).toBeCloseTo(1, 5)
  })
})
describe('Lattice models', () => {
  it('matches Onsager below the critical temperature and disorders above', () => { const a = new Ising(64, 3, false); let m = 0; for (let i = 0; i < 1500; i++) { a.sweep(2); if (i >= 300) m += Math.abs(a.magnetisation()) } expect(m / 1200).toBeCloseTo(onsagerM(2), 2); const b = new Ising(64, 4); let q = 0; for (let i = 0; i < 900; i++) { b.sweep(3.5); if (i > 300) q += Math.abs(b.magnetisation()) } expect(q / 600).toBeLessThan(0.08) })
  it('keeps Gray–Scott concentrations bounded and patterned', () => { const g = new GrayScott(96, 2); for (let i = 0; i < 3000; i++) g.step(0.037, 0.06); const v = Array.from(g.v); expect(Math.min(...v)).toBeGreaterThanOrEqual(-1e-6); expect(Math.max(...v)).toBeLessThan(1); expect(Math.max(...v) - Math.min(...v)).toBeGreaterThan(0.1) })
})
describe('SPH', () => {
  it('runs a dam break at a front speed bounded by 2√(gH) without losing particles', () => {
    const d = 0.05, H = 0.6, s = new SPH(d, [2, 1.2, 0.3], (x, y) => x < 0.4 && y < H); const dt = s.dtMax(); while (s.t < 0.35) s.step(dt)
    const fr = s.front(), v = (fr - 0.4) / 0.35; console.log('dam front speed', v.toFixed(2), 'limit', (2 * Math.sqrt(9.81 * H)).toFixed(2)); expect(v).toBeGreaterThan(1); expect(v).toBeLessThan(2 * Math.sqrt(9.81 * H)); expect(s.x.every(Number.isFinite)).toBe(true); expect(s.kinetic() + s.potential()).toBeLessThan(s.n * s.mass * 9.81 * H * 0.7)
  })
})
import { Circuit, type Part } from '@/science/circuit'
describe('Circuit solver', () => {
  const P = (kind: Part['kind'], a: [number, number], b: [number, number], value = 0, x: Partial<Part> = {}): Part => ({ id: kind + a + b, kind, a, b, value, ...x })
  it('charges a capacitor with the RC time constant', () => { const c = P('capacitor', [1, 0], [0, 0], 1e-3), s = new Circuit([P('battery', [0, 0], [0, 1], 9), P('resistor', [0, 1], [1, 0], 100), c]); for (let i = 0; i < 1000; i++) s.step(1e-4); expect(c.v! / 9).toBeCloseTo(1 - Math.exp(-0.1 / (100.05 * 1e-3)), 3) })
  it('rings an LC circuit at 1/(2π√LC)', () => { const c = P('capacitor', [0, 0], [1, 0], 1e-3, { v: 5 }), s = new Circuit([c, P('inductor', [1, 0], [0, 0], 0.1)]); const up: number[] = []; let last = 5; for (let i = 0; i < 40000; i++) { s.step(1e-5); if (last < 0 && c.v! >= 0) up.push(s.t); last = c.v! } const f = (up.length - 1) / (up.at(-1)! - up[0]); expect(f).toBeCloseTo(1 / (2 * Math.PI * Math.sqrt(1e-4)), 1) })
  it('divides voltage and obeys Kirchhoff’s current law', () => { const a = P('resistor', [0, 1], [1, 1], 200), b = P('resistor', [1, 1], [0, 0], 100), c = P('resistor', [1, 1], [0, 0], 100), s = new Circuit([P('battery', [0, 0], [0, 1], 10), a, b, c]); s.step(1e-3); expect(b.v!).toBeCloseTo(10 * 50 / 250.05, 6); expect(a.i!).toBeCloseTo(b.i! + c.i!, 6) })
  it('rectifies with a diode', () => { const r = P('resistor', [1, 1], [0, 0], 1000), s = new Circuit([P('ac', [0, 0], [0, 1], 9, { freq: 50 }), P('diode', [0, 1], [1, 1]), r]); let lo = 1, hi = 0; for (let i = 0; i < 800; i++) { s.step(5e-5); lo = Math.min(lo, r.v!); hi = Math.max(hi, r.v!) } expect(lo).toBeGreaterThan(-1e-3); expect(hi).toBeGreaterThan(8.2); expect(hi).toBeLessThan(8.6) })
})
