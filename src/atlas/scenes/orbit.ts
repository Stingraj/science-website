import * as THREE from 'three'
import type { Experiment } from '@/core/experiment'
import { atmosphere, ringMesh, sunMaterial } from '@/core/planets'
import { glowSprite, line, milkyWay, points, starSphere, texture } from '@/core/viz'
import { blackbody } from '@/science/astro'
import { eccentricAnomaly, positionFromElements, rotateElements, type Vec3 } from '@/science/orbital'
import { rng } from '@/science/rng'
import { JD0 } from '../kinds/sun'
import { grid, starStuff } from './kit'
import { AU_KM, MONTHS } from '../text'
import type { Ball, OrbitScene, Path } from '../types'

/** Seconds of film for one round, and for one pass close to the Sun. */
const ROUND = 14, PASS = 13, D = Math.PI / 180, TAU = 2 * Math.PI, WIDE = 3
const V = (r: Vec3, k: number, o = new THREE.Vector3()) => o.set(r[0] * k, r[2] * k, -r[1] * k)
const phase = (q: Path, jd: number, i: number) => (jd - (q.tp ?? JD0 - (0.13 + i * 0.381) * q.P)) / q.P
const place = (q: Path, jd: number, i: number): Vec3 => positionFromElements(q.a, q.e, (q.i ?? 0) * D, (q.node ?? 0) * D, (q.peri ?? 0) * D, TAU * (phase(q, jd, i) % 1))
/** The whole path, with more points where it bends most. */
function path(q: Path, k: number) { const out: number[] = [], n = 360, v = new THREE.Vector3(); for (let j = 0; j <= n; j++) { const u = (j / n) * 2 - 1, E = Math.PI * Math.sign(u) * Math.abs(u) ** (1 + q.e * 1.2); V(rotateElements(q.a * (Math.cos(E) - q.e), q.a * Math.sqrt(1 - q.e * q.e) * Math.sin(E), (q.i ?? 0) * D, (q.node ?? 0) * D, (q.peri ?? 0) * D), k, v); out.push(v.x, v.y, v.z) } return out }
/** Days from the closest point until the distance is r. */
export function daysTo(q: Path, r: number) { if (q.e < 1e-6) return q.P / 2; const c = (1 - r / q.a) / q.e; if (c <= -1) return q.P / 2; const E = Math.acos(Math.min(1, c)); return ((E - q.e * Math.sin(E)) / TAU) * q.P }
/** Share of a bright disc of radius 1 that a dark disc of radius k hides when their middles are z apart. */
export function hidden(z: number, k: number) { if (z >= 1 + k) return 0; if (z <= 1 - k) return k * k; if (z <= k - 1) return 1; const a = Math.acos((k * k + z * z - 1) / (2 * k * z)), b = Math.acos((1 + z * z - k * k) / (2 * z)); return (k * k * a + b - 0.5 * Math.sqrt(Math.max(0, 4 * z * z - (1 + z * z - k * k) ** 2))) / Math.PI }
/** Height as a share of the full height, half width as a share of the half width at the foot. */
const TOWER: [number, number][] = [[0, 1], [0.1, 0.74], [0.18, 0.58], [0.19, 0.6], [0.2, 0.52], [0.35, 0.31], [0.36, 0.33], [0.37, 0.28], [0.55, 0.16], [0.75, 0.09], [0.84, 0.07], [0.85, 0.1], [0.87, 0.06], [0.9, 0.02], [1, 0.005]]
/** A thing to compare with, 2 high, standing on y = -1. */
function standing(b: Ball) {
  if (b.name === 'Eiffel Tower') { const g = new THREE.LatheGeometry(TOWER.map(([h, w]) => new THREE.Vector2(w * Math.SQRT2, h * 2 - 1)), 4).rotateY(Math.PI / 4); return new THREE.Mesh(g.toNonIndexed(), new THREE.MeshStandardMaterial({ color: b.color, roughness: 0.6, metalness: 0.3, flatShading: true, side: THREE.DoubleSide })) }
  /* A pyramid of three faces with ragged ridges, as the real one roughly is. Snow lies on the upper half. */
  const N = 150, g = new THREE.PlaneGeometry(2, 2, N, N).rotateX(-Math.PI / 2), p = g.attributes.position, R = rng(8849), C = new Float32Array(p.count * 3), w = Array.from({ length: 26 }, (_, i) => { const f = 2.2 * 1.22 ** i, a = R() * TAU; return [f * Math.cos(a), f * Math.sin(a), R() * TAU, 0.2 / f ** 0.92] }), c = new THREE.Color()
  for (let i = 0; i < p.count; i++) { const X = p.getX(i), Z = p.getZ(i), x = X * Math.sqrt(1 - (Z * Z) / 2), z = Z * Math.sqrt(1 - (X * X) / 2), rough = w.reduce((t, [a, b, f, m]) => t + m * (1 - 2 * Math.abs(Math.sin(a * x + b * z + f))), 0), d = Math.max(...[0.5, 2.55, 4.7].map(a => x * Math.cos(a) + z * Math.sin(a))) * 1.55, r = Math.hypot(x, z), h = Math.max(0, (1 - Math.max(d, r * 0.92)) * (0.9 + 0.1 * r) + rough * 0.42 * Math.min(1, r * 6) * Math.max(0, 1 - r)); p.setXYZ(i, x, r > 0.985 ? -1 : Math.min(1, h) * 2 - 1, z); c.set(h > 0.52 + rough * 0.6 ? '#e8eef8' : b.color); C.set([c.r, c.g, c.b], i * 3) }
  g.setAttribute('color', new THREE.BufferAttribute(C, 3)); g.computeVertexNormals(); return new THREE.Mesh(g, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.95, side: THREE.DoubleSide }))
}

