import * as THREE from 'three'
import { Track, type Experiment } from '@/core/experiment'
import { glowSprite, line, rampColor, setSphere, spheres } from '@/core/viz'
import { rng } from '@/science/rng'
import { things } from '../get'
import { life } from '../kinds/nuclide'
import type { NucleusScene } from '../types'
import { heap } from './kit'

const NA = 1000, STEP = 0.042, LIFT = 0.032, RED = '#ff6a5c', BLUE = '#5a8bff'
export const nucleusLab = (s: NucleusScene): Experiment => {
  const next = s.to[0], dZ = next ? next.Z - s.Z : 0, dN = next ? next.N - s.N : 0, A = s.Z + s.N
  return {
    params: [
      { key: 'view', label: 'Show', type: 'select', value: 'ball', options: [['ball', 'The nucleus'], ['map', 'The map of all nuclei'], ['crowd', 'A thousand atoms of it'], ...(next ? [['change', 'What it can turn into'] as [string, string]] : [])], group: 'View' },
      { key: 'rise', label: 'Height shows the energy to spare', type: 'range', value: 0, min: 0, max: 1, step: 0.01, group: 'View', format: v => `${Math.round(v * 100)}%`, when: p => p.view === 'map' },
    ],
    autoplay: true, speeds: [0.5, 1, 2],
    method: { version: '1.0', engine: 'SCIENCE nuclear chart', numerics: 'Heights come from the masses of the atoms, measured or, far from the valley, estimated from their neighbours. In the crowd every atom decays at random, with the same chance in every moment.', resolution: '3338 nuclei, 1000 atoms', evidence: ['published', 'simulated', 'illustrative'], evidenceNote: 'Masses, half-lives and ways of decay: NUBASE2020. The heap of balls is a picture: real protons and neutrons are blurred and overlap.', assumptions: ['About one half-life passes every four seconds'], limitations: ['What a decay throws out is drawn, not computed'], references: [] },
    async create({ engine: e, params: p, seed }) {
      e.studio(0.7, 1.5); e.background('#0b1533', '#03060f'); e.setBloom(0.4, 0.8, 0.6)
      const all = await things('nucleus'), B = new THREE.Group(), V = new THREE.Group(), K = new THREE.Group(); e.root.add(B, V, K); const c = new THREE.Color(), mine = all.find(q => q.row.Z === s.Z && q.row.N === s.N)!, name = mine.name

      /* The heap. Protons and neutrons are mixed at random. */
      const { P, r } = heap(A, rng(A * 31 + s.Z)), order = Array.from({ length: A }, (_, i) => i), R = rng(s.Z * 7 + s.N); for (let i = A - 1; i > 0; i--) { const j = Math.floor(R() * (i + 1)); [order[i], order[j]] = [order[j], order[i]] } const red = new Uint8Array(A); for (let i = 0; i < s.Z; i++) red[order[i]] = 1
      const balls = spheres(A, A > 120 ? 2 : 3, { roughness: 0.35 }); B.add(balls); const ghost = glowSprite('#9bb7ff', 3.4, 0.16); B.add(ghost); const shot = glowSprite('#7fe9ff', 0.6, 0); B.add(shot)
      /* Which ones leave or change: those nearest to the surface, on the side of the camera. */
      const outer = order.slice().sort((a, b) => P[b * 3] + P[b * 3 + 2] * 0.7 + P[b * 3 + 1] * 0.4 - (P[a * 3] + P[a * 3 + 2] * 0.7 + P[a * 3 + 1] * 0.4)), pick = (kind: number, n: number) => outer.filter(i => red[i] === kind).slice(0, n), flips = dZ > 0 && dN === -dZ ? pick(0, dZ) : dZ < 0 && dN === -dZ ? pick(1, dN) : [], leave = flips.length ? [] : [...pick(1, Math.max(0, -dZ)), ...pick(0, Math.max(0, -dN))], go = new Set(leave), way = new THREE.Vector3(1, 0.35, 0.5).normalize(); let t = 0
      const done = () => p.view === 'change' && t > 2.6, pos = new THREE.Vector3()
      const paint = () => { const d = p.view === 'change' ? Math.max(0, t - 2.6) : 0; for (let i = 0; i < A; i++) { const w = 1 + 0.012 * Math.sin(t * 5 + i * 2.4); pos.set(P[i * 3] * w, P[i * 3 + 1] * w, P[i * 3 + 2] * w); if (go.has(i)) pos.addScaledVector(way, d * 1.5); setSphere(balls, i, pos.x, pos.y, pos.z, r); const isRed = flips.includes(i) && d > 0 ? !red[i] : !!red[i]; c.set(isRed ? RED : BLUE); if (flips.includes(i) && p.view === 'change') c.lerp(new THREE.Color('#ffffff'), Math.max(0, 1 - Math.abs(t - 2.6)) * 0.7); balls.setColorAt(i, c) } balls.instanceMatrix.needsUpdate = true; balls.instanceColor!.needsUpdate = true; const m = shot.material as THREE.SpriteMaterial; if (flips.length && d > 0 && dZ > 0) { shot.position.copy(way).multiplyScalar(0.8 + d * 2.6); m.opacity = Math.max(0, 1 - d * 0.35) } else m.opacity = 0 }

      /* The map: one tile for every nucleus */
      const X = (n: number) => (n - 84) * STEP, Z = (z: number) => (56 - z) * STEP, tiles = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), new THREE.MeshStandardMaterial({ roughness: 0.55 }), all.length), M = new THREE.Matrix4(), calm = all.map(q => q.row.how === 's'), here = new THREE.Vector3(); tiles.frustumCulled = false; V.add(tiles); const pin = line([0, 0, 0, 0, 1, 0], '#ffd38a', 2), dot = glowSprite('#ffd38a', 0.34, 0.95); V.add(pin, dot)
      all.forEach((q, i) => { if (calm[i]) c.set('#fff0c4').multiplyScalar(1.15); else rampColor('viridis', Math.max(0.05, 0.85 - q.row.hill / 34), c).multiplyScalar(0.55); tiles.setColorAt(i, c) })
      const lift = () => { all.forEach((q, i) => { const h = q.row.hill * LIFT * p.rise, k = calm[i] ? 0.95 : 0.8; M.makeScale(STEP * k, 0.03, STEP * k); M.setPosition(X(q.row.N), h, Z(q.row.Z)); tiles.setMatrixAt(i, M) }); tiles.instanceMatrix.needsUpdate = true; here.set(X(s.N), mine.row.hill * LIFT * p.rise + 0.03, Z(s.Z)); dot.position.copy(here); pin.position.copy(here); pin.scale.set(1, 0.42, 1); up.set(here.x, here.y + 0.46, here.z); e.wake() }, up = new THREE.Vector3()
      const on = (v: string) => () => p.view === v, tags = [{ l: e.label(name, up, { priority: 9 }), on: on('map') }, { l: e.label('More neutrons', new THREE.Vector3(X(150), 0.05, Z(60)), { cls: 'axis' }), on: on('map') }, { l: e.label('More protons', new THREE.Vector3(X(108), 0.05, Z(112)), { cls: 'axis' }), on: on('map') }], word = e.label('', new THREE.Vector3(0, -1.35, 0), { cls: 'below', priority: 7 }); tags.push({ l: word, on: () => p.view === 'change' })

      /* A thousand atoms */
      const atoms = spheres(NA, 2, { roughness: 0.4 }), when = new Float64Array(NA), gone = new Uint8Array(NA), track = new Track(1, 500), sparks = Array.from({ length: 26 }, () => { const q = glowSprite('#ffcf8a', 0.6, 0); K.add(q); return q }); K.add(atoms); let turn = 0, tt = 0; const seat = (i: number) => pos.set(((i % 10) - 4.5) * 0.32, ((Math.floor(i / 10) % 10) - 4.5) * 0.32, (Math.floor(i / 100) - 4.5) * 0.32), left = () => { let n = 0; for (const w of when) if (w > tt) n++; return n }
      const crowd = () => { const Q = rng(seed * 31 + A * 7 + s.Z); tt = 0; track.clear(); for (let i = 0; i < NA; i++) { when[i] = s.half === null ? Infinity : -Math.log2(1 - Q()); gone[i] = 0; seat(i); setSphere(atoms, i, pos.x, pos.y, pos.z, 0.105); atoms.setColorAt(i, c.set('#4fe0ff')) } atoms.instanceMatrix.needsUpdate = true; atoms.instanceColor!.needsUpdate = true; track.push(0, NA) }

      const view = () => { t = 0; const v = p.view; B.visible = v === 'ball' || v === 'change'; V.visible = v === 'map'; K.visible = v === 'crowd'; for (const q of tags) q.l.visible = q.on(); word.set(next && v === 'change' ? name : ''); if (v === 'map') { lift(); e.fit(3.9, new THREE.Vector3(0, 0, 0), new THREE.Vector3(-0.5, 1.3, 0.8)) } else if (v === 'crowd') { crowd(); e.fit(2.35, new THREE.Vector3(), new THREE.Vector3(0.4, 0.35, 1)) } else { paint(); e.fit(1.75, new THREE.Vector3(), new THREE.Vector3(0.3, 0.25, 1)) } e.wake() }
      view()
      const best = new Map<number, number>(); for (const q of all) best.set(q.row.A, Math.max(best.get(q.row.A) ?? 0, q.row.per)); const bx = [...best.keys()].sort((a, b) => a - b)
      return {
        update(dt) {
          t += dt; if (p.view === 'ball' || p.view === 'change') { const was = t - dt < 2.6; paint(); if (p.view === 'change' && was && t >= 2.6) word.set(next.name) }
          else if (p.view === 'crowd') { if (s.half !== null) { tt += dt / 4; for (let i = 0; i < NA; i++) if (when[i] <= tt && !gone[i]) { gone[i] = 1; seat(i); setSphere(atoms, i, pos.x, pos.y, pos.z, 0.05); atoms.setColorAt(i, c.set('#38415e')); const q = sparks[turn++ % sparks.length]; q.position.copy(pos); (q.material as THREE.SpriteMaterial).opacity = 1 } atoms.instanceMatrix.needsUpdate = true; atoms.instanceColor!.needsUpdate = true; if (tt < 12) track.push(tt, left()) } }
        },
        frame(dt) { for (const q of sparks) { const m = q.material as THREE.SpriteMaterial; m.opacity = Math.max(0, m.opacity - dt * 2.4) } if (V.visible) dot.scale.setScalar(0.3 + 0.05 * Math.sin(performance.now() / 260)) },
        param(k) { if (k === 'view') view(); else if (p.view === 'map') lift() }, reset: view,
        spot: n => (n === name && p.view === 'map' ? { at: here.clone() } : null),
        time: () => (p.view === 'crowd' && s.half !== null && tt > 0 ? life(tt * s.half) : ''),
        readouts: () => [...(p.view === 'crowd' ? [] : [{ key: 'p', label: 'Protons', value: s.Z + (done() ? dZ : 0) }, { key: 'n', label: 'Neutrons', value: s.N + (done() ? dN : 0) }]), { key: 'hill', label: 'Height above the valley', value: mine.row.hill, unit: 'MeV', digits: 3 }, { key: 'per', label: 'Energy that holds each particle', value: mine.row.per, unit: 'MeV', digits: 4 }, ...(p.view === 'crowd' ? [...(s.half !== null ? [{ key: 'time', label: 'Time gone by', value: tt > 0 ? life(tt * s.half) : 'none yet' }] : []), { key: 'left', label: 'Atoms left of 1000', value: left(), digits: 4 }] : [])],
        charts: [
          { id: 'hold', title: 'How tightly nuclei are held', x: 'protons and neutrons', y: 'MeV for each', yMin: 0, yMax: 9.2, xMin: 0, when: () => p.view === 'ball', series: () => [{ name: 'The best held of each weight', x: bx, y: bx.map(a => best.get(a)!) }, { name, x: [A], y: [mine.row.per], kind: 'dots' as const }] },
          { id: 'left', title: 'Atoms left', x: 'half-lives gone by', y: 'atoms', yMin: 0, yMax: 1000, xMin: 0, xMax: 4, when: () => p.view === 'crowd' && s.half !== null, series: () => [{ name: 'Left', x: track.x, y: track.y[0] }, { name: 'The rule', x: Array.from({ length: 41 }, (_, i) => i / 10), y: Array.from({ length: 41 }, (_, i) => NA * 2 ** (-i / 10)), dash: true }] },
        ],
      }
    },
  }
}
