import * as THREE from 'three'
import type { Experiment } from '@/core/experiment'
import { Track } from '@/core/experiment'
import { GrayScott } from '@/science/lattice'
import { Field } from '@/core/viz'

const N = 256, W = 7
const KIND: [string, number, number][] = [['Dividing spots', 0.0367, 0.0649], ['Coral', 0.0545, 0.062], ['Fingerprints', 0.037, 0.06], ['Worms', 0.058, 0.065], ['Holes', 0.039, 0.058], ['Restless waves', 0.014, 0.045], ['Solitons', 0.03, 0.062]]
export default {
  params: [
    { key: 'F', label: 'Feed', symbol: 'F', type: 'range', value: 0.0367, min: 0.005, max: 0.1, step: 0.0001, group: 'Chemistry', help: 'How fast fresh substrate flows in.', format: v => v.toFixed(4) }, { key: 'k', label: 'Removal', symbol: 'k', type: 'range', value: 0.0649, min: 0.03, max: 0.072, step: 0.0001, group: 'Chemistry', help: 'How fast the activator is washed out.', format: v => v.toFixed(4) },
    { key: 'ratio', label: 'How much faster the substrate spreads', type: 'range', value: 2, min: 1, max: 3, step: 0.05, unit: '×', group: 'Chemistry', help: 'Set it to 1 and patterns struggle: Turing’s idea needs one chemical to run ahead.' },
    { key: 'ramp', label: 'Colours', type: 'select', value: 'ice', group: 'Display', options: [['ice', 'Ice'], ['viridis', 'Leaf'], ['inferno', 'Ember']] }, { key: 'relief', label: 'Relief', type: 'range', value: 0.5, min: 0, max: 1.4, step: 0.05, group: 'Display' },
  ],
  presets: KIND.map(([name, F, k]) => ({ name, set: { F, k, ratio: 2 } })), autoplay: true, speeds: [0.5, 1, 2, 4],
  method: { version: '1.0', engine: 'SCIENCE Gray–Scott solver', numerics: 'Two reaction–diffusion equations on a wrap-around grid: nine-point Laplacian, forward Euler steps.', resolution: `${N} × ${N} cells`, timestep: '1 model unit', evidence: ['simulated', 'hypothetical'], evidenceNote: 'The equations are solved. Comparing the patterns with animals is an analogy.', assumptions: ['Substrate U and activator V react as U + 2V → 3V', 'Diffusion rates 1.0 and 0.5 model units'], limitations: ['Not fitted to any real animal or chemical', 'Lengths and times are model units'], references: [{ text: 'Turing 1952, The Chemical Basis of Morphogenesis', url: 'https://doi.org/10.1098/rstb.1952.0012' }, { text: 'Pearson 1993, Complex Patterns in a Simple System, Science 261, 189', url: 'https://doi.org/10.1126/science.261.5118.189' }] },
  guide: [{ title: 'Order from two chemicals', text: 'One chemical feeds the other. Nothing tells the spots where to go, yet they space themselves and even divide.', set: { F: 0.0367, k: 0.0649 }, play: true }, { title: 'Touch it', text: 'Click anywhere to drop in more activator, and watch the pattern repair itself.' }, { title: 'Tiny change, new animal', text: 'Shift feed and removal by a few thousandths to get stripes, coral or holes.', check: { ask: 'Find a setting with feed above 0.05.', test: p => p.F > 0.05 } }],
  create({ engine: e, params: p, seed }) {
    e.setBloom(0.15, 0.85); const G = new GrayScott(N, seed), f = new Field(N, N, W, W, { ramp: p.ramp, min: 0, max: 0.38, height: p.relief }); e.root.add(f.mesh); f.mesh.userData.pick = 'dish'; e.pickables = [f.mesh]; e.fit(4.5, new THREE.Vector3(), new THREE.Vector3(0.1, 1.15, 0.9)); const T = new Track(1)
    const up = () => { f.data.set(G.v); f.upload() }, cover = () => { let n = 0; for (const v of G.v) if (v > 0.18) n++; return n / G.v.length }; e.onPick = h => { if (!h) return; const u = h.point.x / W + 0.5, v = h.point.z / W + 0.5; G.poke(Math.floor(u * N), Math.floor((v) * N), 9); up(); e.wake() }; for (let i = 0; i < 400; i++) G.step(p.F, p.k, 1, 1 / p.ratio); up()
    return { update(dt) { const n = Math.min(24, Math.max(1, Math.round(dt * 700))); const t0 = performance.now(); for (let i = 0; i < n && performance.now() - t0 < 22; i++) G.step(p.F, p.k, 1, 1 / p.ratio); up(); T.push(G.steps, cover() * 100) }, param(k) { if (k === 'ramp') f.setRamp(p.ramp); if (k === 'relief') f.mat.uniforms.uH.value = Math.max(0.001, p.relief); e.wake() }, reset() { G.seed(seed); T.clear(); up() }, time: () => `${G.steps} steps`,
      actions: [{ label: 'Scatter new seeds', run: () => { for (let i = 0; i < 12; i++) G.poke(Math.floor(Math.random() * N), Math.floor(Math.random() * N), 5); up(); e.wake() } }], readouts: () => [{ key: 'c', label: 'Surface covered', value: cover() * 100, unit: '%', digits: 3 }, { key: 'F', label: 'Feed', value: p.F }, { key: 'k', label: 'Removal', value: p.k }, { key: 'steps', label: 'Steps taken', value: G.steps }], charts: [{ id: 'c', title: 'Surface covered', x: 'steps', y: 'covered (%)', yMin: 0, series: () => [{ name: 'Covered', x: T.x, y: T.y[0] }] }] }
  },
} satisfies Experiment
