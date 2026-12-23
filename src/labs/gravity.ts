import * as THREE from 'three'
import type { Experiment } from '@/core/experiment'
import { Track } from '@/core/experiment'
import { NBody, type Scheme } from '@/science/nbody'
import { elements, type Vec3 } from '@/science/orbital'
import { GLOW, Trails, arrow, glowSprite, rimMaterial } from '@/core/viz'
import { fmt } from '@/core/units'

const G0 = 4 * Math.PI ** 2, KMS = 4.74047
const names = ['Body A', 'Body B', 'Body C']
export default {
  params: [
    { key: 'setup', label: 'Arrangement', type: 'select', value: 'orbit', group: 'System', options: [['orbit', 'Orbit you design'], ['figure8', 'Figure-eight choreography'], ['lagrange', 'Lagrange triangle'], ['cluster', 'Small star cluster']] },
    { key: 'third', label: 'Add a third body', type: 'toggle', value: false, group: 'System', when: p => p.setup === 'orbit' },
    { key: 'm1', label: 'Mass of A', symbol: 'm₁', type: 'range', value: 1, min: 0.05, max: 20, log: true, unit: 'M☉', group: 'Masses' },
    { key: 'm2', label: 'Mass of B', symbol: 'm₂', type: 'range', value: 0.3, min: 0.000003, max: 20, log: true, unit: 'M☉', group: 'Masses', when: p => p.setup === 'orbit' || p.setup === 'lagrange' },
    { key: 'm3', label: 'Mass of C', symbol: 'm₃', type: 'range', value: 0.02, min: 0.000003, max: 20, log: true, unit: 'M☉', group: 'Masses', when: p => p.setup === 'lagrange' || (p.setup === 'orbit' && p.third) },
    { key: 'd', label: 'Starting separation', symbol: 'r₀', type: 'range', value: 1.5, min: 0.2, max: 6, step: 0.05, unit: 'au', group: 'Launch' },
    { key: 'v', label: 'Launch speed', symbol: 'v/v꜀', type: 'range', value: 0.85, min: 0, max: 1.7, step: 0.01, unit: '× circular', group: 'Launch', help: '1 gives a circle, 1.414 is escape speed.', when: p => p.setup === 'orbit' },
    { key: 'tilt', label: 'Tilt of C’s orbit', type: 'range', value: 25, min: 0, max: 90, step: 1, unit: '°', group: 'Launch', when: p => p.setup === 'orbit' && p.third },
    { key: 'g', label: 'Strength of gravity', symbol: 'G', type: 'range', value: 1, min: 0.1, max: 4, step: 0.05, unit: '× real', group: 'Law' },
    { key: 'scheme', label: 'Integrator', type: 'select', value: 'yoshida4', options: [['yoshida4', 'Yoshida, 4th order symplectic'], ['leapfrog', 'Leapfrog, 2nd order symplectic'], ['rk4', 'Runge–Kutta 4'], ['euler', 'Euler (drifts badly)']], group: 'Law' },
    { key: 'dt', label: 'Time step', type: 'range', value: 0.0005, min: 0.00005, max: 0.02, log: true, unit: 'yr', group: 'Law' },
    { key: 'well', label: 'Show potential surface', type: 'toggle', value: true, group: 'Display' },
    { key: 'vec', label: 'Show velocity and force', type: 'toggle', value: true, group: 'Display' },
  ],
  presets: [
    { name: 'Eccentric binary', set: { setup: 'orbit', third: false, m1: 1, m2: 0.3, d: 1.5, v: 0.85, g: 1, scheme: 'yoshida4', dt: 0.0005 } },
    { name: 'Sun and Earth', set: { setup: 'orbit', third: false, m1: 1, m2: 0.000003, d: 1, v: 1, g: 1, scheme: 'yoshida4', dt: 0.0005 } },
    { name: 'Escape', set: { setup: 'orbit', third: false, m1: 1, m2: 0.01, d: 1, v: 1.45, g: 1, scheme: 'yoshida4', dt: 0.0005 } },
    { name: 'Star, planet, companion', set: { setup: 'orbit', third: true, m1: 1, m2: 0.001, m3: 0.4, d: 1, v: 1, tilt: 40, g: 1, scheme: 'yoshida4', dt: 0.0004 } },
    { name: 'Figure eight', set: { setup: 'figure8', m1: 1, d: 1.5, g: 1, scheme: 'yoshida4', dt: 0.0005 } },
    { name: 'Euler goes wrong', set: { setup: 'orbit', third: false, m1: 1, m2: 0.1, d: 1, v: 0.9, g: 1, scheme: 'euler', dt: 0.002 } },
  ],
  speeds: [0.1, 0.25, 0.5, 1, 2, 4],
  method: {
    version: '1.0', engine: 'SCIENCE direct-summation N-body', numerics: 'Every pair is summed. Fourth-order Yoshida composition of leapfrog by default; leapfrog, RK4 and Euler are offered to compare errors.', timestep: 'Fixed, set by you in years', resolution: 'Double precision', initial: 'Centre-of-mass frame; launch perpendicular to the separation',
    evidence: ['simulated'], evidenceNote: 'Newtonian point masses integrated in this browser.', uncertainty: 'The energy error graph shows the accumulated numerical error directly.',
    assumptions: ['Bodies are point masses that never touch', 'Newtonian gravity, no relativity, no tides', 'Units: astronomical unit, year, solar mass, so G = 4π²'],
    limitations: ['A fixed step loses accuracy in very close encounters', 'The surface shows the potential of the bodies in the orbital plane, not the curvature of spacetime', 'Drawn sizes are not to scale'],
    references: [{ text: 'Yoshida 1990, Phys. Lett. A 150, 262', url: 'https://doi.org/10.1016/0375-9601(90)90092-3' }, { text: 'Chenciner & Montgomery 2000, Ann. Math. 152, 881 (figure-eight orbit)', url: 'https://arxiv.org/abs/math/0011268' }],
  },
  guide: [
    { title: 'Start with a circle', text: 'At exactly the circular speed, gravity bends the path just enough to close on itself. Watch the separation graph: it stays flat.', set: { setup: 'orbit', third: false, m1: 1, m2: 0.01, d: 1, v: 1, g: 1 }, play: true },
    { title: 'Slow it down', text: 'Lower the launch speed to 0.6. The orbit becomes an ellipse and the body moves fastest where it is closest: Kepler’s second law.', check: { ask: 'Make an orbit with eccentricity above 0.5 that is still bound.', test: (_p, r) => Number(r.e) > 0.5 && Number(r.e) < 1 } },
    { title: 'Find escape speed', text: 'Raise the launch speed until the orbit never returns. Theory says √2 = 1.414 times circular speed.', check: { ask: 'Launch at a speed that escapes.', test: (_p, r) => Number(r.e) >= 1 } },
    { title: 'Three bodies', text: 'Two bodies always repeat. Add a third and the motion can become chaotic: tiny changes at launch lead to completely different futures.', set: { third: true, m2: 0.5, m3: 0.4, v: 1, d: 1.2, tilt: 10 }, play: true },
    { title: 'Do not trust the computer blindly', text: 'Switch the integrator to Euler. The orbit spirals outward and energy grows, although the physics has not changed. That is numerical error, and it is why the energy graph is here.', set: { setup: 'orbit', third: false, scheme: 'euler', dt: 0.002, v: 0.9, m2: 0.1, d: 1 }, play: true },
  ],
  create({ engine: e, params: p, select, seed }) {
    e.setBloom(0.5, 0.7, 0.7); e.studio(0.35, 0.6); e.background('#070d22', '#02040b')
    const track = new Track(2, 1200); let sys: NBody, E0 = 1, L0 = 1, trails: Trails | null = null, bodies: THREE.Mesh[] = [], halos: THREE.Sprite[] = [], tags: { remove(): void }[] = [], acc = 0, tAcc = 0, size = 2, count = 0, T0 = 1
    const group = new THREE.Group(), vA = [0, 1, 2].map(i => arrow(new THREE.Vector3(), new THREE.Vector3(0, 1, 0), GLOW[i], 0.012)), fA = [0, 1, 2].map(() => arrow(new THREE.Vector3(), new THREE.Vector3(0, 1, 0), 0xe8effc, 0.008)); e.root.add(group, ...vA, ...fA)
    const well = new THREE.Mesh(new THREE.PlaneGeometry(1, 1, 220, 220).rotateX(-Math.PI / 2), new THREE.ShaderMaterial({ transparent: true, side: THREE.DoubleSide, depthWrite: false, uniforms: { uM: { value: Array.from({ length: 8 }, () => new THREE.Vector4()) }, uS: { value: 1 }, uN: { value: 1 }, uK: { value: 1 } },
      vertexShader: 'uniform vec4 uM[8]; uniform float uS,uN; varying vec3 vP; varying float vH; void main(){ vec3 p=(modelMatrix*vec4(position,1.)).xyz; float f=0.; for(int i=0;i<8;i++){ if(uM[i].w<=0.) continue; f-=uM[i].w/sqrt(dot(p-uM[i].xyz,p-uM[i].xyz)+uS*uS*.012); } vH=f/uN; p.y+=uS*1.1*(max(vH,-3.2)*.42)-uS*.02; vP=p; gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }',
      fragmentShader: 'uniform float uK,uS; varying vec3 vP; varying float vH; float g(vec2 q){ vec2 a=abs(fract(q-.5)-.5)/fwidth(q); return 1.-min(min(a.x,a.y),1.); } void main(){ float r=length(vP.xz)/(uS*3.); float a=(g(vP.xz/uK)*.5+g(vP.xz/uK*4.)*.14)*smoothstep(1.,.35,r); float d=clamp(-vH*.34,0.,1.); vec3 c=mix(vec3(.12,.22,.62),vec3(.26,.85,1.),d); gl_FragColor=vec4(c*(.7+d*1.3),a*(.45+d)); }' })); well.frustumCulled = false; e.root.add(well)
    const setup = () => {
      const G = G0 * p.g; let m: number[], x: number[][], v: number[][]
      if (p.setup === 'figure8') { const s = p.d, k = Math.sqrt((G * p.m1) / s), a = [0.97000436, 0, 0.24308753], w = [-0.93240737, 0, 0.86473146]; m = [p.m1, p.m1, p.m1]; x = [a.map(q => q * s), a.map(q => -q * s), [0, 0, 0]]; v = [w.map(q => (-q / 2) * k), w.map(q => (-q / 2) * k), w.map(q => q * k)] }
      else if (p.setup === 'lagrange') { m = [p.m1, p.m2, p.m3]; const M = m[0] + m[1] + m[2], om = Math.sqrt((G * M) / p.d ** 3), R = p.d / Math.sqrt(3); x = [0, 1, 2].map(i => [R * Math.cos((i * 2 * Math.PI) / 3), 0, R * Math.sin((i * 2 * Math.PI) / 3)]); const c = [0, 1, 2].map(k => x.reduce((s, q, i) => s + q[k] * m[i], 0) / M); v = x.map(q => [-om * (q[2] - c[2]), 0, om * (q[0] - c[0])]) }
      else if (p.setup === 'cluster') { let s = seed * 77 + 5; const R = () => { s = (s * 16807) % 2147483647; return s / 2147483647 }; m = Array.from({ length: 8 }, (_, i) => (i ? 0.15 + 0.5 * R() : p.m1)); x = m.map((_, i) => (i ? [(R() - 0.5) * 3 * p.d, (R() - 0.5) * 1.2 * p.d, (R() - 0.5) * 3 * p.d] : [0, 0, 0])); v = x.map((q, i) => { if (!i) return [0, 0, 0]; const r = Math.hypot(...q), k = Math.sqrt((G * p.m1) / r) * 0.8; return [(-q[2] / r) * k, (R() - 0.5) * k * 0.3, (q[0] / r) * k] }) }
      else { m = [p.m1, p.m2]; const vc = Math.sqrt((G * (p.m1 + p.m2)) / p.d) * p.v; x = [[0, 0, 0], [p.d, 0, 0]]; v = [[0, 0, 0], [0, 0, vc]]; if (p.third) { const r = p.d * 2.6, w = Math.sqrt((G * (p.m1 + p.m2 + p.m3)) / r), t = (p.tilt * Math.PI) / 180; m.push(p.m3); x.push([-r * Math.cos(t), r * Math.sin(t), 0]); v.push([0, 0, -w]) } }
      sys = new NBody(m, x, v, G, 0); sys.recentre(); T0 = 2 * Math.PI * Math.sqrt(p.d ** 3 / (G * m.reduce((a, b) => a + b, 0))); E0 = sys.energy().E || 1; L0 = Math.hypot(...sys.angularMomentum()) || 1; track.clear(); acc = 0; tAcc = 0
      size = Math.max(...x.map(q => Math.hypot(...q))) * (p.setup === 'orbit' && !p.third ? 1.15 : 1); const old = trails; if (old) { group.remove(old.obj); old.obj.geometry.dispose() }; bodies.forEach(b => { group.remove(b); b.geometry.dispose() }); halos.forEach(h => group.remove(h)); tags.forEach(t => t.remove())
      const Mx = Math.max(...m); trails = new Trails(m.length, 520, GLOW); group.add(trails.obj)
      bodies = m.map((q, i) => { const r = size * 0.052 * Math.max(0.28, Math.cbrt(q / Mx)), b = new THREE.Mesh(new THREE.SphereGeometry(r, 48, 32), rimMaterial({ color: GLOW[i % 6], emissive: GLOW[i % 6], emissiveIntensity: 0.35 + 0.5 * (q / Mx), roughness: 0.6, rim: GLOW[i % 6], rimStrength: 1.4 })); b.userData.pick = i; b.name = names[i] ?? `Body ${i + 1}`; group.add(b); return b })
      halos = m.map((q, i) => { const h = glowSprite(GLOW[i % 6], size * (0.16 + 0.34 * Math.cbrt(q / Mx)), 0.5); group.add(h); return h }); e.pickables = bodies; tags = m.length < 5 ? bodies.map(b => e.label(b.name, b, { priority: 2, radius: (b.geometry as THREE.SphereGeometry).parameters.radius })) : []
      well.scale.setScalar(size * 7); const u = (well.material as THREE.ShaderMaterial).uniforms; u.uS.value = size; u.uN.value = m.reduce((a, b) => a + b, 0) / (size * 0.42); u.uK.value = 10 ** Math.floor(Math.log10(size)) * (size / 10 ** Math.floor(Math.log10(size)) > 4 ? 2 : 0.5); sync(); trails.push(i => sys.x.subarray(i * 3, i * 3 + 3))
    }
    const sync = () => {
      const { x, v, m, n } = sys, u = (well.material as THREE.ShaderMaterial).uniforms.uM.value as THREE.Vector4[]; well.visible = p.well
      for (let i = 0; i < 8; i++) if (i < n) u[i].set(x[i * 3], x[i * 3 + 1], x[i * 3 + 2], m[i]); else u[i].w = 0
      bodies.forEach((b, i) => { b.position.fromArray(sys.x, i * 3); halos[i].position.copy(b.position) }); const vs = (size * 0.42) / Math.sqrt((sys.G * m.reduce((a, b) => a + b, 0)) / size)
      vA.forEach((a, i) => { a.visible = p.vec && i < n; if (a.visible) a.set(bodies[i].position, new THREE.Vector3(v[i * 3], v[i * 3 + 1], v[i * 3 + 2]).multiplyScalar(vs)) }); const am = Math.max(...Array.from({ length: n }, (_, i) => Math.hypot(sys.a[i * 3], sys.a[i * 3 + 1], sys.a[i * 3 + 2]) * m[i])) || 1
      fA.forEach((a, i) => { a.visible = p.vec && i < n; if (a.visible) a.set(bodies[i].position, new THREE.Vector3(sys.a[i * 3], sys.a[i * 3 + 1], sys.a[i * 3 + 2]).multiplyScalar((size * 0.26 * m[i]) / am)) })
    }
    const rel = () => { const { x, v } = sys, r = [0, 1, 2].map(k => x[3 + k] - x[k]) as Vec3, w = [0, 1, 2].map(k => v[3 + k] - v[k]) as Vec3; return { r, w, R: Math.hypot(...r), W: Math.hypot(...w), el: elements(sys.G * (sys.m[0] + sys.m[1]), r, w) } }
    e.onPick = h => { if (!h) return select(null); const i = h.data as number, r = () => sys.x.subarray(i * 3, i * 3 + 3), v = sys.v.subarray(i * 3, i * 3 + 3); select({ title: names[i] ?? `Body ${i + 1}`, rows: [['Mass', `${fmt(sys.m[i])} M☉ (${fmt(sys.m[i] * 1.98841e30)} kg)`], ['Speed when selected', `${fmt(Math.hypot(...v) * KMS)} km/s`], ['Distance from centre of mass', `${fmt(Math.hypot(...r()))} au`]] }) }
    setup(); e.controls.maxDistance = 200; e.fit(size * 1.25, new THREE.Vector3(0, -size * 0.12, 0), new THREE.Vector3(0.35, 0.62, 1))
    return {
      update(dt) { let want = dt * 0.35 * (size ** 1.5 / Math.sqrt(p.m1 * p.g)); want = Math.min(want, p.dt * 1500); acc += want; let n = 0; const every = Math.max(1, Math.round((T0 / 260) / p.dt)); while (acc >= p.dt && n++ < 1500) { sys.step(p.dt, p.scheme as Scheme); acc -= p.dt; if (++count % every === 0) trails!.push(i => sys.x.subarray(i * 3, i * 3 + 3)) } if (n > 1500) acc = 0
        tAcc += dt; if (tAcc > 0.016) { tAcc = 0; track.push(sys.t, rel().R, Math.abs((sys.energy().E - E0) / E0)) } sync() },
      param(k) { if (k === 'well' || k === 'vec') { sync(); return } return 'reset' },
      reset() { const s0 = size; setup(); if (Math.abs(size / s0 - 1) > 0.12) e.fit(size * 1.25, new THREE.Vector3(0, -size * 0.12, 0), new THREE.Vector3(0.35, 0.62, 1), 0.9) },
      time: () => `${sys.t.toFixed(2)} yr`,
      unit: () => 1.496e11,
      readouts() { const q = rel(), en = sys.energy(); return [{ key: 'r', label: 'Separation A to B', symbol: 'r', value: q.R, unit: 'au' }, { key: 'v', label: 'Relative speed', symbol: 'v', value: q.W * KMS, unit: 'km/s' }, { key: 'e', label: 'Eccentricity', symbol: 'e', value: q.el.e, digits: 3 }, { key: 'a', label: 'Semi-major axis', symbol: 'a', value: q.el.a > 0 ? q.el.a : 'unbound', unit: q.el.a > 0 ? 'au' : '' }, { key: 'T', label: 'Orbital period', symbol: 'T', value: q.el.a > 0 ? q.el.period : 'never returns', unit: q.el.a > 0 ? 'yr' : '' }, { key: 'dE', label: 'Energy error', value: Math.abs((en.E - E0) / E0), digits: 2 }, { key: 'dL', label: 'Angular momentum error', value: Math.abs(Math.hypot(...sys.angularMomentum()) / L0 - 1), digits: 2 }] },
      charts: [{ id: 'sep', title: 'Separation of A and B', x: 'time (yr)', y: 'distance (au)', yMin: 0, series: () => [{ name: 'Separation', x: track.x, y: track.y[0] }] }, { id: 'err', title: 'Numerical energy error', x: 'time (yr)', y: '|ΔE / E₀|', yLog: true, series: () => [{ name: 'Energy error', x: track.x, y: track.y[1].map(v => Math.max(v, 1e-16)), color: '#d07a1e' }] }],
      downloads: [{ name: 'gravity-state.csv', label: 'Current positions and velocities (CSV)', type: 'text/csv', make: () => 'body,mass_msun,x_au,y_au,z_au,vx_au_yr,vy_au_yr,vz_au_yr\n' + Array.from({ length: sys.n }, (_, i) => [names[i] ?? i + 1, sys.m[i], ...sys.x.subarray(i * 3, i * 3 + 3), ...sys.v.subarray(i * 3, i * 3 + 3)].join(',')).join('\n') + '\n' }],
    }
  },
} satisfies Experiment
