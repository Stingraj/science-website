import * as THREE from 'three'
import { wires } from '@/core/viz'
const D = Math.PI / 180, TAU = 2 * Math.PI
/** Lines of latitude and longitude. They show the turning without inventing a surface. */
export function grid(color: THREE.ColorRepresentation) { const p: number[] = [], P = (a: number, b: number) => p.push(Math.cos(a) * Math.cos(b), Math.sin(a), Math.cos(a) * Math.sin(b)); for (let la = -60; la <= 60; la += 30) for (let j = 0; j < 72; j++) { P(la * D, (j / 72) * TAU); P(la * D, ((j + 1) / 72) * TAU) } for (let lo = 0; lo < 360; lo += 30) for (let j = 0; j < 48; j++) { P((j / 48 - 0.5) * Math.PI, lo * D); P(((j + 1) / 48 - 0.5) * Math.PI, lo * D) } const w = wires(p, color, { opacity: 0.3 }); w.scale.setScalar(1.003); return w }
/** A glowing ball, dimmer towards its edge as real stars are. */
export const starStuff = (c: THREE.Color) => new THREE.ShaderMaterial({ uniforms: { c: { value: c } }, vertexShader: 'varying vec3 vN,vV; void main(){ vN=normalize(normalMatrix*normal); vec4 p=modelViewMatrix*vec4(position,1.); vV=normalize(-p.xyz); gl_Position=projectionMatrix*p; }', fragmentShader: 'uniform vec3 c; varying vec3 vN,vV; void main(){ float m=max(dot(vN,vV),0.); gl_FragColor=vec4(c*(.42+.75*pow(m,.6)),1.);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}' })
/** Which width-to-height ratio the free part of the picture has. */
export const shapeOfRoom = (e: import('@/core/engine').UniverseEngine) => { const { l, r, t, b } = e.room, tall = Math.max(0.3, (e.height - t - b) / e.height), wide = Math.max(0.25, (e.width - l - r) / e.width) * e.camera.aspect; return wide / tall }
/** Radius to frame so that a row of half width W and half height H fills the free part of the picture. */
export const frameRow = (e: import('@/core/engine').UniverseEngine, W: number, H: number) => { const k = shapeOfRoom(e); return k >= 1 ? Math.max(H, W / k) : Math.max(H * k, W) }
/** Balls packed as closely as they go, in a heap of radius about 1. The same number always gives the same heap. */
export function heap(n: number, random: () => number) {
  const P = new Float32Array(n * 3), r = n < 2 ? 0.62 : 0.86 / Math.cbrt(n) ** 0.94; for (let i = 0; i < n; i++) { const a = Math.acos(2 * random() - 1), b = random() * TAU, d = Math.cbrt(random()) * (n < 2 ? 0 : 1); P.set([d * Math.sin(a) * Math.cos(b), d * Math.cos(a), d * Math.sin(a) * Math.sin(b)], i * 3) }
  for (let k = 0; k < 160 && n > 1; k++) { for (let i = 0; i < n * 3; i++) P[i] *= 0.985; for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) { const x = P[j * 3] - P[i * 3], y = P[j * 3 + 1] - P[i * 3 + 1], z = P[j * 3 + 2] - P[i * 3 + 2], d = Math.hypot(x, y, z) || 1e-6, m = (2 * r * 0.93 - d) / 2; if (m > 0) { const f = m / d; P[i * 3] -= x * f; P[i * 3 + 1] -= y * f; P[i * 3 + 2] -= z * f; P[j * 3] += x * f; P[j * 3 + 1] += y * f; P[j * 3 + 2] += z * f } } }
  return { P, r }
}
