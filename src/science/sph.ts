import { rng } from './rng'
/** Weakly compressible smoothed-particle hydrodynamics with one Wendland C2 kernel for density and pressure, so the pressure force is the gradient of the compression energy. Tait equation of state, Müller viscosity, 3D box. SI units, particle spacing d. */
export class SPH {
  n = 0; x: Float32Array; v: Float32Array; rho: Float32Array; p: Float32Array; private a: Float32Array; private q: Float32Array; h: number; mass: number; box: [number, number, number]; t = 0; readonly rho0 = 1000
  private head: Int32Array; private next: Int32Array; private G: [number, number, number]; c0: number; viscosity = 1.2; g = 9.81; tilt = 0
  constructor(d: number, box: [number, number, number], fill: (x: number, y: number, z: number) => boolean, max = 9000) {
    this.h = 2.4 * d; this.box = box; const pts: number[] = [], R = rng(3)
    for (let y = d / 2; y < box[1]; y += d) for (let x = d / 2; x < box[0]; x += d) for (let z = d / 2; z < box[2]; z += d) if (fill(x, y, z) && pts.length < max * 3) pts.push(x + (R() - 0.5) * d * 0.05, y, z + (R() - 0.5) * d * 0.05)
    this.n = pts.length / 3; this.x = Float32Array.from(pts); this.v = new Float32Array(pts.length); this.a = new Float32Array(pts.length); this.rho = new Float32Array(this.n); this.p = new Float32Array(this.n); this.q = new Float32Array(this.n)
    this.G = box.map(b => Math.max(1, Math.ceil(b / this.h))) as [number, number, number]
    this.head = new Int32Array(this.G[0] * this.G[1] * this.G[2]); this.next = new Int32Array(this.n)
    this.c0 = 8 * Math.sqrt(2 * 9.81 * box[1] * 0.6)
    this.mass = 1; this.density(); const s = Array.from(this.rho).sort((a, b) => b - a); this.mass = this.rho0 / s[Math.floor(this.n * 0.2)]
  }
  dtMax() { return (0.25 * this.h) / this.c0 }
  private cell(k: number, d: number) { return Math.max(0, Math.min(this.G[d] - 1, Math.floor(this.x[k * 3 + d] / this.h))) }
  private pi = new Int32Array(0); private pj = new Int32Array(0); private pd = new Float32Array(0); private np = 0
  /** Every pair closer than h, found once per step on a uniform grid and shared by the density and force sums. */
  private pairs() {
    const { head, next, n, G, x, h } = this, h2 = h * h, gx = G[0], gy = G[1], gz = G[2]; let m = 0, { pi, pj, pd } = this; head.fill(-1)
    for (let i = n - 1; i >= 0; i--) { const c = (this.cell(i, 1) * gz + this.cell(i, 2)) * gx + this.cell(i, 0); next[i] = head[c]; head[c] = i }
    for (let b = 0; b < gy; b++) for (let c = 0; c < gz; c++) for (let a = 0; a < gx; a++) {
      const first = head[(b * gz + c) * gx + a]; if (first < 0) continue
      for (let o = 13; o < 27; o++) {
        const a2 = a + (o % 3) - 1, c2 = c + (Math.floor(o / 3) % 3) - 1, b2 = b + Math.floor(o / 9) - 1; if (a2 < 0 || a2 >= gx || c2 < 0 || c2 >= gz || b2 >= gy) continue
        const other = head[(b2 * gz + c2) * gx + a2]; if (other < 0) continue
        for (let i = first; i >= 0; i = next[i]) { const X = x[i * 3], Y = x[i * 3 + 1], Z = x[i * 3 + 2]
          for (let j = o === 13 ? next[i] : other; j >= 0; j = next[j]) { const dx = X - x[j * 3], dy = Y - x[j * 3 + 1], dz = Z - x[j * 3 + 2], r2 = dx * dx + dy * dy + dz * dz
            if (r2 < h2) { if (m === pi.length) { const N = Math.max(65536, m * 2), I = new Int32Array(N), J = new Int32Array(N), D = new Float32Array(N * 4); I.set(pi); J.set(pj); D.set(pd); this.pi = pi = I; this.pj = pj = J; this.pd = pd = D } pi[m] = i; pj[m] = j; pd[m * 4] = dx; pd[m * 4 + 1] = dy; pd[m * 4 + 2] = dz; pd[m * 4 + 3] = Math.sqrt(r2); m++ } } }
      }
    }
    this.np = m
  }
  density() { this.pairs(); const { n, rho, h, mass, pi, pj, pd, np } = this, k = (21 / (2 * Math.PI * h ** 3)) * mass; rho.fill(1); for (let m = 0; m < np; m++) { const q = pd[m * 4 + 3] / h, w = (1 - q) * (1 - q), s = w * w * (4 * q + 1); rho[pi[m]] += s; rho[pj[m]] += s } for (let i = 0; i < n; i++) rho[i] *= k }
  step(dt: number) {
    const { n, x, v, a, rho, p, h, mass, box, rho0, c0 } = this; this.density()
    const B = (rho0 * c0 * c0) / 7; for (let i = 0; i < n; i++) p[i] = Math.max(0, B * ((rho[i] / rho0) ** 7 - 1))
    const grad = -210 / (Math.PI * h ** 5), visc = 45 / (Math.PI * h ** 6), gx = this.g * Math.sin(this.tilt), gy = -this.g * Math.cos(this.tilt)
    const { pi, pj, pd, np, viscosity } = this, pr = this.q; for (let i = 0; i < n; i++) { pr[i] = p[i] / rho[i] ** 2; a[i * 3] = gx; a[i * 3 + 1] = gy; a[i * 3 + 2] = 0 }
    for (let k = 0; k < np; k++) { const i = pi[k], j = pj[k], I = i * 3, J = j * 3, r = pd[k * 4 + 3], q = 1 - r / h, s = -mass * (pr[i] + pr[j]) * grad * q * q * q, m = (viscosity * mass * visc * (h - r)) / (rho[i] * rho[j])
      const fx = s * pd[k * 4] + m * (v[J] - v[I]), fy = s * pd[k * 4 + 1] + m * (v[J + 1] - v[I + 1]), fz = s * pd[k * 4 + 2] + m * (v[J + 2] - v[I + 2]); a[I] += fx; a[I + 1] += fy; a[I + 2] += fz; a[J] -= fx; a[J + 1] -= fy; a[J + 2] -= fz }
    const e = h * 0.12
    for (let i = 0; i < n; i++) for (let d = 0; d < 3; d++) { const k = i * 3 + d; v[k] += dt * a[k]; x[k] += dt * v[k]; if (x[k] < e) { x[k] = e; v[k] *= -0.25 } else if (x[k] > box[d] - e && !(d === 1)) { x[k] = box[d] - e; v[k] *= -0.25 } }
    this.t += dt
  }
  front() { let m = 0; for (let i = 0; i < this.n; i++) m = Math.max(m, this.x[i * 3]); return m }
  kinetic() { let k = 0; for (const v of this.v) k += v * v; return 0.5 * this.mass * k }
  potential() { let k = 0; for (let i = 0; i < this.n; i++) k += this.x[i * 3 + 1]; return this.mass * this.g * k }
}
