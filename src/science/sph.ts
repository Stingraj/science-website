import { rng } from './rng'
/** Weakly compressible smoothed-particle hydrodynamics with one Wendland C2 kernel for density and pressure, so the pressure force is the gradient of the compression energy. Tait equation of state, Müller viscosity, 3D box. SI units, particle spacing d. */
export class SPH {
  n = 0; x: Float32Array; v: Float32Array; rho: Float32Array; p: Float32Array; private a: Float32Array; h: number; mass: number; box: [number, number, number]; t = 0; readonly rho0 = 1000
  private head: Int32Array; private next: Int32Array; private G: [number, number, number]; c0: number; viscosity = 1.2; g = 9.81; tilt = 0
  constructor(d: number, box: [number, number, number], fill: (x: number, y: number, z: number) => boolean, max = 9000) {
    this.h = 2.4 * d; this.box = box; const pts: number[] = [], R = rng(3)
    for (let y = d / 2; y < box[1]; y += d) for (let x = d / 2; x < box[0]; x += d) for (let z = d / 2; z < box[2]; z += d) if (fill(x, y, z) && pts.length < max * 3) pts.push(x + (R() - 0.5) * d * 0.05, y, z + (R() - 0.5) * d * 0.05)
    this.n = pts.length / 3; this.x = Float32Array.from(pts); this.v = new Float32Array(pts.length); this.a = new Float32Array(pts.length); this.rho = new Float32Array(this.n); this.p = new Float32Array(this.n)
    this.G = box.map(b => Math.max(1, Math.ceil(b / this.h))) as [number, number, number]
    this.head = new Int32Array(this.G[0] * this.G[1] * this.G[2]); this.next = new Int32Array(this.n)
    this.c0 = 8 * Math.sqrt(2 * 9.81 * box[1] * 0.6)
    this.mass = 1; this.density(); const s = Array.from(this.rho).sort((a, b) => b - a); this.mass = this.rho0 / s[Math.floor(this.n * 0.2)]
  }
  dtMax() { return (0.25 * this.h) / this.c0 }
  private cell(k: number, d: number) { return Math.max(0, Math.min(this.G[d] - 1, Math.floor(this.x[k * 3 + d] / this.h))) }
  private bin() { const { head, next, n, G } = this; head.fill(-1); for (let i = 0; i < n; i++) { const c = (this.cell(i, 1) * G[2] + this.cell(i, 2)) * G[0] + this.cell(i, 0); next[i] = head[c]; head[c] = i } }
  private each(i: number, fn: (j: number, dx: number, dy: number, dz: number, r2: number) => void) {
    const { G, head, next, x, h } = this, h2 = h * h, a = this.cell(i, 0), b = this.cell(i, 1), c = this.cell(i, 2)
    for (let q = Math.max(0, b - 1); q <= Math.min(G[1] - 1, b + 1); q++) for (let w = Math.max(0, c - 1); w <= Math.min(G[2] - 1, c + 1); w++) for (let e = Math.max(0, a - 1); e <= Math.min(G[0] - 1, a + 1); e++)
      for (let j = head[(q * G[2] + w) * G[0] + e]; j >= 0; j = next[j]) { const dx = x[i * 3] - x[j * 3], dy = x[i * 3 + 1] - x[j * 3 + 1], dz = x[i * 3 + 2] - x[j * 3 + 2], r2 = dx * dx + dy * dy + dz * dz; if (r2 < h2) fn(j, dx, dy, dz, r2) }
  }
  density() { this.bin(); const { n, rho, h, mass } = this, k = (21 / (2 * Math.PI * h ** 3)) * mass; for (let i = 0; i < n; i++) { let s = 0; this.each(i, (_j, _x, _y, _z, r2) => { const q = Math.sqrt(r2) / h, w = (1 - q) * (1 - q); s += w * w * (4 * q + 1) }); rho[i] = s * k } }
  step(dt: number) {
    const { n, x, v, a, rho, p, h, mass, box, rho0, c0 } = this; this.density()
    const B = (rho0 * c0 * c0) / 7; for (let i = 0; i < n; i++) p[i] = Math.max(0, B * ((rho[i] / rho0) ** 7 - 1))
    const grad = -210 / (Math.PI * h ** 5), visc = 45 / (Math.PI * h ** 6), gx = this.g * Math.sin(this.tilt), gy = -this.g * Math.cos(this.tilt)
    for (let i = 0; i < n; i++) { let ax = 0, ay = 0, az = 0; const pi = p[i] / rho[i] ** 2
      this.each(i, (j, dx, dy, dz, r2) => { if (j === i) return; const r = Math.sqrt(r2), w = h - r, q = 1 - r / h, s = -mass * (pi + p[j] / rho[j] ** 2) * grad * q * q * q, m = (this.viscosity * mass * visc * w) / (rho[i] * rho[j])
        ax += s * dx + m * (v[j * 3] - v[i * 3]); ay += s * dy + m * (v[j * 3 + 1] - v[i * 3 + 1]); az += s * dz + m * (v[j * 3 + 2] - v[i * 3 + 2]) })
      a[i * 3] = ax + gx; a[i * 3 + 1] = ay + gy; a[i * 3 + 2] = az }
    const e = h * 0.12
    for (let i = 0; i < n; i++) for (let d = 0; d < 3; d++) { const k = i * 3 + d; v[k] += dt * a[k]; x[k] += dt * v[k]; if (x[k] < e) { x[k] = e; v[k] *= -0.25 } else if (x[k] > box[d] - e && !(d === 1)) { x[k] = box[d] - e; v[k] *= -0.25 } }
    this.t += dt
  }
  front() { let m = 0; for (let i = 0; i < this.n; i++) m = Math.max(m, this.x[i * 3]); return m }
  kinetic() { let k = 0; for (const v of this.v) k += v * v; return 0.5 * this.mass * k }
  potential() { let k = 0; for (let i = 0; i < this.n; i++) k += this.x[i * 3 + 1]; return this.mass * this.g * k }
}
