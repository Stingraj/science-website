import * as THREE from 'three'
import type { Experiment } from '@/core/experiment'
import { Track } from '@/core/experiment'
import { GalaxyEncounter } from '@/science/astro'
import { glowSprite, line, points, setLine } from '@/core/viz'
import { fmt } from '@/core/units'

const KPC = 20, MYR = 42.2, KMS = 464
export default {
  params: [
    { key: 'ratio', label: 'Mass of the visitor', symbol: 'm/M', type: 'range', value: 1, min: 0.05, max: 1, step: 0.01, unit: '× main galaxy', group: 'Galaxies' },
    { key: 'inc1', label: 'Tilt of the main disc', type: 'range', value: 15, min: -180, max: 180, step: 1, unit: '°', group: 'Galaxies', help: 'Near 0 a disc turns the same way as the passing galaxy. Near 180 it turns against it.' },
    { key: 'inc2', label: 'Tilt of the visitor’s disc', type: 'range', value: 60, min: -180, max: 180, step: 1, unit: '°', group: 'Galaxies' },
    { key: 'ecc', label: 'Shape of the approach', symbol: 'e', type: 'range', value: 1, min: 0.5, max: 2, step: 0.01, group: 'Path', help: 'Below 1 they are bound and will meet again. 1 is a fall from rest far away.' },
    { key: 'n', label: 'Stars in each disc', type: 'select', value: '9000', group: 'Resolution', options: [['3000', '3,000'], ['9000', '9,000'], ['24000', '24,000']] },
    { key: 'color', label: 'Colour by', type: 'select', value: 'galaxy', group: 'Display', options: [['galaxy', 'Home galaxy'], ['speed', 'Speed']] },
    { key: 'paths', label: 'Show the paths of the centres', type: 'toggle', value: true, group: 'Display' },
  ],
  presets: [{ name: 'Two long tails', set: { ratio: 1, inc1: 15, inc2: 60, ecc: 1 } }, { name: 'A small companion draws a bridge', set: { ratio: 0.25, inc1: 0, inc2: 0, ecc: 1 } }, { name: 'Spinning the wrong way', set: { ratio: 1, inc1: 180, inc2: 180, ecc: 1 } }, { name: 'They come back', set: { ratio: 1, inc1: 30, inc2: -60, ecc: 0.6 } }, { name: 'A fast fly-by', set: { ratio: 1, inc1: 0, inc2: 90, ecc: 2 } }],
  autoplay: true, speeds: [0.25, 0.5, 1, 2, 4],
  method: { version: '1.0', engine: 'SCIENCE restricted N-body', numerics: 'Two softened point masses orbit each other exactly; each star feels both of them. Symplectic kick–drift–kick steps.', timestep: '0.01 to 0.02 time units (about 0.4 to 0.8 million years)', evidence: ['simulated'], evidenceNote: 'The method of Toomre & Toomre 1972, who used 120 particles.', uncertainty: 'The orbit of the two centres follows the exact conic to better than 1% in our unit test.', assumptions: ['Stars do not pull on each other or on the galaxies', 'Each galaxy’s mass is a softened point', 'Scale: 1 unit is 20 kpc, 10¹² Suns and 42 million years'], limitations: ['Real galaxies lose orbital energy to their dark halos and merge. Here they never do', 'No gas, so no bursts of star formation', 'Not fitted to any real pair of galaxies'], references: [{ text: 'Toomre & Toomre 1972, Galactic Bridges and Tails, Astrophys. J. 178, 623', url: 'https://doi.org/10.1086/151823' }] },
  guide: [{ title: 'Tides, not crashes', text: 'Stars are so far apart that almost none hit each other. What tears the discs is the difference in pull between near side and far side.', set: { ratio: 1, inc1: 15, inc2: 60, ecc: 1 }, play: true }, { title: 'Spin matters', text: 'A disc that turns with the passing galaxy stays under its pull for longer, and throws out long tails.', set: { inc1: 0 } }, { title: 'Now reverse it', text: 'Turn both discs the other way and the same encounter does far less damage.', check: { ask: 'Set both tilts beyond 150° in either direction.', test: p => Math.abs(p.inc1) > 150 && Math.abs(p.inc2) > 150 } }],
  create({ engine: e, params: p, seed }) {
    e.setBloom(0.7, 0.35, 0.9); let g: GalaxyEncounter, cloud: THREE.Points | null = null, hist: number[][] = [[], []], v0 = 0; const T = new Track(1), rad = Math.PI / 180
    const cores = [glowSprite('#9fe4ff', 0.55), glowSprite('#ffc48a', 0.55)], path = [line([0, 0, 0, 0, 0, 0.01], '#4fe0ff', 1.2, { opacity: 0.4 }), line([0, 0, 0, 0, 0, 0.01], '#ffb05c', 1.2, { opacity: 0.4 })]; e.root.add(...cores, ...path); e.fit(3.6, new THREE.Vector3(), new THREE.Vector3(0.35, 0.75, 1))
    const tint = () => { const c = cloud!.geometry.attributes.color as THREE.BufferAttribute, A = c.array as Float32Array; for (let i = 0; i < g.n; i++) { const k = i * 3; if (p.color === 'speed') { const o = g.id[i] * 3, s = Math.min(1, Math.hypot(g.v[k] - g.cv[o], g.v[k + 1] - g.cv[o + 1], g.v[k + 2] - g.cv[o + 2]) / 2); A[k] = 0.1 + 0.8 * s; A[k + 1] = 0.25 + 0.45 * s; A[k + 2] = 0.9 - 0.3 * s } else if (g.id[i]) { A[k] = 0.95; A[k + 1] = 0.52; A[k + 2] = 0.24 } else { A[k] = 0.22; A[k + 1] = 0.62; A[k + 2] = 1 } } c.needsUpdate = true }
    const build = () => { g = new GalaxyEncounter({ perDisc: +p.n, massRatio: p.ratio, peri: 1, ecc: p.ecc, inc1: p.inc1 * rad, inc2: p.inc2 * rad, start: p.ecc > 1 ? Math.acos(-1 / p.ecc) * 0.86 : p.ecc < 0.99 ? 2.3 : 2.1, seed }); if (cloud) { e.root.remove(cloud); cloud.geometry.dispose() } cloud = points(g.x, new Float32Array(g.n * 3), 1.7, { opacity: +p.n > 10000 ? 0.4 : 0.62, soft: 0.45 }); cloud.frustumCulled = false; e.root.add(cloud); hist = [[], []]; T.clear(); v0 = 0; tint(); show() }
    const show = () => { cloud!.geometry.attributes.position.needsUpdate = true; for (let q = 0; q < 2; q++) { cores[q].position.set(g.c[q * 3], g.c[q * 3 + 1], g.c[q * 3 + 2]); const h = hist[q]; if (!h.length || Math.hypot(h.at(-3)! - g.c[q * 3], h.at(-1)! - g.c[q * 3 + 2]) > 0.06) h.push(g.c[q * 3], g.c[q * 3 + 1], g.c[q * 3 + 2]); path[q].visible = p.paths && h.length > 5; if (path[q].visible) setLine(path[q], h) } }
    build()
    const lost = () => { let n = 0; for (let i = 0; i < g.n; i += 4) { const k = i * 3, o = g.id[i] * 3; if (Math.hypot(g.x[k] - g.c[o], g.x[k + 1] - g.c[o + 1], g.x[k + 2] - g.c[o + 2]) > 1.3 * Math.sqrt(g.M[g.id[i]])) n++ } return n / (g.n / 4) }
    return {
      update(dt) { let left = Math.min(0.12, dt * 0.9); while (left > 1e-6) { const h = Math.min(0.018, left); g.step(h); left -= h } T.push(g.t * MYR, g.separation() * KPC); v0 = Math.max(v0, Math.hypot(g.cv[3] - g.cv[0], g.cv[4] - g.cv[1], g.cv[5] - g.cv[2]) * KMS); show(); if (p.color === 'speed') tint() },
      param(k) { if (k === 'color') tint(); else if (k === 'paths') show(); else return 'reset' }, reset: build, unit: () => KPC * 3.0857e19, time: () => `${fmt(g.t * MYR, 3)} million years`,
      readouts: () => [{ key: 'sep', label: 'Distance between centres', value: g.separation() * KPC, unit: 'kpc' }, { key: 'v', label: 'Relative speed', value: Math.hypot(g.cv[3] - g.cv[0], g.cv[4] - g.cv[1], g.cv[5] - g.cv[2]) * KMS, unit: 'km/s' }, { key: 'vm', label: 'Highest speed so far', value: v0, unit: 'km/s' }, { key: 'lost', label: 'Stars pulled out of their discs', value: lost() * 100, unit: '%', digits: 3 }, { key: 'n', label: 'Stars simulated', value: g.n }],
      charts: [{ id: 'sep', title: 'Distance between the galaxies', x: 'time (million years)', y: 'distance (kpc)', yMin: 0, series: () => [{ name: 'Distance', x: T.x, y: T.y[0] }] }],
      downloads: [{ name: 'galaxy-encounter.csv', label: 'Star positions and velocities (CSV)', make: () => { const L = ['disc,x_kpc,y_kpc,z_kpc,vx_km_s,vy_km_s,vz_km_s']; for (let i = 0; i < g.n; i++) { const k = i * 3; L.push([g.id[i] + 1, ...[0, 1, 2].map(j => (g.x[k + j] * KPC).toFixed(3)), ...[0, 1, 2].map(j => (g.v[k + j] * KMS).toFixed(2))].join(',')) } return L.join('\n') } }],
    }
  },
} satisfies Experiment