export const orbitLab = (s: OrbitScene): Experiment => {
  const b = s.body, me = b?.name ?? s.ball?.name ?? 'It', sun = s.centre.name === 'Sun', km = s.unit === 'km' ? 1 : AU_KM, real = b?.tp !== undefined && sun, views: [string, string][] = [...(b ? [['orbit', 'Its path'] as [string, string]] : []), ['size', 'Its size'], ...(b && s.dip ? [['dip', 'In front of its star'] as [string, string]] : [])]
  return {
    params: [
      { key: 'view', label: 'Show', type: 'select', value: b ? 'orbit' : 'size', options: views, group: 'View' },
      { key: 'near', label: 'Stay close to the Sun', type: 'toggle', value: false, group: 'View', when: p => !!s.comet && p.view === 'orbit' },
      { key: 'ride', label: 'Fly along with it', type: 'toggle', value: false, group: 'View', when: p => p.view === 'orbit' },
      { key: 'home', label: 'Lay our own planets over it', type: 'toggle', value: false, group: 'View', when: p => s.home.length > 0 && p.view === 'orbit' },
      { key: 'sway', label: 'Show the sway of the star', type: 'toggle', value: false, group: 'View', when: p => !!s.wobble && p.view === 'orbit', help: 'Drawn much too large.' },
    ],
    autoplay: true, speeds: [0.25, 0.5, 1, 2],
    method: {
      version: '1.0', engine: 'SCIENCE atlas, two-body orbits', numerics: 'Kepler’s equation is solved for every frame. The speed follows from the distance and the size of the orbit.', evidence: ['published', 'simulated', 'illustrative'], evidenceNote: 'Orbit and size are published values. The motion is computed from them. Balls without a map and the tail of a comet are drawn to explain.',
      assumptions: ['Only the central body pulls. The pull of all others is left out.', ...(s.dip ? ['The planet crosses the middle of an evenly bright star'] : []), ...(b && b.i === undefined ? ['How the orbit is turned in space is not used, and where the planets stand on their paths is not known'] : [])],
      limitations: ['Bodies are drawn too large on their paths wherever they would be too small to see', ...(sun ? ['Over many rounds the planets shift such orbits; dates far from today are rough'] : s.unit === 'km' ? ['Where the moons stand on their paths, and to which side each path leans, is not shown as it is today'] : [])], references: [],
    },
    async create({ engine: e, params: p }) {
      e.background('#081023', '#02040b'); e.setBloom(0.5, 0.86, 0.6); e.camera.near = 0.002; e.camera.updateProjectionMatrix()
      const O = new THREE.Group(), S = new THREE.Group(), T = new THREE.Group(); e.root.add(O, S, T); const sky = new THREE.Group(); sky.rotation.x = -23.44 * D /* the catalogue is laid out along the equator, the orbits along the ecliptic */; e.root.add(sky); starSphere(3000, 6.3).then(o => { sky.add(o); e.wake() }, () => {}); milkyWay(3600, 0.3).then(o => { sky.add(o); e.wake() }, () => {})
      const amb = new THREE.AmbientLight('#8fa6dc', 0.55), key = new THREE.DirectionalLight('#ffffff', 2.6), lamp = new THREE.PointLight('#fff4e2', 3, 0, 0); key.position.set(-5, 3.4, 5); e.root.add(amb, key, key.target, lamp)
      const skin = (q: Ball) => { const m = new THREE.MeshStandardMaterial({ color: q.tex ? '#ffffff' : q.color, roughness: 0.92, metalness: 0 }); if (q.tex) texture(q.tex).then(t => { m.map = t; m.needsUpdate = true; e.wake() }, () => { m.color.set(q.color) }); return m }
      const globe = (q: Ball) => { const g = new THREE.Group(), m = new THREE.Mesh(new THREE.SphereGeometry(1, 72, 48), skin(q)); g.add(m); if (!q.tex) g.add(grid('#ffffff')); if (q.ring) ringMesh(1.24, 2.27).then(r => { g.add(r); e.wake() }, () => {}); return g }
      const dead = new THREE.Vector3(), tmp = new THREE.Vector3(), tags: { l: ReturnType<typeof e.label>; on: () => boolean }[] = [], tag = (text: string, at: THREE.Vector3 | THREE.Object3D, on: () => boolean, o: Parameters<typeof e.label>[2] = {}) => { const l = e.label(text, at, o); tags.push({ l, on }); return l }
      let jd = JD0, dipT = 0, spin = 0

      /* The path */
      const u = b ? WIDE / (b.a * (1 + b.e)) : 1, hot = new THREE.Color(...blackbody(s.centre.T ?? 5600)), heart = new THREE.Group(), R0 = s.centre.R * u, glow = glowSprite(hot, 1, 0.75), mid = new THREE.Vector3()
      let core: THREE.Mesh; if (s.centre.kind === 'star') { core = new THREE.Mesh(new THREE.SphereGeometry(1, 64, 40), starStuff(hot.clone().multiplyScalar(1.7))); if (sun) texture('sun').then(t => { core.material = sunMaterial(t); e.wake() }, () => {}); heart.add(core, glow) } else { const g = globe({ name: s.centre.name, R: 1, tex: s.centre.tex, ring: s.centre.ring, color: '#b9a88f' }); core = g.children[0] as THREE.Mesh; heart.add(g) } O.add(heart)
      const track = b ? line(path(b, u), b.color, 2.4, { opacity: 0.95 }) : null; if (track) O.add(track)
      /* A name on a path of a few pixels would seem to belong to the body in the middle. */
      const broad = (q: Path) => (q.a * u * e.height) / (Math.tan((e.camera.fov * D) / 2) * Math.max(1e-6, e.camera.position.distanceTo(mid))) > 44
      tag(s.centre.name, dead, () => p.view === 'orbit', { priority: 8 })
      const kin = s.others.map((q, i) => { const l = line(path(q, u), q.faint ? '#4f7ed6' : q.color, 1.4, { opacity: 0.62 }), m = new THREE.Mesh(new THREE.SphereGeometry(1, 24, 16), new THREE.MeshStandardMaterial({ color: q.color, emissive: q.color, emissiveIntensity: 0.35, roughness: 0.8 })), at = new THREE.Vector3() /* in the scene */; O.add(l, m); const name = tag(q.name, at, () => p.view === 'orbit' && broad(q), { priority: 3 - i * 0.1, offset: [0, 0, 0] }); return { q, m, at, name } })
      const ours = new THREE.Group(); O.add(ours); for (const q of s.home) { const pts = path(q, u), k = 3 * Math.floor(pts.length / 3 / 5); ours.add(line(pts, '#5b95ff', 1.5, { opacity: 0.75 })); const h = new THREE.Vector3(pts[k], pts[k + 1], pts[k + 2]); tag(q.name, h, () => p.view === 'orbit' && !!p.home, { priority: 4 }) }
      const small = globe(s.ball ? { ...s.ball, color: s.ball.color } : { name: me, R: 1, color: b?.color ?? '#9aa3bd' }), at = new THREE.Vector3(), out = new THREE.Vector3(), UP = new THREE.Vector3(0, 1, 0), along = (s.centre.kind === 'star' ? 78 : 44) * D; if (s.ball?.shape) { const m = Math.max(...s.ball.shape); small.children.forEach(c => c.scale.multiply(new THREE.Vector3(...s.ball!.shape!).divideScalar(m))) } O.add(small); if (b) tag(me, out, () => p.view === 'orbit', { priority: 9 })
      const beacon = glowSprite(b?.color ?? '#ffffff', 1, 0.5); O.add(beacon)
      const drop = line([0, 0, 0, 0, 1, 0], b?.color ?? '#ffffff', 1.1, { opacity: 0.5 }); O.add(drop)
      const middle = b ? V(rotateElements(-b.a * b.e, 0, (b.i ?? 0) * D, (b.node ?? 0) * D, (b.peri ?? 0) * D), u) : new THREE.Vector3(), lim = b ? Math.min(b.a * (1 + b.e), 0.9 * Math.max(b.a * (1 - b.e) * 3.2, b.a * (1 - b.e) + 0.6)) : 1, tl = b ? daysTo(b, lim) : 1
      /* The tail of a comet, one long along z. It is drawn, not measured. */
      const tail = new THREE.Group(); let ion: THREE.Points | null = null, dust: THREE.Points | null = null; if (s.comet) { const R = rng(17), n = Math.round(1500 * e.detail), mk = (w: number, bend: number, c: [number, number, number]) => { const P = new Float32Array(n * 3), C = new Float32Array(n * 3); for (let i = 0; i < n; i++) { const t = R() ** 1.7, a = R() * TAU, r = (0.012 + w * t) * Math.sqrt(R()); P.set([r * Math.cos(a) - bend * t * t, r * Math.sin(a), t], i * 3); const f = (1 - t) ** 1.6 * 0.3; C.set([c[0] * f, c[1] * f, c[2] * f], i * 3) } const o = points(P, C, 3.2, { soft: 0.4 }); o.frustumCulled = false; return o }; ion = mk(0.045, 0, [0.35, 0.75, 1]); dust = mk(0.13, 0.42, [1, 0.86, 0.62]); tail.add(ion, dust); O.add(tail) }

      /* Side by side at one scale */
      const row = [...(s.ball ? [s.ball] : [{ name: me, R: 1, color: b?.color ?? '#9aa3bd' } as Ball]), ...s.beside], big = Math.max(...row.map(q => (q.shape ? Math.max(...q.shape) : q.R) * (q.ring ? 2.27 : 1))), k = 1 / big, foot = row.some((q, i) => i > 0 && q.shape), stage: { q: Ball; g: THREE.Object3D; at: THREE.Vector3; r: number }[] = []; let x = 0
      const hw = (q: Ball) => (q.shape ? Math.max(q.shape[0], q.shape[2]) : q.R) * (q.ring ? 2.27 : 1) * k, hh = (q: Ball) => (q.shape ? q.shape[1] : q.R) * k
      row.forEach((q, i) => {
        let g: THREE.Object3D; if (i === 0 && !s.ball) { g = new THREE.Group(); const c: number[] = []; for (let j = 0; j <= 96; j++) c.push(Math.cos((j / 96) * TAU), Math.sin((j / 96) * TAU), 0); const o = line(c, '#c9d5ff', 1.8, { opacity: 0.9, dashed: true }); o.name = 'outline'; g.add(o, grid('#8fa3d8')) } else if (i > 0 && q.shape) { g = standing(q); g.scale.set(q.shape[0] * k, q.shape[1] * k, q.shape[2] * k) } else { g = globe(q); if (q.shape) g.scale.set(q.shape[0] * k, q.shape[1] * k, q.shape[2] * k); else g.scale.setScalar(q.R * k); if (q.name === 'Earth' && q.tex) { const a = new THREE.Mesh(new THREE.SphereGeometry(1.035, 48, 32), atmosphere('#5aa4ff', 0.9)); ((a.material as THREE.ShaderMaterial).uniforms.sun.value as THREE.Vector3).copy(key.position); g.add(a) } }
        if (i) x += hw(q) + Math.max(0.14, 0.6 * Math.min(hw(q), hw(row[i - 1])), 0.16 * Math.max(hw(q), hw(row[i - 1]))); const c = new THREE.Vector3(x, foot ? hh(q) : 0, 0); x += hw(q); if (!i) x = hw(q); g.position.copy(c); if (q.ring) g.rotation.x = 0.42; S.add(g); stage.push({ q, g, at: c, r: Math.max(q.ring ? hh(q) * 1.45 : hw(q), hh(q)) })
      })
      const left = -hw(row[0]), W = (x - left) / 2, shift = (x + left) / 2, H = Math.max(...row.map(hh)) * (row[0].ring ? 1.1 : 1); for (const q of stage) { q.at.x -= shift; q.g.position.x -= shift; if (foot) { q.at.y -= H; q.g.position.y -= H } tag(q.q.name, new THREE.Vector3(q.at.x, q.at.y - hh(q.q) - 0.05, 0), () => p.view === 'size', { priority: 8, offset: [0, 0, 0], cls: 'below' }) }

      /* In front of the star */
      const dark = new THREE.Mesh(new THREE.SphereGeometry(1, 48, 32), new THREE.MeshBasicMaterial({ color: '#05070d' })), disc = new THREE.Mesh(new THREE.SphereGeometry(1, 96, 64), starStuff(hot.clone().multiplyScalar(1.25))), halo = glowSprite(hot, 4.6, 0.55), dip = s.dip ?? 0, reach = 1.35 + dip; dark.scale.setScalar(Math.max(dip, 1e-4)); halo.position.z = -1.5; T.add(disc, halo, dark); tag(me, dark, () => p.view === 'dip', { priority: 9, offset: [0, Math.max(0.06, dip * 1.2), 0] })
      const across = () => -reach + ((dipT % 9.6) / 8) * 2 * reach, lost = () => 100 * hidden(Math.abs(across()), dip), speed = b && !s.loose ? (TAU * b.a) / b.P / 24 : 0 /* units per hour */, clock = (z: number) => (speed ? (z * s.centre.R) / speed : z)

      const calc = () => { if (!b) return; const r = place(b, jd, 0); V(r, u, at); O.rotation.y = p.ride ? along - Math.atan2(at.x, at.z) : 0; out.copy(at).applyAxisAngle(UP, O.rotation.y); return Math.hypot(...r) }
      const view = () => {
        O.visible = p.view === 'orbit'; S.visible = p.view === 'size'; T.visible = p.view === 'dip'; ours.visible = !!p.home; lamp.visible = O.visible && s.centre.kind === 'star'; key.visible = !lamp.visible; amb.intensity = O.visible && lamp.visible ? 0.5 : 1.25; key.position.set(-4, 3, O.visible ? 5 : 6.5); for (const t of tags) t.l.visible = t.on(); calc(); e.wake()
      }
      const frameUp = () => { const { l, r, t, b: d } = e.room, tall = Math.max(0.3, (e.height - t - d) / e.height), wide = Math.max(0.25, (e.width - l - r) / e.width) * e.camera.aspect, ratio = wide / tall; if (p.view === 'orbit' && b) e.fit(b.a * u * 1.06, middle, new THREE.Vector3(0.35, 0.8, 1)); else if (p.view === 'dip') e.fit(1.3, new THREE.Vector3(), new THREE.Vector3(0, 0, 1)); else e.fit(ratio >= 1 ? Math.max(H * 1.25, (W * 1.12) / ratio) * (foot ? 1.14 : 1) : Math.max(H * 1.25 * ratio, W * 1.12), new THREE.Vector3(0, foot ? -H * 0.22 : 0, 0), new THREE.Vector3(0.2, 0.15, 1)) }
      const start = () => { jd = s.comet && b?.tp ? b.tp : JD0; dipT = 0; if (p.near && b) jd = (b.tp ?? JD0) - tl * 0.96 }
      const rate = () => (b ? (p.near ? (2 * tl) / PASS : b.P / ROUND) : 0)
      start(); view(); frameUp()
      const pull = () => { if (!b || !s.wobble) return 0; const E = eccentricAnomaly(TAU * (phase(b, jd, 0) % 1), b.e), f = 2 * Math.atan2(Math.sqrt(1 + b.e) * Math.sin(E / 2), Math.sqrt(1 - b.e) * Math.cos(E / 2)), w = (b.peri ?? 0) * D; return s.wobble * (Math.cos(w + f) + b.e * Math.cos(w)) }
      const px = (o: THREE.Vector3) => e.camera.position.distanceTo(o)
      return {
        update(dt) { spin += dt; if (p.view === 'dip') { dipT += dt; return } if (!b) return; jd += dt * rate(); if (p.near) { const c = b.tp ?? JD0; if (jd > c + tl * 0.96) jd = c - tl * 0.96 } calc() },
        frame() {
          const r = calc() ?? 0, base = s.ball || s.unit === 'km' ? 0.075 : 0.06
          if (O.visible) {
            mid.set(0, 0, 0); if (p.sway && s.wobble) mid.copy(at).setLength(Math.max(0.05, R0 * 0.5)).negate(); heart.position.copy(mid); const c = Math.max(R0, px(mid) * (s.centre.kind === 'star' ? 0.011 : 0.014)); (s.centre.kind === 'star' ? core : heart.children[0]).scale.setScalar(c); glow.scale.setScalar(c * (R0 >= c * 0.99 ? 4.2 : 9)); if (s.centre.kind === 'planet') heart.children[0].rotation.y = spin * 0.25; else core.rotation.y = spin * 0.06; const sm = core.material as THREE.ShaderMaterial; if (sm.uniforms?.t) sm.uniforms.t.value = spin
            if (b) { const room = Math.max(0.004, at.length() - c), d = Math.min(room * 0.4, Math.max(px(out) * 0.0085, p.near || s.comet ? 0 : base)); small.position.copy(at); small.scale.setScalar(d); if (s.ball?.spin) small.rotation.y = (spin * TAU * Math.sign(s.ball.spin)) / 9; beacon.position.copy(at); beacon.scale.setScalar(d * 5); const low = Math.abs(at.y) > 0.03; drop.visible = low; if (low) { drop.position.set(at.x, 0, at.z); drop.scale.set(1, at.y, 1) } }
            for (let i = 0; i < kin.length; i++) { const { q, m, at: a, name } = kin[i], fast = rate() / q.P > 1.1; name.visible = broad(q); V(place(q, fast ? JD0 : jd, i + 1), u, a); m.position.copy(a); a.applyAxisAngle(UP, O.rotation.y); m.visible = !fast; m.scale.setScalar(px(a) * 0.0062) }
            if (s.comet && b) { const q = b.a * (1 - b.e), warm = Math.min(1, (2.7 / r) ** 2), L = u * q * 3.2 * Math.min(1.5, (1.5 * q / r) ** 1.5); tail.visible = r < q * 6 && r < Math.max(6, q * 2); tail.position.copy(at); const z = tmp.copy(at).normalize(), V1 = V(place(b, jd + b.P * 1e-5, 0), u).sub(at).normalize(), X = V1.addScaledVector(z, -V1.dot(z)).normalize(), Y = new THREE.Vector3().crossVectors(z, X); tail.matrixAutoUpdate = false; tail.matrix.makeBasis(X, Y, z.clone()).scale(new THREE.Vector3(L, L, L)).setPosition(at); for (const o of [ion, dust]) (o!.material as THREE.ShaderMaterial).uniforms.uOpacity.value = 0.25 + 0.75 * warm; beacon.scale.setScalar(Math.max(px(out) * 0.05, L * 0.1)); (beacon.material as THREE.SpriteMaterial).opacity = 0.35 + 0.55 * warm }
          } else if (S.visible) stage.forEach(({ q, g }, i) => { if (q.shape && i) return; const t = g.children[0]; if (t?.name === 'outline') { const d = Math.max(1.05, px(g.position)); t.quaternion.copy(e.camera.quaternion); t.scale.setScalar(d / Math.sqrt(d * d - 1)); t.position.set(0, 0, 0); return } const y = q.spin ? (spin * TAU * Math.sign(q.spin)) / 12 : i ? spin * 0.12 : 0; for (const c of g.children) if (!(c as THREE.Mesh).geometry || (c as THREE.Mesh).geometry.type !== 'BufferGeometry' || c.type === 'LineSegments') c.rotation.y = y })
          else { /* The planet is moved towards the eye, in front of the star, and made smaller so that it covers exactly what it would cover beside the middle of the star. */ const c = e.camera.position, d = Math.max(1.5, c.length()), w = d / Math.sqrt(d * d - 1), f = Math.min(0.6, (1.25 + dip) / d); dark.position.set(across() * w, 0, 0).lerp(c, f); dark.scale.setScalar(Math.max(dip * w * (1 - f), 1e-4)) }
        },
        param(key) { if (key === 'near') { if (p.near && b) jd = (b.tp ?? JD0) - tl * 0.96 } if (key === 'view') { dipT = 0; view(); frameUp() } else view() },
        reset() { start(); view() },
        spot(n) { if (p.view === 'size') { const q = stage.find(z => z.q.name === n); return q ? { at: q.at.clone(), r: q.r } : null } if (p.view === 'dip') return n === me ? { at: dark.position.clone() } : null; if (n === me) return b ? { at: out.clone() } : null; if (n === s.centre.name || n === 'Star' || n === 'Sun') return { at: dead.clone() }; const q = kin.find(z => z.q.name === n); return q ? { at: q.at.clone() } : null },
        unit: () => (p.view === 'orbit' && b && !s.loose ? (km * 1000) / u : p.view === 'size' && s.ball ? 1000 / k : NaN),
        time: () => { if (!b || p.view !== 'orbit') return ''; if (real) { const d = new Date((jd - 2440587.5) * 864e5), y = d.getUTCFullYear(); return Number.isFinite(y) ? `${b.P < 4000 || p.near ? `${MONTHS[d.getUTCMonth()]} ` : ''}${y}` : '' } const n = (jd - JD0) / 1; return `Day ${n < 10 ? n.toFixed(2) : n < 100 ? n.toFixed(1) : Math.round(n)}` },
        readouts: () => {
          const r = calc(), out: ReturnType<NonNullable<import('@/core/experiment').LabInstance['readouts']>> = []
          if (b && r && !s.loose && p.view === 'orbit') { out.push({ key: 'r', label: sun ? 'Distance from the Sun' : s.centre.kind === 'star' ? 'Distance from its star' : `Distance from the centre of ${s.centre.name}`, value: r, unit: s.unit, digits: 4 }, { key: 'v', label: 'Speed', value: (Math.sqrt(s.mu * Math.max(0, 2 / r - 1 / b.a)) * km) / 86400, unit: 'km/s', digits: 4 }); if (sun) out.push({ key: 'sun', label: 'Sunlight, Earth = 1', value: 1 / r ** 2, digits: 3 }); if (s.centre.kind === 'planet') out.push({ key: 'wide', label: `Width of ${s.centre.name} in its sky`, value: (2 * Math.asin(Math.min(1, s.centre.R / r))) / D, unit: 'degrees', digits: 3 }) }
          if (s.wobble && p.view === 'orbit') out.push({ key: 'pull', label: 'Speed of the star towards us or away', value: pull(), unit: 'm/s', digits: 3 })
          if (s.ball && p.view === 'size') { out.push({ key: 'd', label: 'Diameter', value: 2 * s.ball.R, unit: 'km', digits: 5 }); if (s.ball.spin) out.push({ key: 'turn', label: 'One turn', value: Math.abs(s.ball.spin) / 3600, unit: 'hours', digits: 4 }) }
          if (p.view === 'dip') out.push({ key: 'lum', label: 'Starlight that arrives', value: 100 - lost(), unit: '%', digits: 6 }, { key: 'deep', label: 'Deepest dip', value: 100 * Math.min(1, dip * dip), unit: '%', digits: 3 })
          return out
        },
        charts: [
          ...(s.dip ? [{ id: 'light', title: 'Light of the star', x: speed ? 'hours from the middle' : 'star radii from the middle', y: 'change, %', yMin: -130 * Math.min(1, dip * dip), yMax: 25 * Math.min(1, dip * dip), xMin: clock(-reach), xMax: clock(reach), when: () => p.view === 'dip', mark: () => clock(Math.min(reach, across())), series: () => { const X = Array.from({ length: 161 }, (_, i) => -reach + (i / 160) * 2 * reach); return [{ name: 'Light', x: X.map(clock), y: X.map(z => -100 * hidden(Math.abs(z), dip)) }] }, note: 'The dip is worked out for an evenly bright star and a path across its middle.' }] : []),
          ...(s.wobble && b ? [{ id: 'wobble', title: 'Speed of the star', x: b.P > 1500 ? 'years' : 'days', y: 'm/s', xMin: 0, xMax: b.P / (b.P > 1500 ? 365.25 : 1), when: () => p.view === 'orbit', mark: () => (((phase(b, jd, 0) % 1) + 1) % 1) * b.P / (b.P > 1500 ? 365.25 : 1), series: () => { const keep = jd, X = Array.from({ length: 121 }, (_, i) => (i / 120) * b.P), y = X.map(t => { jd = (b.tp ?? JD0 - 0.13 * b.P) + t; return pull() }); jd = keep; return [{ name: 'Speed', x: b.P > 1500 ? X.map(t => t / 365.25) : X, y }] }, note: 'Counted from the closest point of the orbit.' }] : []),
        ],
        dispose() { tags.length = 0 },
      }
    },
  }
}
