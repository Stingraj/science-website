import { rng } from './rng'
/** Planetary facts: NASA NSSDCA Planetary Fact Sheets (D. R. Williams). Radii are volumetric means in km, masses in 10^24 kg.
 *  Moon counts are those reported by December 2026 and rise as new small moons are confirmed: https://science.nasa.gov/saturn/moons and https://earthsky.org/space/more-moons-for-jupiter-and-saturn-total-satellite-discoveries/ */
export interface BodyFact { id: string; name: string; radius: number; mass: number; g: number; day: number; year: number; a: number; tilt: number; T: number; atm: string; pressure: string; moons: number; ring?: boolean; albedo: number; color: string; tex: string; note: string }
export const PLANETS: BodyFact[] = [
  { id: 'mercury', name: 'Mercury', radius: 2439.7, mass: 0.3301, g: 3.7, day: 4222.6, year: 87.969, a: 0.3871, tilt: 0.034, T: 440, atm: 'Exosphere of O, Na, H, He', pressure: '< 0.5 nPa', moons: 0, albedo: 0.142, color: '#a59c94', tex: 'mercury', note: 'Rotates exactly three times for every two orbits.' },
  { id: 'venus', name: 'Venus', radius: 6051.8, mass: 4.8673, g: 8.87, day: 2802, year: 224.701, a: 0.7233, tilt: 177.36, T: 737, atm: '96.5% CO₂, 3.5% N₂', pressure: '92 bar', moons: 0, albedo: 0.689, color: '#e6c58f', tex: 'venus', note: 'Hottest surface of any planet, and it spins backwards.' },
  { id: 'earth', name: 'Earth', radius: 6371, mass: 5.9722, g: 9.82, day: 24, year: 365.256, a: 1, tilt: 23.44, T: 288, atm: '78% N₂, 21% O₂, 0.9% Ar', pressure: '1.014 bar', moons: 1, albedo: 0.434, color: '#5b93d6', tex: 'earth_day', note: 'The only body known to host life.' },
  { id: 'mars', name: 'Mars', radius: 3389.5, mass: 0.64169, g: 3.73, day: 24.66, year: 686.98, a: 1.5237, tilt: 25.19, T: 210, atm: '95% CO₂, 2.8% N₂, 2% Ar', pressure: '6.4 mbar', moons: 2, albedo: 0.17, color: '#d0704a', tex: 'mars', note: 'Olympus Mons rises about 22 km, the tallest volcano known.' },
  { id: 'jupiter', name: 'Jupiter', radius: 69911, mass: 1898.13, g: 25.92, day: 9.93, year: 4332.589, a: 5.2038, tilt: 3.13, T: 165, atm: '90% H₂, 10% He', pressure: '>> 1000 bar', moons: 115, albedo: 0.538, color: '#d6b38c', tex: 'jupiter', note: 'More massive than all the other planets combined.' },
  { id: 'saturn', name: 'Saturn', radius: 58232, mass: 568.32, g: 11.19, day: 10.66, year: 10759.22, a: 9.5826, tilt: 26.73, T: 134, atm: '96% H₂, 3% He', pressure: '>> 1000 bar', moons: 293, ring: true, albedo: 0.499, color: '#e3cf9f', tex: 'saturn', note: 'Less dense than water. The main rings are mostly tens of metres thick.' },
  { id: 'uranus', name: 'Uranus', radius: 25362, mass: 86.811, g: 9.01, day: 17.24, year: 30685.4, a: 19.1913, tilt: 97.77, T: 76, atm: '83% H₂, 15% He, 2% CH₄', pressure: '>> 1000 bar', moons: 28, albedo: 0.488, color: '#a5dbe4', tex: 'uranus', note: 'Lies on its side, so each pole has a 42-year day.' },
  { id: 'neptune', name: 'Neptune', radius: 24622, mass: 102.409, g: 11.27, day: 16.11, year: 60189, a: 30.07, tilt: 28.32, T: 72, atm: '80% H₂, 19% He, 1.5% CH₄', pressure: '>> 1000 bar', moons: 16, albedo: 0.442, color: '#5877e8', tex: 'neptune', note: 'Found in 1846 where mathematics said it should be.' },
]
export const MOONS: Record<string, { name: string; tex: string; radius: number; a: number; period: number; color: string; g: number; note: string }[]> = {
  earth: [{ name: 'Moon', tex: 'moon', radius: 1737.4, a: 384400, period: 27.3217, color: '#c9c7c2', g: 1.62, note: 'Recedes from Earth by 3.8 cm each year.' }],
  mars: [{ name: 'Phobos', tex: 'phobos', radius: 11.1, a: 9376, period: 0.3189, color: '#8f857a', g: 0.0057, note: 'Orbits faster than Mars turns and is slowly falling inward.' }, { name: 'Deimos', tex: 'deimos', radius: 6.2, a: 23463, period: 1.2624, color: '#a3988a', g: 0.003, note: 'Escape speed is about 5.6 m/s, a brisk run.' }],
  jupiter: [{ name: 'Io', tex: 'io', radius: 1821.5, a: 421800, period: 1.7691, color: '#e6d37a', g: 1.796, note: 'The most volcanically active body known.' }, { name: 'Europa', tex: 'europa', radius: 1560.8, a: 671100, period: 3.5512, color: '#cbb8a0', g: 1.315, note: 'An ice shell over a salty ocean.' }, { name: 'Ganymede', tex: 'ganymede', radius: 2631.2, a: 1070400, period: 7.1546, color: '#9c9187', g: 1.428, note: 'Larger than Mercury, with its own magnetic field.' }, { name: 'Callisto', tex: 'callisto', radius: 2410.3, a: 1882700, period: 16.689, color: '#7d7267', g: 1.236, note: 'One of the most heavily cratered surfaces known.' }],
  saturn: [{ name: 'Enceladus', tex: 'enceladus', radius: 252.1, a: 238040, period: 1.3702, color: '#eef2f5', g: 0.113, note: 'Jets of water ice erupt from its south pole.' }, { name: 'Rhea', tex: 'rhea', radius: 763.8, a: 527070, period: 4.5175, color: '#bcb8b0', g: 0.264, note: 'About three quarters water ice.' }, { name: 'Titan', tex: 'titan', radius: 2574.7, a: 1221870, period: 15.9454, color: '#dba552', g: 1.352, note: 'Rivers and seas of methane beneath a nitrogen sky.' }, { name: 'Iapetus', tex: 'iapetus', radius: 734.5, a: 3560840, period: 79.33, color: '#9b8d7c', g: 0.223, note: 'One hemisphere is as dark as coal, the other as bright as snow.' }],
  uranus: [{ name: 'Miranda', tex: 'miranda', radius: 235.8, a: 129900, period: 1.4135, color: '#b7b7b9', g: 0.079, note: 'Cliffs up to about 20 km high.' }, { name: 'Titania', tex: 'titania', radius: 788.4, a: 436300, period: 8.7059, color: '#b9aca2', g: 0.365, note: 'The largest moon of Uranus.' }],
  neptune: [{ name: 'Triton', tex: 'triton', radius: 1352.6, a: 354760, period: -5.8769, color: '#d6c5bd', g: 0.779, note: 'Orbits backwards: probably a captured Kuiper Belt object.' }],
}
/** Ballesteros (2012) colour temperature from B−V. */
export const bvToT = (bv: number) => 4600 * (1 / (0.92 * bv + 1.7) + 1 / (0.92 * bv + 0.62))
/** Approximate linear-sRGB chromaticity of a black body, Planckian-locus fit by Kim et al. 2002. */
export function blackbody(T: number): [number, number, number] {
  T = Math.max(1667, Math.min(25000, T)); const t = 1000 / T
  const x = T <= 4000 ? -0.2661239 * t ** 3 - 0.234358 * t * t + 0.8776956 * t + 0.17991 : -3.0258469 * t ** 3 + 2.1070379 * t * t + 0.2226347 * t + 0.24039
  const y = T <= 2222 ? -1.1063814 * x ** 3 - 1.3481102 * x * x + 2.18555832 * x - 0.20219683 : T <= 4000 ? -0.9549476 * x ** 3 - 1.37418593 * x * x + 2.09137015 * x - 0.16748867 : 3.081758 * x ** 3 - 5.8733867 * x * x + 3.75112997 * x - 0.37001483
  const X = x / y, Z = (1 - x - y) / y, c = [3.2406 * X - 1.5372 - 0.4986 * Z, -0.9689 * X + 1.8758 + 0.0415 * Z, 0.0557 * X - 0.204 + 1.057 * Z].map(v => Math.max(0, v)), m = Math.max(...c)
  return c.map(v => v / m) as [number, number, number]
}
/** Time a star spends burning hydrogen, in Gyr: the fit of Hurley, Pols and Tout 2000 (MNRAS 315, 543, eq. 4 and 5) to detailed models, for a metal content of 0.014. The simple rule 10·m/L gives heavy stars half the time they have. */
export const hydrogenLife = (m: number) => (0.95e-3 * (1304.548 + 2490.544 * m ** 4 + 161.2761 * m ** 5.5 + m ** 7)) / (0.03503768 * m * m + 0.3426349 * m ** 7)
/** Main-sequence scalings: piecewise mass–luminosity (Salaris & Cassisi; Duric), radius and lifetime. Solar units, Gyr, K. */
export function mainSequence(m: number) {
  const L = m < 0.43 ? 0.23 * m ** 2.3 : m < 2 ? m ** 4 : m < 55 ? 1.4 * m ** 3.5 : 32000 * m
  const R = m < 1 ? m ** 0.8 : m ** 0.57, T = 5772 * (L / R ** 2) ** 0.25, life = hydrogenLife(m)
  const cls = T > 30000 ? 'O' : T > 10000 ? 'B' : T > 7500 ? 'A' : T > 6000 ? 'F' : T > 5200 ? 'G' : T > 3700 ? 'K' : 'M'
  const end = m < 0.08 ? 'Brown dwarf: hydrogen fusion never stabilises' : m < 0.5 ? 'Helium white dwarf (longer than the age of the Universe)' : m < 8 ? 'Planetary nebula and carbon–oxygen white dwarf' : m < 20 ? 'Core-collapse supernova and neutron star' : 'Core collapse to a black hole, sometimes without a bright supernova'
  return { L, R, T, life, cls, end }
}
/** Restricted three-body galaxy encounter after Toomre & Toomre (1972): two softened point masses, massless disc tracers. */
export class GalaxyEncounter {
  n: number; x: Float32Array; v: Float32Array; c: Float64Array; cv: Float64Array; M: [number, number]; id: Uint8Array; t = 0; soft: number
  constructor(o: { perDisc: number; massRatio: number; peri: number; ecc: number; inc1: number; inc2: number; start: number; seed: number; soft?: number }) {
    const R = rng(o.seed); this.M = [1, o.massRatio]; this.soft = o.soft ?? 0.2; const M = 1 + o.massRatio
    this.n = o.perDisc * 2; this.x = new Float32Array(this.n * 3); this.v = new Float32Array(this.n * 3); this.id = new Uint8Array(this.n)
    const p = o.peri * (1 + o.ecc), nu = -o.start, r = p / (1 + o.ecc * Math.cos(nu)), h = Math.sqrt(M * p), rx = r * Math.cos(nu), rz = r * Math.sin(nu), vx = (-M / h) * Math.sin(nu), vz = (M / h) * (o.ecc + Math.cos(nu)), f = [-o.massRatio / M, 1 / M]
    this.c = Float64Array.from([f[0] * rx, 0, f[0] * rz, f[1] * rx, 0, f[1] * rz]); this.cv = Float64Array.from([f[0] * vx, 0, f[0] * vz, f[1] * vx, 0, f[1] * vz])
    for (let g = 0; g < 2; g++) { const m = this.M[g], s = Math.sqrt(m), inc = [o.inc1, o.inc2][g], ci = Math.cos(inc), si = Math.sin(inc)
      for (let i = 0; i < o.perDisc; i++) { const k = (g * o.perDisc + i) * 3, q = (0.12 + 0.62 * Math.sqrt(R())) * s * o.peri * 1.05, a = R() * 2 * Math.PI, w = Math.sqrt((m * q * q) / (q * q + this.soft ** 2 * m) ** 1.5), X = q * Math.cos(a), Z = q * Math.sin(a), Y = R.normal() * 0.012 * q, U = -w * Math.sin(a), W = w * Math.cos(a)
        this.x[k] = this.c[g * 3] + X * ci - Y * si; this.x[k + 1] = X * si + Y * ci; this.x[k + 2] = this.c[g * 3 + 2] + Z; this.v[k] = this.cv[g * 3] + U * ci; this.v[k + 1] = U * si; this.v[k + 2] = this.cv[g * 3 + 2] + W; this.id[k / 3] = g } }
  }
  step(dt: number) {
    const { x, v, c, cv, M, n } = this, s0 = this.soft ** 2 * M[0], s1 = this.soft ** 2 * M[1]
    const core = (h: number) => { const d = [c[3] - c[0], c[4] - c[1], c[5] - c[2]], r2 = d[0] ** 2 + d[1] ** 2 + d[2] ** 2 + (s0 + s1) / 2, i = h / (r2 * Math.sqrt(r2)); for (let k = 0; k < 3; k++) { cv[k] += d[k] * M[1] * i; cv[3 + k] -= d[k] * M[0] * i } }
    const kick = (h: number) => { for (let i = 0; i < n * 3; i += 3) { let a = c[0] - x[i], b = c[1] - x[i + 1], e = c[2] - x[i + 2], r = a * a + b * b + e * e + s0, w = (h * M[0]) / (r * Math.sqrt(r)); v[i] += a * w; v[i + 1] += b * w; v[i + 2] += e * w; a = c[3] - x[i]; b = c[4] - x[i + 1]; e = c[5] - x[i + 2]; r = a * a + b * b + e * e + s1; w = (h * M[1]) / (r * Math.sqrt(r)); v[i] += a * w; v[i + 1] += b * w; v[i + 2] += e * w } }
    kick(dt / 2); core(dt / 2); for (let i = 0; i < n * 3; i++) x[i] += dt * v[i]; for (let i = 0; i < 6; i++) c[i] += dt * cv[i]; core(dt / 2); kick(dt / 2); this.t += dt
  }
  separation() { const { c } = this; return Math.hypot(c[3] - c[0], c[4] - c[1], c[5] - c[2]) }
}
/** Null geodesic in the Schwarzschild metric: total deflection angle for impact parameter b (in units of r_s). Returns Infinity when captured. */
export function deflection(b: number) {
  const du = (u: number, w: number) => [w, 1.5 * u * u - u]; let u = 0, w = 1 / b, phi = 0; const h = 0.0005
  for (let i = 0; i < 400000; i++) { const [a1, b1] = du(u, w), [a2, b2] = du(u + (h / 2) * a1, w + (h / 2) * b1), [a3, b3] = du(u + (h / 2) * a2, w + (h / 2) * b2), [a4, b4] = du(u + h * a3, w + h * b3); const u0 = u; u += (h / 6) * (a1 + 2 * a2 + 2 * a3 + a4); w += (h / 6) * (b1 + 2 * b2 + 2 * b3 + b4); phi += h; if (u > 1) return Infinity; if (u <= 0) return phi - h * (-u / (u0 - u)) - Math.PI }
  return Infinity
}
/** Charged particle in a dipole field, non-relativistic Boris push. Lengths in planetary radii, time in inverse equatorial gyrofrequency. */
export function borisStep(x: Float64Array, v: Float64Array, qm: number, dt: number) {
  const r2 = x[0] ** 2 + x[1] ** 2 + x[2] ** 2, r = Math.sqrt(r2), r5 = r2 * r2 * r, B = [(-3 * x[0] * x[1]) / r5, -(3 * x[1] * x[1] - r2) / r5, (-3 * x[2] * x[1]) / r5], t = B.map(b => (qm * b * dt) / 2), s = t.map(q => (2 * q) / (1 + t[0] ** 2 + t[1] ** 2 + t[2] ** 2))
  const p = [v[0] + v[1] * t[2] - v[2] * t[1], v[1] + v[2] * t[0] - v[0] * t[2], v[2] + v[0] * t[1] - v[1] * t[0]]
  v[0] += p[1] * s[2] - p[2] * s[1]; v[1] += p[2] * s[0] - p[0] * s[2]; v[2] += p[0] * s[1] - p[1] * s[0]
  for (let k = 0; k < 3; k++) x[k] += dt * v[k]
  return Math.hypot(...B)
}
