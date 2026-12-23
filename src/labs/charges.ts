import * as THREE from 'three'
import type { Experiment } from '@/core/experiment'
import { Field, rimMaterial, spheres, setSphere, wires } from '@/core/viz'
import { fmt } from '@/core/units'

const K = 8.9875517923 // V·m / nC, so charges are in nC and potentials in volts
interface Q { q: number; x: number; z: number }
const SETS: Record<string, Q[]> = { dipole: [{ q: 1, x: -1.2, z: 0 }, { q: -1, x: 1.2, z: 0 }], like: [{ q: 1, x: -1.2, z: 0 }, { q: 1, x: 1.2, z: 0 }], quad: [{ q: 1, x: -1.1, z: -1.1 }, { q: -1, x: 1.1, z: -1.1 }, { q: 1, x: 1.1, z: 1.1 }, { q: -1, x: -1.1, z: 1.1 }], plates: [...Array.from({ length: 6 }, (_, i) => ({ q: 0.6, x: -1.1, z: -1.5 + i * 0.6 })), ...Array.from({ length: 6 }, (_, i) => ({ q: -0.6, x: 1.1, z: -1.5 + i * 0.6 }))], unequal: [{ q: 2, x: -1.3, z: 0 }, { q: -1, x: 1.1, z: 0 }], single: [{ q: 1, x: 0, z: 0 }] }
export function fieldAt(C: Q[], x: number, y: number, z: number, o: [number, number, number, number]) { let ex = 0, ey = 0, ez = 0, v = 0; for (const c of C) { const dx = x - c.x, dz = z - c.z, r2 = dx * dx + y * y + dz * dz + 1e-9, r = Math.sqrt(r2), k = (K * c.q) / (r2 * r); ex += k * dx; ey += k * y; ez += k * dz; v += (K * c.q) / r } o[0] = ex; o[1] = ey; o[2] = ez; o[3] = v; return o }
export default {
  params: [
    { key: 'set', label: 'Arrangement', type: 'select', value: 'dipole', group: 'Charges', options: [['dipole', 'Dipole'], ['like', 'Two equal charges'], ['unequal', 'Unequal pair'], ['quad', 'Quadrupole'], ['plates', 'Capacitor plates'], ['single', 'Single charge']], help: 'Drag any charge across the plane.' },
    { key: 'q', label: 'Strength', symbol: 'q', type: 'range', value: 1, min: 0.1, max: 5, step: 0.1, unit: 'nC', group: 'Charges' },
    { key: 'lines', label: 'Lines per nanocoulomb', type: 'range', value: 26, min: 6, max: 60, step: 1, group: 'Display' },
    { key: 'surf', label: 'Potential as a landscape', type: 'toggle', value: true, group: 'Display' },
    { key: 'flow', label: 'Lines in three dimensions', type: 'toggle', value: true, group: 'Display' },
    { key: 'test', label: 'Release test charges', type: 'toggle', value: true, group: 'Test charges', help: 'Small positive charges that feel the field but do not change it.' },
    { key: 'damp', label: 'Air drag on test charges', type: 'range', value: 0.4, min: 0, max: 3, step: 0.05, unit: 'per s', group: 'Test charges', when: p => p.test },
  ],
  presets: [{ name: 'Dipole', set: { set: 'dipole' } }, { name: 'Repelling pair', set: { set: 'like' } }, { name: 'Capacitor', set: { set: 'plates', lines: 14 } }, { name: 'Quadrupole', set: { set: 'quad' } }],
  autoplay: true, speeds: [0.25, 0.5, 1, 2],
  method: { version: '1.0', engine: 'SCIENCE electrostatics', numerics: 'Coulomb’s law summed over all charges. Field lines are traced with Runge–Kutta 2 along the unit field. Test charges have a charge-to-mass ratio of 0.055 C/kg and are speed-limited for display.', resolution: 'Potential on a 192 × 192 grid', evidence: ['simulated'], evidenceNote: 'Exact superposition of point charges.', assumptions: ['Point charges held in place, in vacuum', 'Test charges do not disturb the field or each other'], limitations: ['The potential landscape is clipped near each charge, where it becomes infinite', 'The number of lines is a drawing choice; only their relative density has meaning'], references: [{ text: 'OpenStax University Physics: Electric field lines', url: 'https://openstax.org/books/university-physics-volume-2/pages/5-6-electric-field-lines' }] },
  guide: [{ title: 'Lines start and end on charges', text: 'Field lines leave positive charges and enter negative ones. Where they crowd together the push is strongest.', set: { set: 'dipole', surf: false } }, { title: 'Hills and valleys', text: 'Turn on the landscape. A positive charge is a hill, a negative one a pit, and test charges roll downhill.', set: { surf: true, test: true }, play: true }, { title: 'Build a uniform field', text: 'Between two charged plates the lines run straight and evenly spaced. This is how a capacitor stores energy.', set: { set: 'plates' }, check: { ask: 'Open the capacitor arrangement.', test: p => p.set === 'plates' } }],
  create({ engine: e, params: p, select, seed }) {
    e.studio(0.5, 1.1); e.setBloom(0.45, 0.7, 0.6); e.background('#0a1430', '#03060f'); let C: Q[] = [], balls: THREE.Mesh[] = [], lines: THREE.LineSegments | null = null, t = 0; const N = 192, S = 7, fd = new Field(N, N, S, S, { ramp: 'diverge', height: 0.95, min: -20, max: 20 }), g = new THREE.Group(), o: [number, number, number, number] = [0, 0, 0, 0]; fd.mesh.position.y = -1.15; e.root.add(g, fd.mesh)
    const NT = 90, dust = spheres(NT, 2, { roughness: 0.3, emissive: '#ffffff', emissiveIntensity: 0.6 } as object), D = Array.from({ length: NT }, () => ({ x: new THREE.Vector3(), v: new THREE.Vector3(), life: 0 })); dust.frustumCulled = false; for (let i = 0; i < NT; i++) dust.setColorAt(i, new THREE.Color('#fff2c4')); e.root.add(dust); let s = seed * 7919 + 1; const R = () => { s = (s * 48271) % 2147483647; return s / 2147483647 }
    const trace = () => {
      if (lines) { g.remove(lines); lines.geometry.dispose() } const P: number[] = [], K2: number[] = [], pos = new THREE.Color('#ff9a62'), neg = new THREE.Color('#58c8ff'), c = new THREE.Color(), seeds: [Q, number][] = [], anyPos = C.some(q => q.q > 0); for (const q of C) if (q.q > 0 || !anyPos) seeds.push([q, 1]); const net = C.reduce((a, q) => a + q.q, 0); if (anyPos && net < -1e-9) for (const q of C) if (q.q < 0) seeds.push([q, -1])
      for (const [q, back] of seeds) {
        const n = Math.max(3, Math.round(p.lines * Math.abs(q.q))), dir = q.q > 0 ? 1 : -1, h = 0.045; const f = (a: number, b: number, d: number) => { fieldAt(C, a, b, d, o); const m = dir / (Math.hypot(o[0], o[1], o[2]) || 1); return [o[0] * m, o[1] * m, o[2] * m] }
        for (let i = 0; i < n; i++) {
          let v: number[]; if (p.flow) { const y = 1 - (2 * (i + 0.5)) / n, r = Math.sqrt(1 - y * y), a = i * 2.399963; v = [r * Math.cos(a), y, r * Math.sin(a)] } else { const a = ((i + 0.5) / n) * 6.283185; v = [Math.cos(a), 0, Math.sin(a)] }
          let x = q.x + v[0] * 0.13, y = v[1] * 0.13, z = q.z + v[2] * 0.13, hit = false; const L: number[] = [x, y, z]
          for (let k = 0; k < 460; k++) { const a = f(x, y, z), b = f(x + (h / 2) * a[0], y + (h / 2) * a[1], z + (h / 2) * a[2]); x += h * b[0]; y += h * b[1]; z += h * b[2]; L.push(x, y, z); if (Math.hypot(x, y, z) > 6) break; if (C.some(w => w.q * dir < 0 && Math.hypot(x - w.x, y, z - w.z) < 0.13)) { hit = true; break } }
          if (back < 0 && hit) continue; const m = L.length / 3
          for (let k = 0; k < m - 1; k++) for (const w of [k, k + 1]) { P.push(L[w * 3], L[w * 3 + 1], L[w * 3 + 2]); const far = Math.max(0, 1 - Math.hypot(L[w * 3], L[w * 3 + 1], L[w * 3 + 2]) / 6.2); c.copy(dir > 0 ? pos : neg); if (hit) c.lerp(dir > 0 ? neg : pos, w / m); K2.push(c.r * (0.25 + far), c.g * (0.25 + far), c.b * (0.25 + far)) }
        }
      }
      lines = wires(P, 0xffffff, { colors: K2, additive: true, opacity: 0.8 }); lines.frustumCulled = false; g.add(lines)
    }
    const pot = () => { const d = fd.data; let m = 0; for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { const x = (i / (N - 1) - 0.5) * S, z = (j / (N - 1) - 0.5) * S; let v = 0; for (const c of C) v += (K * c.q) / Math.max(0.24, Math.hypot(x - c.x, z - c.z)); d[j * N + i] = v; m = Math.max(m, Math.abs(v)) } const c = Math.min(m, 24 * p.q * Math.max(...SETS[p.set].map(q => Math.abs(q.q)))); fd.upload(-c, c); fd.mesh.visible = p.surf }
    const spawn = (q: typeof D[0]) => { q.x.set((R() - 0.5) * 6, 0, (R() - 0.5) * 6); q.v.set(0, 0, 0); q.life = 3 + R() * 5 }
    const setup = () => { C = SETS[p.set].map(q => ({ ...q, q: q.q * p.q })); balls.forEach(b => { g.remove(b); b.geometry.dispose() }); balls = C.map((q, i) => { const c = q.q > 0 ? '#ff7a45' : '#3aa8ff', b = new THREE.Mesh(new THREE.SphereGeometry(0.1 + 0.06 * Math.cbrt(Math.abs(q.q)), 40, 28), rimMaterial({ color: c, emissive: c, emissiveIntensity: 0.45, roughness: 0.3, rim: '#fff', rimStrength: 0.7 })); b.position.set(q.x, 0, q.z); b.userData.pick = i; g.add(b); return b }); e.pickables = balls; trace(); pot(); D.forEach(spawn); D.forEach(q => (q.life *= R())); t = 0 }
    setup(); e.fit(3.3, new THREE.Vector3(0, -0.4, 0), new THREE.Vector3(0.35, 0.72, 1)); let last = 0
    e.drag(() => balls, (b, h) => { const i = balls.indexOf(b as THREE.Mesh); C[i].x = THREE.MathUtils.clamp(h.x, -3.2, 3.2); C[i].z = THREE.MathUtils.clamp(h.z, -3.2, 3.2); b.position.set(C[i].x, 0, C[i].z); pot(); if (performance.now() - last > 90) { trace(); last = performance.now() } }, { end: () => trace() })
    e.onPick = h => { if (!h) return select(null); const i = h.data as number, q = C[i]; let fx = 0, fz = 0; C.forEach((c, j) => { if (j === i) return; const dx = q.x - c.x, dz = q.z - c.z, r = Math.hypot(dx, dz), f = (K * q.q * c.q) / r ** 3; fx += f * dx; fz += f * dz }); select({ title: q.q > 0 ? 'Positive charge' : 'Negative charge', rows: [['Charge', `${fmt(q.q)} nC`], ['Position', `${fmt(q.x, 3)}, ${fmt(-q.z, 3)} m`], ['Force from the others', `${fmt(Math.hypot(fx, fz))} nN`]] }) }
    const en = () => { let U = 0; for (let i = 0; i < C.length; i++) for (let j = i + 1; j < C.length; j++) U += (K * C[i].q * C[j].q) / Math.hypot(C[i].x - C[j].x, C[i].z - C[j].z); return U }
    return {
      update(dt) {
        t += dt; dust.visible = p.test; if (!p.test) return; const lo = fd.mat.uniforms.uMin.value, hi = fd.mat.uniforms.uMax.value
        D.forEach((q, i) => { q.life -= dt; const h = dt / 4; for (let k = 0; k < 4; k++) { fieldAt(C, q.x.x, 0, q.x.z, o); q.v.x += h * (o[0] * 0.055 - p.damp * q.v.x); q.v.z += h * (o[2] * 0.055 - p.damp * q.v.z); if (q.v.length() > 8) q.v.setLength(8); q.x.addScaledVector(q.v, h) } if (q.life < 0 || Math.abs(q.x.x) > 3.5 || Math.abs(q.x.z) > 3.5 || C.some(c => Math.hypot(q.x.x - c.x, q.x.z - c.z) < 0.16)) spawn(q); fieldAt(C, q.x.x, 0, q.x.z, o); setSphere(dust, i, q.x.x, p.surf ? fd.mesh.position.y + THREE.MathUtils.clamp((o[3] - lo) / (hi - lo), 0, 1) * 0.95 + 0.05 : 0, q.x.z, 0.034 * Math.min(1, q.life * 2)) }); dust.instanceMatrix.needsUpdate = true
      },
      param(k) { if (k === 'set' || k === 'q') return 'reset'; if (k === 'lines' || k === 'flow') trace(); if (k === 'surf') pot(); dust.visible = p.test }, reset: setup, time: () => `${t.toFixed(1)} s`, unit: () => 1,
      readouts: () => { fieldAt(C, 0, 0.0001, 0, o); const E = Math.hypot(o[0], o[2]); return [{ key: 'V', label: 'Potential at the centre', symbol: 'V', value: Math.abs(o[3]) > 1e4 ? 'infinite' : o[3], unit: 'V' }, { key: 'E', label: 'Field at the centre', symbol: 'E', value: E > 1e5 ? 'infinite' : E, unit: 'V/m' }, { key: 'U', label: 'Energy to assemble', symbol: 'U', value: en(), unit: 'nJ' }, { key: 'net', label: 'Net charge', value: C.reduce((a, q) => a + q.q, 0), unit: 'nC' }] },
      charts: [{ id: 'v', title: 'Potential along the x axis', x: 'x (m)', y: 'V (volts)', yMin: -60, yMax: 60, series: () => { const x = Array.from({ length: 401 }, (_, i) => -3.5 + i * 0.0175); return [{ name: 'V', x, y: x.map(a => fieldAt(C, a, 0, 0.02, [0, 0, 0, 0])[3]) }] } }],
    }
  },
} satisfies Experiment
