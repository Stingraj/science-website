import * as THREE from 'three'
import type { Experiment } from '@/core/experiment'
import { glowSprite, line, rods, setLine, setRod } from '@/core/viz'
import { glass, paint, put, solid, views } from '@/core/views'
import { C, H, QE } from '@/science/constants'
import { spectral } from '@/science/colour'
import { rng } from '@/science/rng'
import { malus } from '@/science/spin'

const D = Math.PI / 180, V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z)
export const BANDS: [number, string][] = [[1e-11, 'gamma rays'], [1e-8, 'X-rays'], [3.8e-7, 'ultraviolet'], [7.5e-7, 'visible light'], [1e-3, 'infrared'], [1, 'microwaves'], [Infinity, 'radio waves']]
export const band = (m: number) => BANDS.find(b => m < b[0])![1]
const length = (m: number) => { const u: [number, string][] = [[1, 'm'], [1e-2, 'cm'], [1e-3, 'mm'], [1e-6, 'µm'], [1e-9, 'nm'], [1e-12, 'pm'], [0, 'fm']], q = u.find(k => m >= k[0])!; return `${+(m / (q[0] || 1e-15)).toPrecision(3)} ${q[1]}` }
export default {
  params: [
    { key: 'view', label: 'Show', type: 'select', value: 'wave', group: 'View', options: [['wave', 'The two fields of a light wave'], ['filters', 'Light through polarising filters']] },
    { key: 'lam', label: 'Wavelength', symbol: 'λ', type: 'range', value: 5.5e-7, min: 1e-12, max: 1000, log: true, format: length, group: 'Wave', when: p => p.view === 'wave' },
    { key: 'pol', label: 'Direction of the electric field', type: 'range', value: 0, min: 0, max: 180, step: 5, unit: '°', group: 'Wave', when: p => p.view === 'wave' },
    { key: 'mag', label: 'Show the magnetic field', type: 'toggle', value: true, group: 'Wave', when: p => p.view === 'wave' },
    { key: 'a1', label: 'First filter', type: 'range', value: 0, min: 0, max: 180, step: 5, unit: '°', group: 'Filters', when: p => p.view === 'filters' },
    { key: 'mid', label: 'Middle filter in place', type: 'toggle', value: false, group: 'Filters', when: p => p.view === 'filters' },
    { key: 'a2', label: 'Middle filter', type: 'range', value: 45, min: 0, max: 180, step: 5, unit: '°', group: 'Filters', when: p => p.view === 'filters' && p.mid },
    { key: 'a3', label: 'Last filter', type: 'range', value: 90, min: 0, max: 180, step: 5, unit: '°', group: 'Filters', when: p => p.view === 'filters' },
  ],
  presets: [{ name: 'Green light', set: { view: 'wave', lam: 5.5e-7, pol: 0, mag: true } }, { name: 'A mobile phone', note: 'About 2 gigahertz.', set: { view: 'wave', lam: 0.15 } }, { name: 'X-rays', set: { view: 'wave', lam: 5e-11 } }, { name: 'Two crossed filters', set: { view: 'filters', a1: 0, a3: 90, mid: false } }, { name: 'The third filter', set: { view: 'filters', a1: 0, a2: 45, a3: 90, mid: true } }],
  autoplay: true, speeds: [0.25, 0.5, 1, 2],
  method: { version: '1.0', engine: 'SCIENCE plane waves', numerics: 'The wave is the exact plane-wave solution of Maxwell’s equations in empty space. At each filter every photon passes or stops at random, with the chance cos² of the angle between its polarisation and the filter.', evidence: ['simulated', 'illustrative'], evidenceNote: 'Speed, frequency and energy are computed from defined constants. The arrows are drawn; nobody sees fields in the air.', assumptions: ['Filters are perfect: they swallow nothing they should let through.', 'The light that arrives is not polarised.'], limitations: ['All wavelengths are drawn with the same length on the screen. The reading gives the true one.', 'Photons are drawn as short flashes. That is a sign for “one portion”, not a picture of what a photon looks like.'], references: [{ text: 'Maxwell 1865, A dynamical theory of the electromagnetic field, Philosophical Transactions of the Royal Society 155, 459', url: 'https://doi.org/10.1098/rstl.1865.0008' }, { text: 'Dirac 1930, The Principles of Quantum Mechanics, chapter 1' }] },
  create({ engine: e, params: p, seed }) {
    e.studio(0.55, 1.2); e.background('#0a1533', '#03060f'); e.setBloom(0.5, 0.7, 0.5)
    const W = views(e, p, { wave: { r: 2.85, wide: 3.9, at: [0, 0, 0], dir: [0.5, 0.42, 1] }, filters: { r: 2.95, wide: 4.3, at: [0.1, 0, 0], dir: [0.62, 0.4, 1] } }), N = 72, L = 3.6, lam = 2.4
    const E = rods(N, { color: '#ff9a4d', emissive: '#ff7a1e', emissiveIntensity: 0.5 }, 8), B = rods(N, { color: '#5b95ff', emissive: '#2f6bff', emissiveIntensity: 0.6 }, 8), el = line([0, 0, 0, 1, 0, 0], '#ffb77f', 2.6), bl = line([0, 0, 0, 1, 0, 0], '#8fb4ff', 2.2), axis = line([-L, 0, 0, L + 0.3, 0, 0], '#9cc4ff', 1.2, { opacity: 0.6 }); W.g.wave.add(E, B, el, bl, axis)
    const eTag = W.tag('wave', 'Electric field', V(0, 0, 0), { priority: 6 }), bTag = W.tag('wave', 'Magnetic field', V(0, 0, 0), { priority: 5 }, () => p.mag); W.tag('wave', 'The way the light goes', V(L - 0.3, -0.62, 0.4), { cls: 'axis' }); let t = 0
    const wave = () => { const s = Math.sin(p.pol * D), c = Math.cos(p.pol * D), a: number[] = [], b: number[] = []; for (let i = 0; i < N; i++) { const x = -L + (2 * L * i) / (N - 1), f = Math.sin((2 * Math.PI * (x - t)) / lam) * 1.05, y = f * c, z = f * s, y2 = -f * s * 0.8, z2 = f * c * 0.8; setRod(E, i, [x, 0, 0], [x, y || 1e-5, z], 0.016); setRod(B, i, [x, 0, 0], [x, y2, z2 || 1e-5], p.mag ? 0.013 : 0); a.push(x, y, z); b.push(x, y2, z2) } E.instanceMatrix.needsUpdate = B.instanceMatrix.needsUpdate = true; setLine(el, a); setLine(bl, b); bl.visible = p.mag; const top = lam / 4 + ((t % lam) + lam) % lam - lam; (eTag.at as THREE.Vector3).set(top, 1.18 * c, 1.18 * s); (bTag.at as THREE.Vector3).set(top, -0.95 * s, 0.95 * c) }
    /* filters */
    const F = W.g.filters, disc = (x: number, n: string) => { const o = new THREE.Group(); o.add(solid(new THREE.CylinderGeometry(0.85, 0.85, 0.04, 64).rotateZ(Math.PI / 2), glass('#8fb4ff', 0.2))); o.add(solid(new THREE.TorusGeometry(0.87, 0.045, 16, 72).rotateY(Math.PI / 2), paint('#c9d6f2', { metalness: 0.6 }))); const g: number[] = []; for (let i = -6; i <= 6; i++) { const z = i * 0.12, h = Math.sqrt(Math.max(0, 0.7 - z * z)); g.push(0, -h, z, 0, h, z) } o.add(new THREE.LineSegments(new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute(g, 3)), new THREE.LineBasicMaterial({ color: 0xbfe0ff, transparent: true, opacity: 0.75 }))); o.name = n; put(F, o, x); return o }
    const d1 = disc(-1.7, 'First filter'), d2 = disc(0.1, 'Middle filter'), d3 = disc(1.9, 'Last filter'), T = [d1, d2, d3].map((d, i) => W.tag('filters', '', d, { offset: [0, 1.15, 0], priority: 6 }, () => i !== 1 || p.mid)); const lamp = put(F, solid(new THREE.SphereGeometry(0.22, 32, 24), new THREE.MeshBasicMaterial({ color: 0xfff1cf })), -3.5); lamp.add(glowSprite('#ffe2a8', 1.4, 0.8)); lamp.name = 'Lamp'; const wall = put(F, solid(new THREE.BoxGeometry(0.06, 2, 2), paint('#22365f', { roughness: 0.8 })), 3.5); const spot = glowSprite('#ffe2a8', 1.7, 0); spot.position.set(3.44, 0, 0); F.add(spot, wall)
    interface Ph { o: THREE.Group; x: number; a: number; dead: number; y: number; z: number; on: boolean }
    const pool: Ph[] = Array.from({ length: 70 }, () => { const o = new THREE.Group(); o.add(glowSprite('#ffd98a', 0.26, 0.95)); const b = solid(new THREE.BoxGeometry(0.02, 0.34, 0.02), new THREE.MeshBasicMaterial({ color: 0xfff3d6 })); o.add(b); o.visible = false; F.add(o); return { o, x: 0, a: 0, dead: 0, y: 0, z: 0, on: false } }), n = [0, 0, 0, 0]; let R = rng(seed), due = 0
    const chain = () => [p.a1, ...(p.mid ? [p.a2] : []), p.a3] as number[], turn = () => { d1.rotation.x = p.a1 * D; d2.rotation.x = p.a2 * D; d3.rotation.x = p.a3 * D; d2.visible = p.mid; T[0].set(`${p.a1}°`); T[1].set(`${p.a2}°`); T[2].set(`${p.a3}°`); W.sync() }, share = () => { const c = chain(); let s = 0.5; for (let i = 1; i < c.length; i++) s *= malus(c[i] - c[i - 1]); return s }
    const start = () => { t = 0; n.fill(0); R = rng(seed * 7 + 1); due = 0; pool.forEach(q => { q.on = false; q.o.visible = false }); turn(); wave() }
    const stops = () => [[-1.7, p.a1, 1], ...(p.mid ? [[0.1, p.a2, 2]] : []), [1.9, p.a3, 3]]
    start(); W.show(true); const speed = 1.7
    return {
      update(dt) {
        if (p.view === 'wave') { t += dt * 0.9; wave(); return }
        due += dt * 16; while (due > 1) { due--; const q = pool.find(k => !k.on); if (q) { q.on = true; q.x = -3.3; q.a = R() * 180; q.dead = 0; const r = Math.sqrt(R()) * 0.5, w = R() * 6.283; q.y = r * Math.cos(w); q.z = r * Math.sin(w); n[0]++ } }
        for (const q of pool) { if (!q.on) continue; if (q.dead) { q.dead += dt; if (q.dead > 0.35) { q.on = false; q.o.visible = false; continue } } else { const x = q.x + dt * speed; for (const [at, a, k] of stops()) if (q.x < at && x >= at) { if (R() < malus(q.a - a)) { q.a = a; n[k]++ } else { q.dead = 1e-3; q.x = at; break } } if (!q.dead) q.x = x; if (q.x > 3.4) { q.on = false; q.o.visible = false; (spot.material as THREE.SpriteMaterial).opacity = Math.min(0.9, (spot.material as THREE.SpriteMaterial).opacity + 0.12); continue } } q.o.visible = true; q.o.position.set(q.x, q.y, q.z); q.o.rotation.x = q.a * D; q.o.scale.setScalar(q.dead ? Math.max(0.01, 1 - q.dead / 0.35) : 1) }
      },
      frame(dt) { const m = spot.material as THREE.SpriteMaterial; m.opacity = Math.max(share() * 0.35, m.opacity - dt * 0.5); if (p.view === 'wave') { const c = p.lam > 3.8e-7 && p.lam < 7.5e-7 ? new THREE.Color(...spectral(p.lam * 1e9)) : new THREE.Color('#ff9a4d'), k = E.material as THREE.MeshPhysicalMaterial; (el.material as unknown as { color: THREE.Color }).color.copy(c).lerp(new THREE.Color(1, 1, 1), 0.35); k.color.copy(c); k.emissive.copy(c).multiplyScalar(0.5) } },
      param(k) { if (k === 'view') { W.show(); start() } else if (p.view === 'filters') { n.fill(0); turn() } else { W.sync(); wave() } }, reset: start,
      readouts: () => p.view === 'wave' ? [{ key: 'band', label: 'We call it', value: band(p.lam) }, { key: 'len', label: 'Wavelength', symbol: 'λ', value: length(p.lam) }, { key: 'f', label: 'Swings each second', symbol: 'f', value: C / p.lam, unit: 'Hz', digits: 3 }, { key: 'eV', label: 'Energy of one portion', value: (H * C) / p.lam / QE, unit: 'eV', digits: 3 }, { key: 'c', label: 'Speed', value: C / 1000, unit: 'km/s', digits: 6 }]
        : [{ key: 'n0', label: 'Photons sent', value: n[0] }, { key: 'n1', label: 'Through the first filter', value: n[1] }, ...(p.mid ? [{ key: 'n2', label: 'Through the middle filter', value: n[2] }] : []), { key: 'n3', label: 'Through the last filter', value: n[3] }, { key: 'law', label: 'The rule expects', value: 100 * share() < 1e-9 ? 0 : 100 * share(), unit: '%', digits: 3 }],
      charts: [{ id: 'malus', title: 'What a second filter lets through', x: 'angle between the filters, degrees', y: 'share, %', xMin: 0, xMax: 180, yMin: 0, yMax: 100, when: () => p.view === 'filters', series: () => { const x = Array.from({ length: 91 }, (_, i) => i * 2); return [{ name: 'cos²', x, y: x.map(a => 100 * malus(a)) }] }, mark: () => { const c = chain(); return Math.abs(c[1] - c[0]) } }],
    }
  },
} satisfies Experiment
