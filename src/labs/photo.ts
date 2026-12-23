import * as THREE from 'three'
import type { Experiment } from '@/core/experiment'
import { glowSprite, line } from '@/core/viz'
import { glass, paint, put, solid } from '@/core/views'
import { spectral } from '@/science/colour'
import { C, H, ME, QE } from '@/science/constants'
import { rng } from '@/science/rng'

const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z)
/** Energy that ties an electron to the metal, in electronvolts, for ordinary polycrystalline surfaces. */
export const METALS: Record<string, [string, number, string]> = { Cs: ['caesium', 2.14, '#d9c98a'], K: ['potassium', 2.3, '#c9cdd8'], Zn: ['zinc', 3.63, '#a9b7c9'], Cu: ['copper', 4.65, '#d98a5b'], Pt: ['platinum', 5.64, '#dfe3ea'] }
export const portion = (nm: number) => (H * C) / (nm * 1e-9) / QE
export const kick = (nm: number, metal: string) => portion(nm) - METALS[metal][1]
export default {
  params: [
    { key: 'nm', label: 'Wavelength of the light', symbol: 'λ', type: 'range', value: 650, min: 150, max: 750, step: 5, unit: 'nm', group: 'Light' },
    { key: 'I', label: 'Brightness', type: 'range', value: 30, min: 0, max: 100, step: 5, unit: '%', group: 'Light' },
    { key: 'metal', label: 'Metal', type: 'select', value: 'K', group: 'Plate', options: Object.entries(METALS).map(([k, v]) => [k, v[0][0].toUpperCase() + v[0].slice(1)] as [string, string]) },
    { key: 'U', label: 'Voltage that pushes electrons back', symbol: 'U', type: 'range', value: 0, min: 0, max: 4, step: 0.05, unit: 'V', group: 'Plate' },
  ],
  presets: [{ name: 'Bright red light', set: { nm: 650, I: 100, metal: 'K', U: 0 } }, { name: 'Dim violet light', set: { nm: 400, I: 10, metal: 'K', U: 0 } }, { name: 'Zinc under ultraviolet', set: { nm: 250, I: 40, metal: 'Zn', U: 0 } }, { name: 'Stop them', set: { nm: 300, I: 60, metal: 'K', U: 1.9 } }],
  autoplay: true, speeds: [0.25, 0.5, 1, 2],
  method: { version: '1.0', engine: 'SCIENCE photon counter', numerics: 'Each portion of light carries the energy hc/λ. If that is more than the energy that ties an electron to the metal, one in four frees an electron. Its speed follows from the energy left over, less a random part it loses on the way out.', evidence: ['simulated', 'published'], evidenceNote: 'The energies that tie electrons to metals are published values. They shift by a few tenths of an electronvolt with the surface and its cleanliness.', assumptions: ['At most one electron is freed by each portion of light.', 'The plate is clean and in a vacuum.'], limitations: ['In a real plate far fewer portions free an electron, often less than one in a thousand.', 'Electrons and portions of light are drawn as balls and flashes. They are neither.', 'Speeds are slowed down so that the eye can follow.'], references: [{ text: 'Einstein 1905, Über einen die Erzeugung und Verwandlung des Lichtes betreffenden heuristischen Gesichtspunkt, Annalen der Physik 322, 132', url: 'https://doi.org/10.1002/andp.19053220607' }, { text: 'Millikan 1916, A direct photoelectric determination of Planck’s h, Physical Review 7, 355', url: 'https://doi.org/10.1103/PhysRev.7.355' }, { text: 'Michaelson 1977, The work function of the elements and its periodicity, Journal of Applied Physics 48, 4729', url: 'https://doi.org/10.1063/1.323539' }] },
  create({ engine: e, params: p, seed }) {
    e.studio(0.6, 1.3); e.background('#0b1734', '#03060f'); e.setBloom(0.6, 0.7, 0.5); e.fit(2.65, V(0.1, 0.35, 0), V(0.35, 0.3, 1), 0, 3.1)
    const plate = put(e.root, solid(new THREE.BoxGeometry(0.22, 2.4, 2.2), paint('#c9cdd8', { metalness: 0.85, roughness: 0.3 })), -2.2, 0, 0), wall = put(e.root, solid(new THREE.BoxGeometry(0.12, 2.4, 2.2), paint('#5a6f9c', { metalness: 0.7, roughness: 0.35 })), 2.5, 0, 0); plate.name = 'Metal plate'; wall.name = 'Collector'; const tube = put(e.root, solid(new THREE.CylinderGeometry(1.75, 1.75, 5.6, 64, 1, true).rotateZ(Math.PI / 2), glass('#9cc4ff', 0.025)), 0.15); void tube
    const wire = line([-2.2, -1.2, 0, -2.2, -2.15, 0, -0.35, -2.15, 0], '#ffcf8a', 3), wire2 = line([2.5, -1.2, 0, 2.5, -2.15, 0, 0.55, -2.15, 0], '#ffcf8a', 3); e.root.add(wire, wire2); const meter = put(e.root, solid(new THREE.CylinderGeometry(0.42, 0.42, 0.16, 48).rotateX(Math.PI / 2), paint('#22365f')), 0.1, -2.15, 0); meter.name = 'Meter'; const hand = put(e.root, solid(new THREE.BoxGeometry(0.03, 0.34, 0.03).translate(0, 0.17, 0), new THREE.MeshBasicMaterial({ color: 0xffb347 })), 0.1, -2.25, 0.12)
    const mt = e.label('', plate, { offset: [0, 1.4, 0], priority: 6 }); e.label('Collector', wall, { offset: [0, 1.4, 0], priority: 4 }); e.label('Meter for the current', V(0.1, -2.72, 0), { cls: 'axis' })
    interface Q { o: THREE.Object3D; on: boolean; x: number; y: number; z: number; vx: number; vy: number; vz: number; t: number }
    const mk = (n: number, f: () => THREE.Object3D): Q[] => Array.from({ length: n }, () => { const o = f(); o.visible = false; e.root.add(o); return { o, on: false, x: 0, y: 0, z: 0, vx: 0, vy: 0, vz: 0, t: 0 } }), lm = new THREE.MeshBasicMaterial({ color: 0xffffff }), sm: THREE.SpriteMaterial[] = []
    const ph = mk(90, () => { const o = new THREE.Group(), s = glowSprite('#fff', 0.34, 0.9); sm.push(s.material as THREE.SpriteMaterial); o.add(s, solid(new THREE.CapsuleGeometry(0.022, 0.2, 4, 10).rotateZ(Math.atan2(0.9, -1.5) + Math.PI / 2), lm)); return o }), em = paint('#5fd0ff', { emissive: '#2aa8ff', emissiveIntensity: 0.9 }), el = mk(140, () => solid(new THREE.SphereGeometry(0.055, 20, 14), em)); let R = rng(seed), due = 0, sent = 0, freed = 0, got = 0, back = 0, t = 0; const hits: number[] = []
    const D = V(-1.5, -0.9, -0.25).normalize(), K = () => kick(p.nm, p.metal), pace = (eV: number) => 1.9 * Math.sqrt(eV), acc = () => (p.U / 4.4) * (1.9 ** 2 / 2)
    const look = () => { const c = p.nm < 385 ? [0.62, 0.45, 1] : p.nm > 740 ? [0.55, 0.05, 0.05] : spectral(p.nm), q = new THREE.Color(c[0], c[1], c[2]); lm.color.copy(q).lerp(new THREE.Color(1, 1, 1), 0.35); sm.forEach(m => m.color.copy(q)); (plate.material as THREE.MeshPhysicalMaterial).color.set(METALS[p.metal][2]); mt.set(`${METALS[p.metal][0][0].toUpperCase()}${METALS[p.metal][0].slice(1)}`) }
    const start = () => { R = rng(seed * 5 + 2); due = sent = freed = got = back = t = 0; hits.length = 0; for (const q of [...ph, ...el]) { q.on = false; q.o.visible = false } look() }, count = () => { sent = freed = got = back = 0; hits.length = 0; t = 0 }
    start()
    return {
      update(dt) {
        t += dt; due += dt * p.I * 0.32; while (due > 1) { due--; const q = ph.find(k => !k.on); if (!q) break; const y = -0.9 + 1.8 * R(), z = -0.8 + 1.6 * R(), d = 3.4; Object.assign(q, { on: true, x: -2.09 - D.x * d, y: y - D.y * d, z: z - D.z * d, vx: D.x * 3.4, vy: D.y * 3.4, vz: D.z * 3.4 }); sent++ }
        for (const q of ph) if (q.on) { q.x += q.vx * dt; q.y += q.vy * dt; q.z += q.vz * dt; if (q.x < -2.09) { q.on = false; q.o.visible = false; if (K() > 0 && R() < 0.25) { const f = el.find(k => !k.on), E = K() * (1 - 0.6 * R() * R()); if (f) { const a = (R() - 0.5) * 0.5, b = (R() - 0.5) * 0.5, v = p.U > 0 ? pace(E) : Math.max(0.35, pace(E)) /* the slowest would take minutes to cross */; Object.assign(f, { on: true, x: -2.05, y: q.y, z: q.z, vx: v * Math.cos(a) * Math.cos(b), vy: v * Math.sin(a), vz: v * Math.sin(b), t: 0 }); freed++ } } } else { q.o.visible = true; q.o.position.set(q.x, q.y, q.z) } }
        for (const q of el) if (q.on) { q.vx -= acc() * dt * 1; q.x += q.vx * dt; q.y += q.vy * dt; q.z += q.vz * dt; q.t += dt; const end = q.x > 2.42, ret = q.x < -2.07; if (end || ret || q.t > 60) { q.on = false; q.o.visible = false; if (end) { got++; hits.push(t) } else back++ } else { q.o.visible = true; q.o.position.set(q.x, Math.max(-1.6, Math.min(1.6, q.y)), Math.max(-1.6, Math.min(1.6, q.z))) } }
        while (hits.length && hits[0] < t - 4) hits.shift(); hand.rotation.z += (0.9 - Math.min(1.8, hits.length * 0.06) - hand.rotation.z) * Math.min(1, dt * 4)
      },
      param(k) { look(); if (k !== 'I') count() }, reset: start,
      readouts: () => { const E = portion(p.nm), k = K(); return [{ key: 'E', label: 'Energy of one portion of light', value: E, unit: 'eV', digits: 3 }, { key: 'W', label: 'Needed to leave the metal', value: METALS[p.metal][1], unit: 'eV', digits: 3 }, { key: 'K', label: 'Left over for speed', value: Math.max(0, k), unit: 'eV', digits: 3 }, { key: 'v', label: 'Fastest electrons', value: k > 0 ? Math.sqrt((2 * k * QE) / ME) / 1000 : 0, unit: 'km/s', digits: 3 }, { key: 'freed', label: 'Electrons set free', value: freed }, { key: 'got', label: 'Electrons that arrived', value: got }, { key: 'sent', label: 'Portions of light sent', value: sent }] },
      charts: [{ id: 'line', title: 'Energy of the fastest electrons', x: 'frequency of the light, 10¹⁴ Hz', y: 'electronvolts', xMin: 4, xMax: 20, yMin: 0, yMax: 6, series: () => Object.entries(METALS).filter(([k]) => k === p.metal || k === 'Zn').map(([k, [n]]) => { const x = Array.from({ length: 81 }, (_, i) => 4 + i * 0.2); return { name: n[0].toUpperCase() + n.slice(1), x, y: x.map(f => Math.max(0, (H * f * 1e14) / QE - METALS[k][1])), dash: k !== p.metal } }), mark: () => C / (p.nm * 1e-9) / 1e14 }],
    }
  },
} satisfies Experiment
