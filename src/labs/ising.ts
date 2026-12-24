import * as THREE from 'three'
import type { Experiment } from '@/core/experiment'
import { Track } from '@/core/experiment'
import { ISING_TC, Ising, onsagerM } from '@/science/lattice'
import { Field } from '@/core/viz'

export default {
  params: [
    { key: 'T', label: 'Temperature', symbol: 'k_BT/J', type: 'range', value: 2.27, min: 0.5, max: 5, step: 0.01, group: 'Physics', help: 'In units of the coupling between neighbours. The critical point is 2.269.' },
    { key: 'h', label: 'External magnetic field', symbol: 'h', type: 'range', value: 0, min: -1, max: 1, step: 0.01, group: 'Physics' },
    { key: 'n', label: 'Lattice', type: 'select', value: '256', group: 'Lattice', options: [['64', '64 × 64'], ['128', '128 × 128'], ['256', '256 × 256']] },
    { key: 'start', label: 'Start', type: 'select', value: 'hot', group: 'Lattice', options: [['hot', 'Random'], ['cold', 'All aligned']] },
    { key: 'relief', label: 'Relief', type: 'range', value: 0.12, min: 0, max: 0.6, step: 0.01, group: 'Display' },
  ],
  presets: [{ name: 'At the critical point', set: { T: 2.27, h: 0, start: 'hot' } }, { name: 'Quenched: domains grow', set: { T: 1.2, h: 0, start: 'hot' } }, { name: 'Too hot for order', set: { T: 4, h: 0, start: 'cold' } }, { name: 'Flip a magnet', set: { T: 1.9, h: -0.25, start: 'cold' } }],
  autoplay: true, speeds: [0.25, 0.5, 1, 2, 4],
  method: { version: '1.0', engine: 'SCIENCE Ising Monte Carlo', numerics: 'Metropolis sampling on a periodic square lattice, checkerboard order.', resolution: '64² to 256² spins', timestep: 'One sweep tries every spin once', evidence: ['simulated'], evidenceNote: 'Exactly defined statistical model; the curve is Onsager’s exact solution.', assumptions: ['Spins point only up or down', 'Only nearest neighbours interact'], limitations: ['Sweeps are not physical time', 'Near the critical point a finite lattice needs very many sweeps to settle, so readings wander'], references: [{ text: 'Onsager 1944, Crystal statistics I, Phys. Rev. 65, 117', url: 'https://doi.org/10.1103/PhysRev.65.117' }] },
  guide: [{ title: 'Peer pressure', text: 'Each tile is a tiny magnet that prefers to agree with its four neighbours. Heat makes it disobey.', set: { T: 1.2, start: 'hot' }, play: true }, { title: 'The critical point', text: 'At 2.269 patches of every size appear at once. Zoom in or out and the picture looks the same.', set: { T: 2.27 }, play: true }, { title: 'Draw Onsager’s curve', text: 'Each dot on the graph is a measurement you made. Change the temperature slowly and trace the exact curve.', set: { start: 'cold' }, check: { ask: 'Find a temperature where less than 10% of the magnetism is left.', test: (p, r) => Number(p.T) > 2.2 && Number(p.h) === 0 && Math.abs(Number(r.m)) < 0.1 } }],
  create({ engine: e, params: p, seed }) {
    e.background('#0a1230', '#03060f'); let S: Ising, f: Field | null = null, acc = 0, seen: { T: number; m: number }[] = [], mAvg = 0, k = 0; const tr = new Track(2, 900), g = new THREE.Group(); e.root.add(g)
    const setup = () => { const n = +p.n; S = new Ising(n, seed, p.start === 'hot'); if (f) { g.remove(f.mesh); f.mesh.geometry.dispose(); f.tex.dispose() } f = new Field(n, n, 6, 6, { ramp: 'ice', height: p.relief, min: -1.3, max: 1.9 }); f.tex.magFilter = THREE.NearestFilter; f.mat.uniforms.uH.value = p.relief; g.add(f.mesh); acc = 0; tr.clear(); mAvg = S.magnetisation(); k = 0; draw() }
    const draw = () => { f!.data.set(S.s); f!.upload() }; setup(); e.fit(3.7, new THREE.Vector3(0, 0, 0), new THREE.Vector3(0.25, 1.1, 0.85))
    return {
      update(dt) { acc += dt * 45; let n = 0; const t0 = performance.now(); while (acc >= 1 && n < 8 && performance.now() - t0 < 24) { S.sweep(p.T, p.h); acc--; n++ } acc = Math.min(acc, 2); if (!n) return; const m = S.magnetisation(); mAvg += (m - mAvg) * 0.03; tr.push(S.sweeps, m, S.energy(p.h)); if (++k % 60 === 0 && p.h === 0) { seen.push({ T: p.T, m: Math.abs(mAvg) }); if (seen.length > 160) seen.shift() } draw() },
      param(q) { if (q === 'T' || q === 'h') { k = 0; return } if (q === 'relief') { f!.mat.uniforms.uH.value = p.relief; return } return 'reset' }, reset: setup, time: () => `${S.sweeps} sweeps`,
      readouts: () => [{ key: 'm', label: 'Magnetisation', symbol: 'm', value: S.magnetisation(), digits: 3 }, { key: 'on', label: 'Exact, infinite lattice', symbol: '|m|', value: onsagerM(p.T), digits: 3 }, { key: 'E', label: 'Energy per spin', value: S.energy(p.h), unit: 'J', digits: 3 }, { key: 'tc', label: 'Critical temperature', symbol: 'T_c', value: ISING_TC, digits: 5 }],
      charts: [{ id: 'on', title: 'Magnetism against temperature', x: 'temperature (k_BT/J)', y: '|m|', yMin: 0, yMax: 1.05, xMin: 0.5, xMax: 5, mark: () => p.T, series: () => { const x = Array.from({ length: 226 }, (_, i) => 0.5 + i * 0.02); return [{ name: 'Exact (Onsager)', x, y: x.map(onsagerM) }, { name: 'Your measurements', kind: 'dots', x: seen.map(s => s.T), y: seen.map(s => s.m) }] } }, { id: 'm', title: 'Magnetisation', x: 'sweeps', y: 'm', yMin: -1, yMax: 1, series: () => [{ name: 'm', x: tr.x, y: tr.y[0] }] }],
      actions: [{ label: 'Clear measurements', run: () => { seen = [] } }],
    }
  },
} satisfies Experiment
