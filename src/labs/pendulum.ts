import * as THREE from 'three'
import type { Experiment } from '@/core/experiment'
import { Track } from '@/core/experiment'
import { doublePendulum, doublePendulumEnergy, rk4Step } from '@/science/ode'
import { points, rampColor, wires } from '@/core/viz'

const D = Math.PI / 180
/** Exact period of a simple pendulum from the arithmetic–geometric mean. */
export const pendulumPeriod = (l: number, g: number, amp: number) => { let a = 1, b = Math.cos(amp / 2); for (let i = 0; i < 12; i++) { const c = (a + b) / 2; b = Math.sqrt(a * b); a = c } return (2 * Math.PI * Math.sqrt(l / g)) / a }
export default {
  params: [
    { key: 'kind', label: 'Pendulum', type: 'select', value: 'double', group: 'Setup', options: [['double', 'Double pendulum, chaotic'], ['simple', 'Simple pendulum, regular']] },
    { key: 'n', label: 'Copies released together', type: 'range', value: 160, min: 1, max: 400, step: 1, group: 'Setup' },
    { key: 'eps', label: 'Difference between neighbours', symbol: 'δθ', type: 'range', value: 0.0005, min: 0.000001, max: 1, log: true, unit: '°', group: 'Setup', format: v => (v < 0.001 ? `${+(v * 1e6).toPrecision(3)}e-6` : String(+v.toPrecision(3))), help: 'Each copy starts this much higher than the one before.' },
    { key: 'a1', label: 'First angle', symbol: 'θ₁', type: 'range', value: 118, min: -179, max: 179, step: 1, unit: '°', group: 'Release' },
    { key: 'a2', label: 'Second angle', symbol: 'θ₂', type: 'range', value: 95, min: -179, max: 179, step: 1, unit: '°', group: 'Release', when: p => p.kind === 'double' },
    { key: 'l1', label: 'First length', symbol: 'l₁', type: 'range', value: 1, min: 0.3, max: 2, step: 0.05, unit: 'm', group: 'Rods' },
    { key: 'l2', label: 'Second length', symbol: 'l₂', type: 'range', value: 1, min: 0.3, max: 2, step: 0.05, unit: 'm', group: 'Rods', when: p => p.kind === 'double' },
    { key: 'm2', label: 'Second mass', symbol: 'm₂', type: 'range', value: 1, min: 0.05, max: 5, log: true, unit: 'kg', group: 'Rods', when: p => p.kind === 'double' },
    { key: 'g', label: 'Gravity', symbol: 'g', type: 'range', value: 9.81, min: 1, max: 25, step: 0.01, unit: 'm/s²', group: 'World', help: 'Moon 1.62, Mars 3.73, Earth 9.81, Jupiter 24.8.' },
  ],
  presets: [
    { name: 'A ribbon tears itself apart', set: { kind: 'double', n: 160, eps: 0.0005, a1: 118, a2: 95 } },
    { name: 'Two pendulums, one millionth of a degree', set: { kind: 'double', n: 2, eps: 0.000001, a1: 120, a2: 120 } },
    { name: 'Small swings stay together', set: { kind: 'double', n: 160, eps: 0.02, a1: 12, a2: 12 } },
    { name: 'Wave of simple pendulums', set: { kind: 'simple', n: 200, eps: 0.6, a1: 20 } },
  ],
  speeds: [0.1, 0.25, 0.5, 1, 2],
  method: { version: '1.0', engine: 'SCIENCE Lagrangian mechanics', numerics: 'Full nonlinear equations of motion integrated with classical Runge–Kutta 4 for every copy.', timestep: '1 ms', evidence: ['simulated'], evidenceNote: 'Exact equations for ideal rods and point masses.', assumptions: ['Massless rigid rods, point masses, no friction or air', 'First mass is 1 kg'], limitations: ['After many divergence times the individual path depends on rounding errors; the statistics do not'], uncertainty: 'The energy graph shows the integration error of the first copy.', references: [{ text: 'Shinbrot et al. 1992, Chaos in a double pendulum, Am. J. Phys. 60, 491', url: 'https://doi.org/10.1119/1.16860' }] },
  guide: [
    { title: 'Almost identical', text: 'Every line is its own double pendulum, released half a thousandth of a degree higher than its neighbour. For a few seconds they move as one sheet.', set: { kind: 'double', n: 160, eps: 0.0005, a1: 118, a2: 95 }, play: true },
    { title: 'Then the sheet tears', text: 'Tiny differences grow exponentially. The straight part of the separation graph gives the Lyapunov exponent: how fast the future becomes unknowable.', check: { ask: 'Wait until the spread passes 1 metre.', test: (_p, r) => Number(r.sep) > 1 } },
    { title: 'Chaos needs energy', text: 'Release from 12°. The copies stay together for good: the same machine can be orderly or chaotic.', set: { a1: 12, a2: 12, eps: 0.02 }, play: true },
    { title: 'Galileo was nearly right', text: 'A simple pendulum keeps time only for small swings. At 90° it runs 18% slow.', set: { kind: 'simple', n: 1, a1: 90 }, play: true, check: { ask: 'Find an amplitude where the period is at least 50% longer than the small-swing value.', test: (_p, r) => Number(r.ratio) >= 1.5 } },
  ],
  create({ engine: e, params: p }) {
    e.setBloom(0.45, 0.75, 0.6); e.background('#081228', '#02040b'); let Y: Float64Array[] = [], E0 = 1, t = 0, acc = 0, tr = new Track(2, 1400), rod: THREE.LineSegments | null = null, dots: THREE.Points | null = null, trail: THREE.Line | null = null, H: number[] = []
    const W = Array.from({ length: 5 }, () => new Float64Array(4)), g = new THREE.Group(), pivot = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 1, 16).rotateX(Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0x9db4e8 })); e.root.add(g, pivot)
    const f = () => p.kind === 'double' ? doublePendulum(1, p.m2, p.l1, p.l2, p.g) : (_t: number, y: ArrayLike<number>, o: Float64Array) => { o[0] = y[2]; o[1] = 0; o[2] = (-p.g / p.l1) * Math.sin(y[0]); o[3] = 0 }
    const en = (y: Float64Array) => p.kind === 'double' ? doublePendulumEnergy(y, 1, p.m2, p.l1, p.l2, p.g) : 0.5 * p.l1 ** 2 * y[2] ** 2 - p.g * p.l1 * Math.cos(y[0])
    const setup = () => { const n = p.n; Y = Array.from({ length: n }, (_, i) => Float64Array.from([(p.a1 + i * p.eps) * D, p.kind === 'double' ? (p.a2 + i * p.eps) * D : 0, 0, 0])); E0 = en(Y[0]); t = 0; acc = 0; tr.clear(); H = []; for (const o of [rod, dots, trail]) if (o) { g.remove(o); o.geometry.dispose() }
      const K = new Float32Array(n * 4 * 3), C = new Float32Array(n * 3), c = new THREE.Color(); for (let i = 0; i < n; i++) { rampColor('ice', 0.25 + 0.75 * (n > 1 ? i / (n - 1) : 1), c); const d = c.clone().multiplyScalar(n > 40 ? 0.4 : 0.9); for (let k = 0; k < 4; k++) d.toArray(K, (i * 4 + k) * 3); c.toArray(C, i * 3) }
      rod = wires(new Float32Array(n * 12), 0xffffff, { colors: K, additive: true, opacity: 0.9 }) as THREE.LineSegments; dots = points(new Float32Array(n * 3), C, n > 60 ? 4 : 11, { soft: 0.25 }); trail = wires(new Float32Array(900 * 3), '#ffb05c', { strip: true, opacity: 0.8, additive: true }) as THREE.Line; for (const o of [rod, dots, trail]) { o.frustumCulled = false; g.add(o) } pivot.scale.z = depth() * 1.08 + 0.1; draw() }
    const depth = () => Math.min(3.2, p.n * 0.02), xy = (y: Float64Array) => { const x1 = p.l1 * Math.sin(y[0]), y1 = -p.l1 * Math.cos(y[0]); return p.kind === 'double' ? [x1, y1, x1 + p.l2 * Math.sin(y[1]), y1 - p.l2 * Math.cos(y[1])] : [x1, y1, x1, y1] }
    const draw = () => { const n = p.n, P = rod!.geometry.attributes.position.array as Float32Array, Q = dots!.geometry.attributes.position.array as Float32Array, d = depth(); for (let i = 0; i < n; i++) { const z = n > 1 ? (0.5 - i / (n - 1)) * d : 0, q = xy(Y[i]); P.set([0, 0, z, q[0], q[1], z, q[0], q[1], z, q[2], q[3], z], i * 12); Q.set([q[2], q[3], z], i * 3) } rod!.geometry.attributes.position.needsUpdate = dots!.geometry.attributes.position.needsUpdate = true; const T = trail!.geometry.attributes.position.array as Float32Array; T.set(H.slice(-2700)); trail!.geometry.setDrawRange(0, Math.min(900, H.length / 3)); trail!.geometry.attributes.position.needsUpdate = true }
    const spread = () => { if (p.n < 2) return 0; const a = xy(Y[0]), b = xy(Y[p.n - 1]); return Math.hypot(a[2] - b[2], a[3] - b[3]) }; let beat = 0
    setup(); const fit = (s = 0) => e.fit((p.l1 + (p.kind === 'double' ? p.l2 : 0)) * 1.2 + depth() * 0.3, new THREE.Vector3(0, -0.1, 0), new THREE.Vector3(0.62, 0.22, 1), s); fit()
    const lyap = () => { const X = tr.x, S = tr.y[0]; const a = S.findIndex(v => v > S[0] * 20), b = S.findIndex(v => v > 0.1); if (a < 0 || b < a + 5 || !S[0]) return NaN; let sx = 0, sy = 0, xx = 0, xy2 = 0, n = 0; for (let i = a; i < b; i++) { const y = Math.log(S[i]); sx += X[i]; sy += y; xx += X[i] ** 2; xy2 += X[i] * y; n++ } return (n * xy2 - sx * sy) / (n * xx - sx * sx) }
    return {
      update(dt) { acc += Math.min(dt, 0.05); const h = 0.001, F = f(); let k = 0; const cap = p.n > 200 ? 25 : 50; while (acc >= h && k++ < cap) { for (const y of Y) rk4Step(F, 0, y, h, W); acc -= h; t += h; if (++beat % 8 === 0) { const q = xy(Y[0]); H.push(q[2], q[3], p.n > 1 ? depth() / 2 : 0); if (H.length > 2700) H.splice(0, H.length - 2700) } } if (k >= cap) acc = 0; if (k) { tr.push(t, Math.max(1e-12, spread()), en(Y[0]) - E0); draw() } },
      param: () => 'reset', reset() { setup(); fit(0.6) }, time: () => `${t.toFixed(2)} s`, unit: () => 1,
      readouts() { const T0 = 2 * Math.PI * Math.sqrt(p.l1 / p.g), T = pendulumPeriod(p.l1, p.g, Math.abs(p.a1) * D); return p.kind === 'double' ? [{ key: 'sep', label: 'Spread, first to last', value: spread(), unit: 'm', digits: 3 }, { key: 'ly', label: 'Lyapunov exponent, fitted', symbol: 'λ', value: Number.isFinite(lyap()) ? lyap() : 'collecting', unit: Number.isFinite(lyap()) ? 'per s' : '', digits: 3 }, { key: 'E', label: 'Energy of first copy', value: en(Y[0]), unit: 'J' }, { key: 'dE', label: 'Energy drift', value: Math.abs(en(Y[0]) - E0), unit: 'J', digits: 2 }] : [{ key: 'T', label: 'Exact period', symbol: 'T', value: T, unit: 's', digits: 5 }, { key: 'T0', label: 'Small-swing formula', symbol: 'T₀', value: T0, unit: 's', digits: 5 }, { key: 'ratio', label: 'Exact over small-swing', value: T / T0, digits: 4 }, { key: 'dE', label: 'Energy drift', value: Math.abs(en(Y[0]) - E0), unit: 'J', digits: 2 }] },
      charts: [{ id: 'sep', title: 'Separation of the ends', x: 'time (s)', y: 'distance (m)', yLog: true, when: () => p.n > 1, note: 'A straight climb on this scale means exponential growth.', series: () => [{ name: 'Separation', x: tr.x, y: tr.y[0] }] }, { id: 'per', title: 'Period against swing', x: 'amplitude (°)', y: 'T / T₀', when: () => p.kind === 'simple', mark: () => Math.abs(p.a1), series: () => { const x = Array.from({ length: 86 }, (_, i) => 1 + i * 2); return [{ name: 'Exact', x, y: x.map(a => pendulumPeriod(1, 1, a * D) / (2 * Math.PI)) }] } }, { id: 'e', title: 'Energy drift of first copy', x: 'time (s)', y: 'ΔE (J)', series: () => [{ name: 'ΔE', x: tr.x, y: tr.y[1], color: '#d07a1e' }] }],
    }
  },
} satisfies Experiment
