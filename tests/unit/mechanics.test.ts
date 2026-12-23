import { describe, expect, it } from 'vitest'
import { NBody, type Scheme } from '@/science/nbody'
import { eccentricAnomaly, elements, escapeSpeed, hohmann, period, positionFromElements } from '@/science/orbital'
import { dopri, doublePendulum, doublePendulumEnergy, rk4Step } from '@/science/ode'
import { G, M_EARTH, M_SUN, AU, DAY } from '@/science/constants'
import { solveTruss, type Truss, bridge } from '@/science/truss'

const kepler = (e: number) => new NBody([1, 0], [[0, 0, 0], [1 - e, 0, 0]], [[0, 0, 0], [0, Math.sqrt((1 + e) / (1 - e)), 0]])
describe('N-body integrator', () => {
  it('returns an eccentric orbit to its start after one Kepler period', () => {
    const s = kepler(0.5), T = 2 * Math.PI, n = 4000
    for (let i = 0; i < n; i++) s.step(T / n)
    expect(s.x[3]).toBeCloseTo(0.5, 5); expect(Math.abs(s.x[4])).toBeLessThan(1e-5)
  })
  it('has the expected order of convergence for each scheme', () => {
    const err = (sch: Scheme, n: number) => { const s = kepler(0.3); for (let i = 0; i < n; i++) s.step((2 * Math.PI) / n, sch); return Math.hypot(s.x[3] - 0.7, s.x[4]) }
    const order = (sch: Scheme) => Math.log2(err(sch, 1000) / err(sch, 2000))
    expect(order('leapfrog')).toBeGreaterThan(1.9); expect(order('leapfrog')).toBeLessThan(2.2)
    expect(order('yoshida4')).toBeGreaterThan(3.7); expect(order('rk4')).toBeGreaterThan(3.7)
  })
  it('conserves energy and angular momentum in a three-body problem', () => {
    const s = new NBody([1, 0.5, 0.2], [[1, 0, 0], [-1, 0.3, 0.1], [0, -1.4, -0.2]], [[0, 0.5, 0], [0, -0.6, 0.1], [0.7, 0, 0]]), E = s.energy().E, L = s.angularMomentum()
    for (let i = 0; i < 20000; i++) s.step(5e-4)
    expect(Math.abs((s.energy().E - E) / E)).toBeLessThan(1e-7); s.angularMomentum().forEach((v, k) => expect(v).toBeCloseTo(L[k], 10))
  })
  it('keeps the Chenciner–Montgomery figure-eight choreography periodic', () => {
    const a = [0.97000436, -0.24308753, 0], v = [-0.93240737, -0.86473146, 0], T = 6.32591398
    const s = new NBody([1, 1, 1], [a, a.map(q => -q), [0, 0, 0]], [v.map(q => -q / 2), v.map(q => -q / 2), v]); for (let i = 0; i < 6000; i++) s.step(T / 6000)
    expect(Math.hypot(s.x[0] - a[0], s.x[1] - a[1])).toBeLessThan(1e-3)
  })
})
describe('Orbital mechanics', () => {
  it('solves Kepler\'s equation', () => { for (const e of [0, 0.2, 0.7, 0.967]) for (const M of [0.1, 1.5, 3, -2]) { const E = eccentricAnomaly(M, e); expect(E - e * Math.sin(E)).toBeCloseTo(M, 11) } })
  it('reproduces Earth\'s year and escape speed', () => { expect(period(G * M_SUN, AU) / DAY).toBeCloseTo(365.25, 1); expect(escapeSpeed(G * M_EARTH, 6.371e6)).toBeCloseTo(11186, -1) })
  it('matches the textbook LEO to GEO Hohmann transfer', () => { const h = hohmann(3.986004418e14, 6678e3, 42164e3); expect(h.dv1).toBeCloseTo(2425, -1); expect(h.dv2).toBeCloseTo(1467, -1); expect(h.time / 3600).toBeCloseTo(5.275, 2) })
  it('recovers elements from a state', () => { const e = elements(1, [0.5, 0, 0], [0, Math.sqrt(3), 0]); expect(e.e).toBeCloseTo(0.5, 12); expect(e.a).toBeCloseTo(1, 12); const p = positionFromElements(1, 0.5, 0, 0, 0, 0); expect(p[0]).toBeCloseTo(0.5, 12) })
})
describe('Differential equations', () => {
  it('integrates a harmonic oscillator adaptively', () => { const r = dopri((_t, y, o) => { o[0] = y[1]; o[1] = -y[0] }, 0, 20, [1, 0], 1e-10); expect(r.ys.at(-1)![0]).toBeCloseTo(Math.cos(20), 7) })
  it('conserves energy in the double pendulum', () => { const f = doublePendulum(1, 1.4, 1, 0.8, 9.81), y = Float64Array.from([2.1, 2.6, 0, 0]), E = doublePendulumEnergy(y, 1, 1.4, 1, 0.8, 9.81); for (let i = 0; i < 20000; i++) rk4Step(f, 0, y, 5e-4); expect(doublePendulumEnergy(y, 1, 1.4, 1, 0.8, 9.81)).toBeCloseTo(E, 5) })
})
describe('Truss solver', () => {
  it('agrees with the hand solution of a symmetric two-bar truss', () => {
    // Bars at 45° carrying a vertical load P: N = −P / (2 sin 45°)
    const t: Truss = { nodes: [[-1, 0, 0], [1, 0, 0], [0, 1, 0]], members: [{ a: 0, b: 2, A: 1e-4, kind: 'x' }, { a: 1, b: 2, A: 1e-4, kind: 'x' }], supports: [{ node: 0, fix: [true, true, true] }, { node: 1, fix: [true, true, true] }, { node: 2, fix: [false, false, true] }] }
    const F = new Float64Array(9); F[7] = -1000; const r = solveTruss(t, F, { E: 200e9, rho: 7850, fy: 250e6 }, false)
    expect(r.force[0]).toBeCloseTo(-707.107, 2); expect(r.force[1]).toBeCloseTo(-707.107, 2)
    expect(r.u[7]).toBeCloseTo((-1000 * Math.SQRT2) / (200e9 * 1e-4), 10); expect(r.reactions[1] + r.reactions[4]).toBeCloseTo(1000, 6)
  })
  it.each(['warren', 'pratt', 'howe'] as const)('balances the %s bridge in equilibrium', k => {
    const t = bridge(k, 8, 40, 5, 5, 0.008), F = new Float64Array(t.nodes.length * 3), i = t.nodes.findIndex(n => Math.abs(n[0]) < 1e-9 && n[1] === 0); F[i * 3 + 1] = -2e5
    const r = solveTruss(t, F, { E: 200e9, rho: 7850, fy: 250e6 }), up = r.reactions.filter((_, j) => j % 3 === 1).reduce((a, b) => a + b, 0)
    expect(up / (2e5 + r.mass * 9.81)).toBeCloseTo(1, 6)
    const mid = t.members.findIndex(m => m.kind === 'bottom chord' && (m.a === i || m.b === i)); expect(r.force[mid]).toBeGreaterThan(0)
    expect(r.force[t.members.findIndex(m => m.kind === 'top chord')]).toBeLessThan(0)
  })
})
