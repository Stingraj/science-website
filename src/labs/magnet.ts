import * as THREE from 'three'
import type { Experiment } from '@/core/experiment'
import { Track } from '@/core/experiment'
import { borisStep } from '@/science/astro'
import { atmosphere, earthMaterial } from '@/core/planets'
import { GLOW, Trails, spheres, setSphere, texture, wires } from '@/core/viz'

const B0 = 3.12e-5, RE = 6.371e6, QE = 1.602176634e-19, C = 299792458, MP = 938.272, ME = 0.510999
/** Relativistic gyroradius at the magnetic equator, in Earth radii. */
export const gyro = (MeV: number, mc2: number, L: number) => ((Math.sqrt(MeV * MeV + 2 * MeV * mc2) * 1e6 * QE) / C) / (QE * (B0 / L ** 3)) / RE
export default {
  params: [
    { key: 'part', label: 'Particle', type: 'select', value: 'proton', group: 'Particle', options: [['proton', 'Proton'], ['electron', 'Electron']] },
    { key: 'E', label: 'Energy', symbol: 'E', type: 'range', value: 30, min: 1, max: 500, log: true, unit: 'MeV', group: 'Particle' },
    { key: 'L', label: 'Distance at the equator', symbol: 'L', type: 'range', value: 3, min: 1.4, max: 7, step: 0.1, unit: 'Earth radii', group: 'Particle' },
    { key: 'pitch', label: 'Pitch angle', symbol: 'α', type: 'range', value: 42, min: 5, max: 90, step: 1, unit: '°', group: 'Particle', help: 'Angle between the velocity and the field line. Small angles plunge into the atmosphere.' },
    { key: 'n', label: 'Particles', type: 'range', value: 10, min: 1, max: 24, step: 1, group: 'Particle' },
    { key: 'exag', label: 'Enlarge the spiral', type: 'range', value: 6, min: 1, max: 40, log: true, unit: '×', group: 'Display', help: 'Real spirals are often too tight to see. This lowers the field strength by the same factor.' },
    { key: 'lines', label: 'Field lines', type: 'toggle', value: true, group: 'Display' },
  ],
  presets: [{ name: 'Inner belt protons', set: { part: 'proton', E: 30, L: 3, pitch: 42, exag: 6 } }, { name: 'Lost to the atmosphere', set: { part: 'proton', E: 30, L: 4, pitch: 6, exag: 4 } }, { name: 'Drifting on the equator', set: { part: 'proton', E: 100, L: 3, pitch: 90, exag: 4 } }],
  autoplay: true, speeds: [0.25, 0.5, 1, 2, 4],
  method: { version: '1.0', engine: 'SCIENCE charged-particle tracer', numerics: 'Boris push in an ideal dipole field, which conserves speed apart from rounding.', timestep: '1/25 of the local gyration time', evidence: ['simulated'], evidenceNote: 'Test particles in an analytic field.', assumptions: ['Earth’s field is an untilted dipole with 31.2 µT at the equator', 'Particles do not affect each other or the field'], limitations: ['The real field is tilted by about 10°, off-centre and stretched by the solar wind', 'No collisions, waves or electric fields', 'Enlarged spirals exaggerate how fast particles drift'], references: [{ text: 'NASA: Van Allen Probes', url: 'https://science.nasa.gov/mission/van-allen-probes/' }, { text: 'Walt 1994, Introduction to Geomagnetically Trapped Radiation', url: 'https://doi.org/10.1017/CBO9780511524981' }] },
  guide: [{ title: 'Three motions at once', text: 'A trapped particle spirals around a field line, bounces between north and south, and slowly drifts around Earth.', set: { part: 'proton', L: 3, pitch: 42, E: 30, exag: 6 }, play: true }, { title: 'Magnetic mirrors', text: 'Near the poles the field gets stronger and turns the particle back. The mirror latitude depends only on the pitch angle.', check: { ask: 'Trap particles within 10° of the equator.', test: (_p, r) => Number(r.mir) < 10 } }, { title: 'How aurora begins', text: 'With a small pitch angle the mirror point lies below the atmosphere. The particle hits air and makes it glow.', set: { pitch: 6, L: 6, exag: 3 }, play: true }],
  async create({ engine: e, params: p }) {
    e.setBloom(0.6, 0.65, 0.7); e.background('#070d22', '#010208'); const [d, n, c] = await Promise.all([texture('earth_day'), texture('earth_night'), texture('earth_clouds')]), sun = new THREE.Vector3(-0.8, 0.25, 0.6), em = earthMaterial(d, n, c), sg = new THREE.SphereGeometry(1, 96, 64), am = atmosphere('#5fa8ff', 1.1), at = new THREE.Mesh(sg, am); em.uniforms.sun.value.copy(sun); am.uniforms.sun.value.copy(sun); at.scale.setScalar(1.035); e.root.add(new THREE.Mesh(sg, em), at)
    const g = new THREE.Group(), dots = spheres(24, 2, { emissive: '#ffffff', emissiveIntensity: 1 } as object); let P: { x: Float64Array; v: Float64Array; dead: boolean }[] = [], trails: Trails, t = 0, acc = 0, qm = 1, k = 0; const tr = new Track(1, 900); dots.frustumCulled = false; for (let i = 0; i < 24; i++) dots.setColorAt(i, new THREE.Color(GLOW[i % 6])); e.root.add(g, dots)
    const mc = () => (p.part === 'proton' ? MP : ME), beta = () => Math.sqrt(1 - 1 / (1 + p.E / mc()) ** 2)
    const draw = () => { for (let i = 0; i < 24; i++) { const q = P[i]; if (q) setSphere(dots, i, q.x[0], q.x[1], q.x[2], q.dead ? 0.05 : 0.035); else setSphere(dots, i, 0, 0, 0, 0) } dots.instanceMatrix.needsUpdate = true }
    const setup = () => {
      g.traverse(o => (o as THREE.Mesh).geometry?.dispose()); g.clear(); t = acc = 0; tr.clear(); qm = ((p.part === 'proton' ? 1 : -1) * p.L ** 3) / (gyro(p.E, mc(), p.L) * p.exag)
      P = Array.from({ length: p.n }, (_, i) => { const a = (i / p.n) * 6.2832, al = (p.pitch * Math.PI) / 180; return { x: Float64Array.from([p.L * Math.cos(a), 0, p.L * Math.sin(a)]), v: Float64Array.from([Math.sin(al) * Math.cos(a), (i % 2 ? -1 : 1) * Math.cos(al), Math.sin(al) * Math.sin(a)]), dead: false } })
      if (p.lines) { const q: number[] = []; for (const L of [1.6, 2.4, p.L, 5, 7]) for (let j = 0; j < 12; j++) { const a = (j / 12) * 6.2832, m = Math.acos(Math.sqrt(1 / L)); for (let i = 0; i < 64; i++) for (const w of [i, i + 1]) { const la = -m + (2 * m * w) / 64, r = L * Math.cos(la) ** 2; q.push(r * Math.cos(la) * Math.cos(a), r * Math.sin(la), r * Math.cos(la) * Math.sin(a)) } } g.add(wires(q, '#5f8cff', { opacity: 0.22, additive: true })) }
      trails = new Trails(p.n, 420, GLOW); trails.obj.frustumCulled = false; g.add(trails.obj); draw()
    }
    const mirror = () => { const s = Math.sin((p.pitch * Math.PI) / 180) ** 2; let a = 0, b = Math.PI / 2 - 1e-6; for (let i = 0; i < 60; i++) { const m = (a + b) / 2; if (Math.cos(m) ** 6 / Math.sqrt(1 + 3 * Math.sin(m) ** 2) > s) a = m; else b = m } return (a * 180) / Math.PI }
    setup(); e.controls.maxDistance = 60; e.fit(Math.max(3.4, p.L * 1.55), new THREE.Vector3(), new THREE.Vector3(0.4, 0.45, 1))
    return {
      update(dt) { acc += dt * 1.6; let m = 0; while (acc > 0 && m++ < 900) { let h = 0.02; for (const q of P) { if (q.dead) continue; const r = Math.hypot(...q.x), B = Math.sqrt(1 + 3 * (q.x[1] / r) ** 2) / r ** 3; h = Math.min(h, (2 * Math.PI) / (Math.abs(qm) * B) / 25) } h = Math.min(h, acc + 1e-9); for (const q of P) { if (q.dead) continue; borisStep(q.x, q.v, qm, h); if (Math.hypot(...q.x) < 1.016) q.dead = true } acc -= h; t += h; if (++k % 5 === 0) trails.push(i => P[i].x) } if (m >= 900) acc = 0; const q = P[0]; tr.push(t, (Math.asin(q.x[1] / Math.hypot(...q.x)) * 180) / Math.PI); draw() },
      param: () => 'reset', reset: setup, time: () => `${((t * RE) / (C * beta())).toFixed(2)} s of flight`, unit: () => RE,
      readouts() { const m = mirror(), low = p.L * Math.cos((m * Math.PI) / 180) ** 2; return [{ key: 'rg', label: 'True gyration radius', value: (gyro(p.E, mc(), p.L) * RE) / 1000, unit: 'km', digits: 3 }, { key: 'v', label: 'Speed', value: beta() * 100, unit: '% of light', digits: 3 }, { key: 'mir', label: 'Mirror latitude', symbol: 'λₘ', value: m, unit: '°', digits: 3 }, { key: 'alt', label: 'Height at the mirror', value: low < 1 ? 'below ground: lost' : (low - 1) * 6371, unit: low < 1 ? '' : 'km' }, { key: 'loss', label: 'Loss-cone angle here', value: (Math.asin(Math.sqrt(Math.sqrt(1 / (4 * p.L ** 6 - 3 * p.L ** 5)))) * 180) / Math.PI, unit: '°', digits: 3 }, { key: 'dead', label: 'Hit the atmosphere', value: `${P.filter(q => q.dead).length} of ${p.n}` }, { key: 'dv', label: 'Speed drift (error)', value: Math.abs(Math.hypot(...P[0].v) - 1), digits: 2 }] },
      charts: [{ id: 'lat', title: 'Latitude of the first particle', x: 'time (model units)', y: 'magnetic latitude (°)', series: () => [{ name: 'Latitude', x: tr.x, y: tr.y[0] }] }],
    }
  },
} satisfies Experiment
