import { rng } from './rng'
/** Lennard-Jones molecular dynamics in reduced units (σ = ε = m = k_B = 1), velocity Verlet, periodic cube, truncated and shifted at 2.5σ. */
export class LJ {
  n: number; L: number; x: Float64Array; v: Float64Array; f: Float64Array; U = 0; virial = 0; t = 0; steps = 0; rc: number
  image: Float64Array
  constructor(cells: number, density: number, T: number, seed = 1) {
    this.n = 4 * cells ** 3; this.L = Math.cbrt(this.n / density); this.rc = Math.min(2.5, this.L / 2)
    this.x = new Float64Array(this.n * 3); this.v = new Float64Array(this.n * 3); this.f = new Float64Array(this.n * 3); this.image = new Float64Array(this.n * 3)
    const a = this.L / cells, B = [[0, 0, 0], [0.5, 0.5, 0], [0.5, 0, 0.5], [0, 0.5, 0.5]]; let k = 0
    for (let i = 0; i < cells; i++) for (let j = 0; j < cells; j++) for (let l = 0; l < cells; l++) for (const b of B) { this.x[k++] = (i + b[0] + 0.25) * a; this.x[k++] = (j + b[1] + 0.25) * a; this.x[k++] = (l + b[2] + 0.25) * a }
    const R = rng(seed); for (let i = 0; i < this.v.length; i++) this.v[i] = R.normal() * Math.sqrt(T)
    for (let d = 0; d < 3; d++) { let p = 0; for (let i = 0; i < this.n; i++) p += this.v[i * 3 + d]; for (let i = 0; i < this.n; i++) this.v[i * 3 + d] -= p / this.n }
    this.rescale(T); this.forces()
  }
  temperature() { let k = 0; for (const v of this.v) k += v * v; return k / (3 * (this.n - 1)) }
  kinetic() { let k = 0; for (const v of this.v) k += v * v; return k / 2 }
  pressure() { return (this.n * this.temperature() + this.virial / 3) / this.L ** 3 }
  rescale(T: number, rate = 1) { const s = Math.sqrt(1 + rate * (T / this.temperature() - 1)); for (let i = 0; i < this.v.length; i++) this.v[i] *= s }
  forces() {
    const { n, x, f, L, rc } = this, rc2 = rc * rc, ir6 = 1 / rc2 ** 3, shift = 4 * (ir6 * ir6 - ir6), iL = 1 / L
    f.fill(0); let U = 0, W = 0
    for (let i = 0; i < n; i++) { const xi = x[i * 3], yi = x[i * 3 + 1], zi = x[i * 3 + 2]; let fx = 0, fy = 0, fz = 0
      for (let j = i + 1; j < n; j++) {
        let dx = xi - x[j * 3]; dx -= L * Math.round(dx * iL); if (dx > rc || dx < -rc) continue
        let dy = yi - x[j * 3 + 1]; dy -= L * Math.round(dy * iL); if (dy > rc || dy < -rc) continue
        let dz = zi - x[j * 3 + 2]; dz -= L * Math.round(dz * iL)
        const r2 = dx * dx + dy * dy + dz * dz; if (r2 >= rc2) continue
        const i2 = 1 / r2, i6 = i2 * i2 * i2, w = 48 * i6 * (i6 - 0.5), s = w * i2
        U += 4 * i6 * (i6 - 1) - shift; W += w
        fx += dx * s; fy += dy * s; fz += dz * s; f[j * 3] -= dx * s; f[j * 3 + 1] -= dy * s; f[j * 3 + 2] -= dz * s
      }
      f[i * 3] += fx; f[i * 3 + 1] += fy; f[i * 3 + 2] += fz }
    this.U = U; this.virial = W
  }
  step(dt: number) {
    const { x, v, f, L, image } = this
    for (let i = 0; i < x.length; i++) { v[i] += 0.5 * dt * f[i]; x[i] += dt * v[i]; if (x[i] < 0) { x[i] += L; image[i]-- } else if (x[i] >= L) { x[i] -= L; image[i]++ } }
    this.forces(); for (let i = 0; i < x.length; i++) v[i] += 0.5 * dt * f[i]
    this.t += dt; this.steps++
  }
  /** Radial distribution function g(r) of the current configuration. */
  rdf(bins = 80) {
    const { n, x, L } = this, max = L / 2, h = new Float64Array(bins)
    for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) { let r2 = 0; for (let d = 0; d < 3; d++) { let q = x[i * 3 + d] - x[j * 3 + d]; q -= L * Math.round(q / L); r2 += q * q } const b = Math.floor((Math.sqrt(r2) / max) * bins); if (b < bins) h[b] += 2 }
    const rho = n / L ** 3; return Array.from(h, (c, b) => { const r0 = (b / bins) * max, r1 = ((b + 1) / bins) * max; return [(r0 + r1) / 2, c / (n * rho * ((4 / 3) * Math.PI * (r1 ** 3 - r0 ** 3)))] as [number, number] })
  }
}
/** Hard-sphere gas in a box: free flight with pairwise elastic collisions found on a uniform grid. SI-like internal units with k_B = 1. */
export class HardGas {
  n: number; x: Float32Array; v: Float32Array; m: number; r: number; size: [number, number, number]; impulse = 0; t = 0; collisions = 0; private tP = 0; pressure = 0; piston = 0
  /** Called for each approaching pair with the kinetic energy along the line of centres. Return the energy released (negative if absorbed). */
  react: ((i: number, j: number, energy: number) => number) | null = null
  constructor(n: number, T: number, size: [number, number, number], r: number, m = 1, seed = 1) {
    this.n = n; this.m = m; this.r = r; this.size = [...size]; const R = rng(seed)
    this.x = new Float32Array(n * 3); this.v = new Float32Array(n * 3)
    for (let i = 0; i < n; i++) for (let d = 0; d < 3; d++) { this.x[i * 3 + d] = (R() - 0.5) * (size[d] - 2 * r); this.v[i * 3 + d] = R.normal() * Math.sqrt(T / m) }
  }
  temperature() { let k = 0; for (const v of this.v) k += v * v; return (this.m * k) / (3 * this.n) }
  volume() { return this.size[0] * this.size[1] * this.size[2] }
  scaleTo(T: number) { const s = Math.sqrt(T / this.temperature()); for (let i = 0; i < this.v.length; i++) this.v[i] *= s }
  step(dt: number) {
    const { n, x, v, r, size, m } = this
    for (let i = 0; i < n; i++) for (let d = 0; d < 3; d++) {
      const k = i * 3 + d, h = size[d] / 2 - r, w = d === 0 ? this.piston : 0; x[k] += v[k] * dt
      if (x[k] > h) { x[k] = Math.max(-h, 2 * h - x[k]); if (v[k] > w) { const nv = 2 * w - v[k]; this.impulse += m * (v[k] - nv); v[k] = nv } }
      else if (x[k] < -h) { x[k] = Math.min(h, -2 * h - x[k]); if (v[k] < 0) { this.impulse -= 2 * m * v[k]; v[k] = -v[k] } }
    }
    const cell = Math.max(2 * r, 0.05), grid = new Map<number, number[]>(), D2 = 4 * r * r
    const key = (a: number, b: number, c: number) => (a + 512) * 1048576 + (b + 512) * 1024 + (c + 512)
    for (let i = 0; i < n; i++) {
      const a = Math.floor(x[i * 3] / cell), b = Math.floor(x[i * 3 + 1] / cell), c = Math.floor(x[i * 3 + 2] / cell)
      for (let da = -1; da <= 1; da++) for (let db = -1; db <= 1; db++) for (let dc = -1; dc <= 1; dc++) {
        const L = grid.get(key(a + da, b + db, c + dc)); if (!L) continue
        for (const j of L) {
          let dx = x[i * 3] - x[j * 3], dy = x[i * 3 + 1] - x[j * 3 + 1], dz = x[i * 3 + 2] - x[j * 3 + 2], r2 = dx * dx + dy * dy + dz * dz
          if (r2 >= D2 || r2 === 0) continue
          const ux = v[i * 3] - v[j * 3], uy = v[i * 3 + 1] - v[j * 3 + 1], uz = v[i * 3 + 2] - v[j * 3 + 2], b = ux * dx + uy * dy + uz * dz, u2 = ux * ux + uy * uy + uz * uz
          if (b >= 0) continue
          // Go back to the moment of contact, so the direction of the blow does not depend on the time step.
          const back = Math.min(dt, (b + Math.sqrt(Math.max(0, b * b + u2 * (D2 - r2)))) / u2); dx -= ux * back; dy -= uy * back; dz -= uz * back; r2 = dx * dx + dy * dy + dz * dz
          let s = (ux * dx + uy * dy + uz * dz) / r2
          if (s < 0) { if (this.react) { const E = (m / 4) * s * s * r2, Q = this.react(i, j, E); if (Q) s = (s - Math.sqrt(Math.max(0, s * s + (4 * Q) / (m * r2)))) / 2 } const jx = s * dx, jy = s * dy, jz = s * dz; v[i * 3] -= jx; v[i * 3 + 1] -= jy; v[i * 3 + 2] -= jz; v[j * 3] += jx; v[j * 3 + 1] += jy; v[j * 3 + 2] += jz; x[i * 3] -= jx * back; x[i * 3 + 1] -= jy * back; x[i * 3 + 2] -= jz * back; x[j * 3] += jx * back; x[j * 3 + 1] += jy * back; x[j * 3 + 2] += jz * back; this.collisions++ }
        }
      }
      const k = key(a, b, c), L = grid.get(k); if (L) L.push(i); else grid.set(k, [i])
    }
    this.t += dt; this.tP += dt
    if (this.tP > 0.5) { const [a, b, c] = size, A = 2 * (a * b + b * c + a * c); const p = this.impulse / (A * this.tP); this.pressure = this.pressure ? this.pressure * 0.6 + p * 0.4 : p; this.impulse = 0; this.tP = 0 }
  }
}
export const maxwellBoltzmann = (v: number, T: number, m: number) => 4 * Math.PI * (m / (2 * Math.PI * T)) ** 1.5 * v * v * Math.exp((-m * v * v) / (2 * T))
