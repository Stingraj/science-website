/** Two-body orbital mechanics. */
export type Vec3 = [number, number, number]

/** Solve Kepler's equation M = E − e sin E by Newton iteration. */
export function eccentricAnomaly(M: number, e: number) {
  M = ((M + Math.PI) % (2 * Math.PI) + 2 * Math.PI) % (2 * Math.PI) - Math.PI
  let E = e < 0.8 ? M : Math.PI * Math.sign(M || 1)
  for (let i = 0; i < 60; i++) { const d = (E - e * Math.sin(E) - M) / (1 - e * Math.cos(E)); E -= d; if (Math.abs(d) < 1e-13) break }
  return E
}
/** Position from classical elements (angles in radians); z is the reference-plane normal. */
export function positionFromElements(a: number, e: number, i: number, node: number, peri: number, M: number): Vec3 {
  const E = eccentricAnomaly(M, e), x = a * (Math.cos(E) - e), y = a * Math.sqrt(1 - e * e) * Math.sin(E)
  return rotateElements(x, y, i, node, peri)
}
export function rotateElements(x: number, y: number, i: number, node: number, peri: number): Vec3 {
  const cw = Math.cos(peri), sw = Math.sin(peri), cO = Math.cos(node), sO = Math.sin(node), ci = Math.cos(i), si = Math.sin(i)
  return [(cw * cO - sw * sO * ci) * x + (-sw * cO - cw * sO * ci) * y, (cw * sO + sw * cO * ci) * x + (-sw * sO + cw * cO * ci) * y, sw * si * x + cw * si * y]
}
export const visViva = (mu: number, r: number, a: number) => Math.sqrt(mu * (2 / r - 1 / a))
export const escapeSpeed = (mu: number, r: number) => Math.sqrt((2 * mu) / r)
export const circularSpeed = (mu: number, r: number) => Math.sqrt(mu / r)
export const period = (mu: number, a: number) => 2 * Math.PI * Math.sqrt(a ** 3 / mu)

/** Osculating elements of a planar or 3D state vector. */
export function elements(mu: number, r: Vec3, v: Vec3) {
  const R = Math.hypot(...r), V2 = v[0] ** 2 + v[1] ** 2 + v[2] ** 2, rv = r[0] * v[0] + r[1] * v[1] + r[2] * v[2]
  const energy = V2 / 2 - mu / R, a = -mu / (2 * energy)
  const ev: Vec3 = [0, 1, 2].map(k => ((V2 - mu / R) * r[k] - rv * v[k]) / mu) as Vec3
  const e = Math.hypot(...ev)
  return { a, e, energy, rp: a * (1 - e), ra: e < 1 ? a * (1 + e) : Infinity, period: a > 0 ? period(mu, a) : Infinity, evec: ev }
}
/** Hohmann transfer between coplanar circular orbits. */
export function hohmann(mu: number, r1: number, r2: number) {
  const at = (r1 + r2) / 2
  const dv1 = visViva(mu, r1, at) - circularSpeed(mu, r1), dv2 = circularSpeed(mu, r2) - visViva(mu, r2, at)
  const time = period(mu, at) / 2
  return { at, dv1, dv2, total: Math.abs(dv1) + Math.abs(dv2), time, phase: Math.PI - time * Math.sqrt(mu / r2 ** 3) }
}
/** Lambert's problem by universal variables (Bate, Mueller & White; Curtis 2014, algorithm 5.2): the orbit from r1 to r2 in time tof. Single revolution. */
export function lambert(mu: number, r1: Vec3, r2: Vec3, tof: number, prograde = true): { v1: Vec3; v2: Vec3 } | null {
  const m1 = Math.hypot(...r1), m2 = Math.hypot(...r2), cz = r1[0] * r2[1] - r1[1] * r2[0]; let th = Math.acos(Math.max(-1, Math.min(1, (r1[0] * r2[0] + r1[1] * r2[1] + r1[2] * r2[2]) / (m1 * m2)))); if (prograde ? cz < 0 : cz >= 0) th = 2 * Math.PI - th
  const A = Math.sin(th) * Math.sqrt((m1 * m2) / (1 - Math.cos(th))); if (Math.abs(A) < 1e-9 * Math.sqrt(m1 * m2)) return null
  const S = (z: number) => (z > 1e-6 ? (Math.sqrt(z) - Math.sin(Math.sqrt(z))) / z ** 1.5 : z < -1e-6 ? (Math.sinh(Math.sqrt(-z)) - Math.sqrt(-z)) / (-z) ** 1.5 : 1 / 6 - z / 120), C = (z: number) => (z > 1e-6 ? (1 - Math.cos(Math.sqrt(z))) / z : z < -1e-6 ? (Math.cosh(Math.sqrt(-z)) - 1) / -z : 0.5 - z / 24)
  const y = (z: number) => m1 + m2 + (A * (z * S(z) - 1)) / Math.sqrt(C(z)), F = (z: number) => { const Y = y(z); return Y < 0 ? -Infinity : (Y / C(z)) ** 1.5 * S(z) + A * Math.sqrt(Y) - Math.sqrt(mu) * tof }
  let lo = -200, hi = 4 * Math.PI ** 2 - 1e-6; if (F(hi) < 0) return null; for (let i = 0; i < 90; i++) { const m = (lo + hi) / 2; if (F(m) < 0) lo = m; else hi = m }
  const Y = y((lo + hi) / 2), f = 1 - Y / m1, g = A * Math.sqrt(Y / mu), gd = 1 - Y / m2; return { v1: r2.map((v, k) => (v - f * r1[k]) / g) as Vec3, v2: r2.map((v, k) => (gd * v - r1[k]) / g) as Vec3 }
}
/** Two-body motion with the oblateness term J2. Returns acceleration in the units of mu and r. z is the spin axis. */
export function gravityJ2(mu: number, R: number, J2: number, x: ArrayLike<number>, out: number[]) {
  const r2 = x[0] * x[0] + x[1] * x[1] + x[2] * x[2], r = Math.sqrt(r2), k = -mu / (r2 * r), q = (1.5 * J2 * R * R) / r2, z2 = (5 * x[2] * x[2]) / r2
  out[0] = k * x[0] * (1 + q * (1 - z2)); out[1] = k * x[1] * (1 + q * (1 - z2)); out[2] = k * x[2] * (1 + q * (3 - z2)); return out
}
