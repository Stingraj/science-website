/** Aliev and Panfilov's model of heart muscle (1996). u is the electrical activity, w the recovery. One model unit is 1 mm and 12.9 ms. */
export const MS = 12.9
export class Sheet {
  nx: number; ny: number; u: Float32Array; w: Float32Array; private n: Float32Array; t = 0; ring: boolean; h = 1; /** Cells where nothing conducts, such as a scar. */ solid: Uint8Array | null = null
  p = { a: 0.15, k: 8, e0: 0.002, m1: 0.2, m2: 0.3, D: 1 }
  constructor(nx: number, ny: number, ring = false) { this.nx = nx; this.ny = ny; this.ring = ring; this.u = new Float32Array(nx * ny); this.w = new Float32Array(nx * ny); this.n = new Float32Array(nx * ny) }
  step(dt = 0.1) {
    const { nx, ny, u, w, n, ring, solid } = this, { a, k, e0, m1, m2, D } = this.p, c = (D * dt) / (this.h * this.h)
    for (let y = 0; y < ny; y++) { const up = y ? -nx : 0, dn = y < ny - 1 ? nx : 0; for (let x = 0; x < nx; x++) {
      const i = y * nx + x; if (solid && solid[i]) { n[i] = 0; w[i] = 0; continue }
      let l = x ? i - 1 : ring ? i + nx - 1 : i, r = x < nx - 1 ? i + 1 : ring ? i - nx + 1 : i, a0 = i + up, b0 = i + dn; if (solid) { if (solid[l]) l = i; if (solid[r]) r = i; if (solid[a0]) a0 = i; if (solid[b0]) b0 = i }
      const v = u[i], g = w[i]; n[i] = v + c * (u[l] + u[r] + u[a0] + u[b0] - 4 * v) + dt * (-k * v * (v - a) * (v - 1) - v * g); w[i] = g + dt * (e0 + (m1 * g) / (v + m2)) * (-g - k * v * (v - a - 1)) } }
    this.u = n; this.n = u; this.t += dt
  }
  /** Raise the activity wherever the test is true. */
  spark(f: (x: number, y: number) => boolean, v = 1) { for (let y = 0; y < this.ny; y++) for (let x = 0; x < this.nx; x++) if (f(x, y) && !this.solid?.[y * this.nx + x]) this.u[y * this.nx + x] = Math.max(this.u[y * this.nx + x], v) }
  excited() { let s = 0; for (const v of this.u) if (v > 0.5) s++; return s / this.u.length }
  /** Points where every phase of the beat meets: the tips of spiral waves. */
  tips() { const { nx, ny, u, w } = this, ph = (i: number) => Math.atan2(w[i] - 0.9, (u[i] - 0.45) * 2), d = (a: number, b: number) => { let q = b - a; if (q > Math.PI) q -= 2 * Math.PI; if (q < -Math.PI) q += 2 * Math.PI; return q }, out: [number, number][] = []; const s = 3; for (let y = 3; y < ny - 6; y += s) for (let x = 3; x < nx - 6; x += s) { const q = [ph(y * nx + x), ph(y * nx + x + s), ph((y + s) * nx + x + s), ph((y + s) * nx + x)], c = d(q[0], q[1]) + d(q[1], q[2]) + d(q[2], q[3]) + d(q[3], q[0]); if (Math.abs(c) > 5 && !out.some(o => Math.hypot(o[0] - x, o[1] - y) < 9)) out.push([x, y]) } return out }
}
