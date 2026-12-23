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
