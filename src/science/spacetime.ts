import { C, G } from './constants'
export const lorentz = (b: number) => 1 / Math.sqrt(1 - b * b)
/** Rate of a clock at rest at distance r from the middle of a round body, compared with one far away. */
export const rate = (M: number, r: number) => Math.sqrt(Math.max(0, 1 - (2 * G * M) / (r * C * C)))
/** Seconds a day by which a clock in a circular orbit of radius a runs ahead of one on the ground at radius R (which is taken as not turning). */
export const satellite = (M: number, R: number, a: number) => { const m = (G * M) / (C * C); return { gravity: 86400 * (m / R - m / a), speed: -86400 * (m / (2 * a)), sum: 86400 * (m / R - (1.5 * m) / a) } }
/** Bending of light that passes a mass at distance b, in seconds of arc. */
export const bending = (M: number, b: number) => ((4 * G * M) / (C * C * b)) * 206264.806
/** Turning of the nearest point of an orbit for each round, in radians. a in metres. */
export const advance = (M: number, a: number, e: number) => (6 * Math.PI * G * M) / (C * C * a * (1 - e * e))
/** Free fall round a mass whose Schwarzschild radius is 1. State r, φ, dr/dτ; L is the angular momentum per mass (in units of the Schwarzschild radius times c). Exact equation, fourth-order steps. */
export class Geodesic {
  r: number; phi = 0; vr = 0; L: number; tau = 0; readonly newton: boolean
  /** Starts at the far end of the orbit r1 and would come back in to r2 in Newton’s or Einstein’s gravity. */
  constructor(r1: number, r2: number, newton = false) { this.r = r1; this.newton = newton; const u = 1 / r1, w = 1 / r2; /* turning points: E² = (1−u)(1+L²u²), so L² = (w−u)/((1−u)u²−(1−w)w²)·(−1) */ this.L = newton ? Math.sqrt(1 / (u + w)) : Math.sqrt((w - u) / (w * w - u * u - (w ** 3 - u ** 3))) }
  private acc(r: number) { const l = this.L * this.L; return -0.5 / r ** 2 + l / r ** 3 - (this.newton ? 0 : (1.5 * l) / r ** 4) }
  step(h: number) { const r0 = this.r, v0 = this.vr, a1 = this.acc(r0), r2 = r0 + (h / 2) * v0, v2 = v0 + (h / 2) * a1, a2 = this.acc(r2), r3 = r0 + (h / 2) * v2, v3 = v0 + (h / 2) * a2, a3 = this.acc(r3), r4 = r0 + h * v3, v4 = v0 + h * a3, a4 = this.acc(r4); this.phi += ((h * this.L) / 6) * (1 / r0 ** 2 + 2 / r2 ** 2 + 2 / r3 ** 2 + 1 / r4 ** 2); this.r += (h / 6) * (v0 + 2 * v2 + 2 * v3 + v4); this.vr += (h / 6) * (a1 + 2 * a2 + 2 * a3 + a4); this.tau += h }
}
/** Height of the surface that has the same distances as space around a mass with Schwarzschild radius 1. */
export const flamm = (r: number) => 2 * Math.sqrt(Math.max(0, r - 1))
/** Two bodies that lose energy to gravitational waves, in the first approximation. */
export const chirpMass = (a: number, b: number) => (a * b) ** 0.6 / (a + b) ** 0.2
/** Frequency of the waves in hertz, s seconds before the end, for a chirp mass in solar masses. */
export const chirp = (Mc: number, s: number) => { const m = (G * Mc * 1.98841e30) / C ** 3; return (1 / Math.PI) * (5 / (256 * Math.max(1e-6, s))) ** 0.375 * m ** -0.625 }
/** Largest stretching of space at distance d (metres) from waves of frequency f. */
export const strain = (Mc: number, f: number, d: number) => { const m = (G * Mc * 1.98841e30) / C ** 3; return ((4 * C) / d) * m ** (5 / 3) * (Math.PI * f) ** (2 / 3) }
