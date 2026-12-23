import * as THREE from 'three'
import type { Experiment } from '@/core/experiment'
import { fmt } from '@/core/units'
import { glowSprite, line, milkyWay, starData, wires } from '@/core/viz'
import { blackbody, bvToT } from '@/science/astro'
import { LY } from '../text'
import type { StarScene } from '../types'
import { get } from '../get'
import { frameRow, starStuff } from './kit'

/** Magnitude of the Sun from a distance of 10 parsecs. */
const SUN = 4.83, FAR = 900
export const starLab = (s: StarScene): Experiment => ({
  params: [
    { key: 'view', label: 'Show', type: 'select', value: 'sky', options: [['sky', 'The way there'], ['back', 'The way back'], ...(s.R ? [['size', 'Beside the Sun'] as [string, string]] : [])], group: 'View' },
    { key: 'way', label: 'How far we have gone', type: 'range', value: 0, min: 0, max: 0.94, step: 0.005, group: 'View', format: v => `${Math.round(v * 100)}%`, when: p => p.view !== 'size' },
  ],
  autoplay: true, speeds: [0.5, 1, 2],
  method: { version: '1.0', engine: 'HYG star catalogue 4.1', numerics: 'Every star stands at its measured place. Direction and brightness are worked out anew for wherever we are.', resolution: '24 292 stars', evidence: ['published', 'illustrative'], evidenceNote: 'Places and brightness are from the catalogue. The size of the star is estimated from brightness and colour.', assumptions: ['No dust dims the light on the way', 'The stars stand still during the flight'], limitations: ['Stars too faint for the catalogue are missing, so the sky far from the Sun is emptier than it really is', 'Dots of bright stars are drawn larger; to the eye all are points'], references: [] },
  async create({ engine: e, params: p }) {
    const [B, J, mw] = await Promise.all([starData(), get('stars.json'), milkyWay(3500, 0.4)]), n = B.length / 6; e.background('#02040c', '#000103'); e.setBloom(0.5, 0.6, 0.6); e.camera.near = 0.002
    const P = new THREE.Vector3(B[s.index * 6], B[s.index * 6 + 2], -B[s.index * 6 + 1]), far = P.length(), dir = P.clone().normalize(), Mv = B[s.index * 6 + 4], names = new Map<number, string>(J.names.map((q: [number, string]) => [q[0], q[1].replace(/'/g, '’')])), me = names.get(s.index) ?? 'The star', hot = new THREE.Color(...blackbody(s.T))
    const A = new THREE.Group(), S = new THREE.Group(); e.root.add(A, S); A.add(mw)
    /* The catalogue, seen from any place. The last point is the Sun. */
    const X = new Float32Array((n + 1) * 3), C = new Float32Array((n + 1) * 3), M = new Float32Array(n + 1), mine = new Float32Array(n + 1); for (let i = 0; i < n; i++) { X.set([B[i * 6], B[i * 6 + 2], -B[i * 6 + 1]], i * 3); C.set(blackbody(bvToT(Math.max(-0.35, Math.min(2, B[i * 6 + 5] || 0.6)))), i * 3); M[i] = B[i * 6 + 4] } C.set([1, 0.93, 0.82], n * 3); M[n] = SUN; mine[s.index] = 1; mine[n] = 1
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(X, 3)); g.setAttribute('color', new THREE.BufferAttribute(C, 3)); g.setAttribute('aM', new THREE.BufferAttribute(M, 1)); g.setAttribute('aMe', new THREE.BufferAttribute(mine, 1))
    const mat = new THREE.ShaderMaterial({ uniforms: { at: { value: new THREE.Vector3() }, px: { value: 1 } }, vertexColors: true, transparent: true, depthWrite: false, depthTest: false, blending: THREE.AdditiveBlending,
      vertexShader: `attribute float aM,aMe; uniform vec3 at; uniform float px; varying vec3 vC; void main(){ vec3 r=position-at; float d=max(length(r),1e-5), m=aM+5.*(log(d)/log(10.)-1.); if(aMe>.5&&d>1e-3) m=min(m,3.2); gl_Position=projectionMatrix*vec4(mat3(viewMatrix)*(r/d)*${FAR}.,1.); float b=clamp(.2+.8*pow(10.,-.17*max(m,-1.)),0.,1.); vC=color*b; gl_PointSize=(m>6.6||d<2e-5)?0.:px*clamp(8.4-1.05*m,1.3,17.); if(m>6.6) gl_Position=vec4(2.,2.,2.,1.); }`,
      fragmentShader: 'varying vec3 vC; void main(){ float d=length(gl_PointCoord-.5)*2.; if(d>1.) discard; gl_FragColor=vec4(vC,pow(1.-d,1.3));\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}' })
    const cloud = new THREE.Points(g, mat); cloud.frustumCulled = false; cloud.onBeforeRender = r => { mat.uniforms.px.value = r.getPixelRatio() }; A.add(cloud)
    /* The figure of its constellation, bending as we move */
    const legs: number[] = []; for (const l of (J.lines[s.con] ?? []) as number[][]) for (let i = 1; i < l.length; i++) legs.push(l[i - 1], l[i]); const L = new Float32Array(legs.length * 3), figure = wires(L, '#7aa8ff', { opacity: 0.6 }); figure.frustumCulled = false; if (legs.length) A.add(figure)
    const here = new THREE.Vector3(), t = new THREE.Vector3(), star = dir.clone().multiplyScalar(FAR), home = dir.clone().multiplyScalar(-FAR), flare = glowSprite(hot, 1, 0.9), mark = line(Array.from({ length: 65 }, (_, i) => [Math.cos((i / 64) * 2 * Math.PI), Math.sin((i / 64) * 2 * Math.PI), 0]).flat(), '#ffd38a', 1.8, { opacity: 0.9 }), tag = e.label(me, star, { priority: 9, cls: 'callout' }), back = e.label('The Sun', home, { priority: 9, cls: 'callout' })
    A.add(flare, mark); const near = [...new Set(legs)].filter(i => names.has(i) && i !== s.index).slice(0, 7).map(i => ({ i, at: new THREE.Vector3(), l: null as ReturnType<typeof e.label> | null })); for (const q of near) q.l = e.label(names.get(q.i)!, q.at, { cls: 'faint', priority: 2 })
    const see = () => 5 * Math.log10(Math.max(1e-6, (1 - p.way) * far) / 10) + Mv, sunny = () => SUN + 5 * Math.log10(Math.max(1e-9, p.way * far) / 10)
    const move = () => { here.copy(P).multiplyScalar(p.way); mat.uniforms.at.value.copy(here); for (let k = 0; k < legs.length; k++) { t.set(X[legs[k] * 3], X[legs[k] * 3 + 1], X[legs[k] * 3 + 2]).sub(here).normalize().multiplyScalar(FAR); L.set([t.x, t.y, t.z], k * 3) } figure.geometry.attributes.position.needsUpdate = true; for (const q of near) q.at.set(X[q.i * 3], X[q.i * 3 + 1], X[q.i * 3 + 2]).sub(here).normalize().multiplyScalar(FAR); e.wake() }
    /* Beside the Sun, at one scale */
    const R = s.R ?? 1, big = Math.max(R, 1), a = R / big, b = 1 / big, gap = 0.16, W = a + b + gap / 2, xs = -W + a, xo = W - b, ball = new THREE.Mesh(new THREE.SphereGeometry(a, 96, 64), starStuff(hot.clone().multiplyScalar(1.45))), sun = new THREE.Mesh(new THREE.SphereGeometry(b, 64, 40), starStuff(new THREE.Color(...blackbody(5772)).multiplyScalar(1.45))), halo = glowSprite(hot, a * 3.6, 0.4); ball.position.x = halo.position.x = xs; sun.position.x = xo; halo.position.z = -a; S.add(ball, sun, halo)
    const tiny = Math.min(a, b) < 0.02, ringed = tiny ? line(Array.from({ length: 49 }, (_, i) => [0.045 * Math.cos((i / 48) * 2 * Math.PI) + (a < b ? xs : xo), 0.045 * Math.sin((i / 48) * 2 * Math.PI), 0]).flat(), '#ffd38a', 1.6) : null; if (ringed) S.add(ringed); const one = e.label(me, new THREE.Vector3(xs, -Math.max(a, 0.05) - 0.05, 0), { cls: 'below', priority: 8 }), two = e.label('The Sun', new THREE.Vector3(xo, -Math.max(b, 0.05) - 0.05, 0), { cls: 'below', priority: 8 })
    const view = () => {
      const size = p.view === 'size', b = p.view === 'back'; A.visible = !size; S.visible = size; one.visible = two.visible = size; tag.visible = p.view === 'sky'; back.visible = b; for (const q of near) q.l!.visible = p.view === 'sky'; mark.visible = !size; flare.visible = p.view === 'sky'
      const k = e.controls; if (size) { k.minDistance = 0.02; k.maxDistance = 60; k.rotateSpeed = 0.7; e.camera.fov = 42; e.camera.updateProjectionMatrix(); e.fit(frameRow(e, W * 1.08, 1.2), new THREE.Vector3(), new THREE.Vector3(0.15, 0.1, 1)) } else { k.minDistance = 0.8; k.maxDistance = 1.25; k.rotateSpeed = -0.35; e.camera.fov = 56; e.camera.updateProjectionMatrix(); e.flyTo(dir.clone().multiplyScalar(b ? 1 : -1), new THREE.Vector3(), 0) } k.enablePan = false; move()
    }
    view(); let spin = 0
    return {
      update(dt) { spin += dt },
      frame() {
        if (!A.visible) { ball.rotation.y = spin * 0.05; return } const c = e.camera, h = 2 * FAR * Math.tan((c.fov * Math.PI) / 360) / e.height, b = p.view === 'back', o = b ? home : star; mw.position.copy(c.position); mark.position.copy(o).add(c.position); mark.quaternion.copy(c.quaternion); const m = b ? sunny() : see(); mark.scale.setScalar(h * (24 + Math.max(0, -m) * 5)); flare.position.copy(star).add(c.position); flare.scale.setScalar(h * (16 + 11 * Math.max(0, 2 - m))); (flare.material as THREE.SpriteMaterial).opacity = Math.min(1, 0.25 + 0.1 * Math.max(0, 2 - m)); figure.position.copy(c.position)
      },
      param(k) { if (k === 'view') view(); else move() },
      reset() { spin = 0 },
      spot: q => (p.view === 'size' ? (q === me ? { at: ball.position.clone(), r: a } : /Sun$/.test(q) ? { at: sun.position.clone(), r: b } : null) : null),
      time: () => (p.view === 'size' ? '' : p.way < 0.001 ? 'On Earth' : `${fmt(p.way * far * LY, 3)} light-years from Earth`),
      readouts: () => (p.view === 'size' ? [{ key: 'R', label: 'Radius, Sun = 1', value: R, digits: 2 }] : [{ key: 'mag', label: 'Its magnitude from here', value: see(), digits: 3 }, { key: 'gone', label: 'Light-years behind us', value: p.way * far * LY, digits: 3 }, ...(p.way > 0.001 ? [{ key: 'sun', label: 'Magnitude of the Sun from here', value: sunny(), digits: 3 }] : [])]),
    }
  },
})
