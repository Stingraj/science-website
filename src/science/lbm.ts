/** Two-dimensional lattice Boltzmann flow solver: D2Q9, BGK collision with Smagorinsky sub-grid viscosity, half-way bounce-back walls. Structure-of-arrays storage so streaming is a block copy. */
const CX = [0, 1, 0, -1, 0, 1, -1, -1, 1], CY = [0, 0, 1, 0, -1, 1, 1, -1, -1], W = [4 / 9, 1 / 9, 1 / 9, 1 / 9, 1 / 9, 1 / 36, 1 / 36, 1 / 36, 1 / 36], OPP = [0, 3, 4, 1, 2, 7, 8, 5, 6]

export class LBM {
  nx: number; ny: number
  f: Float32Array[]; g: Float32Array[]; solid: Uint8Array; rho: Float32Array; ux: Float32Array; uy: Float32Array
  u0: number; tau: number; steps = 0; fx = 0; fy = 0; torque = 0; centre: [number, number] = [0, 0]; smagorinsky: number; private links: Int32Array = new Int32Array(0)
  constructor(nx: number, ny: number, u0: number, nu: number, smagorinsky = 0) {
    this.nx = nx; this.ny = ny; this.u0 = u0; this.tau = 3 * nu + 0.5; this.smagorinsky = smagorinsky
    const n = nx * ny, make = () => Array.from({ length: 9 }, () => new Float32Array(n))
    this.f = make(); this.g = make(); this.solid = new Uint8Array(n)
    this.rho = new Float32Array(n).fill(1); this.ux = new Float32Array(n).fill(u0); this.uy = new Float32Array(n)
    this.init()
  }
  static feq(i: number, rho: number, ux: number, uy: number) { const cu = 3 * (CX[i] * ux + CY[i] * uy); return W[i] * rho * (1 + cu + 0.5 * cu * cu - 1.5 * (ux * ux + uy * uy)) }
  init() {
    const { nx, ny, f, u0 } = this
    for (let k = 0; k < nx * ny; k++) {
      const s = this.solid[k], u = s ? 0 : u0
      // A small transverse disturbance breaks the symmetry so vortex shedding starts without waiting for round-off.
      const v = s ? 0 : u0 * 0.02 * Math.sin((2 * Math.PI * (k % nx)) / nx)
      for (let i = 0; i < 9; i++) f[i][k] = LBM.feq(i, 1, u, v)
      this.rho[k] = 1; this.ux[k] = u; this.uy[k] = v
    }
    this.steps = 0
  }
  /** Mark solid cells and list every fluid-to-solid lattice link. Bodies must stay clear of the domain edges. */
  setSolid(test: (x: number, y: number) => boolean) {
    const { nx, ny, solid } = this, L: number[] = []
    for (let y = 0; y < ny; y++) for (let x = 0; x < nx; x++) solid[y * nx + x] = test(x, y) ? 1 : 0
    for (let y = 1; y < ny - 1; y++) for (let x = 1; x < nx - 1; x++) { const k = y * nx + x; if (!solid[k]) for (let i = 1; i < 9; i++) if (solid[k + CY[i] * nx + CX[i]]) L.push(k, i) }
    for (let k = 0; k < nx * ny; k++) if (solid[k]) { this.ux[k] = this.uy[k] = 0; this.rho[k] = 1; for (let i = 0; i < 9; i++) this.f[i][k] = W[i] }
    this.links = Int32Array.from(L)
  }
  step() {
    const { nx, ny, f, g, rho, ux, uy, solid, u0, smagorinsky, links } = this, tau0 = this.tau, n = nx * ny
    const [F0, F1, F2, F3, F4, F5, F6, F7, F8] = f
    for (let k = 0; k < n; k++) {
      if (solid[k]) continue
      const f0 = F0[k], f1 = F1[k], f2 = F2[k], f3 = F3[k], f4 = F4[k], f5 = F5[k], f6 = F6[k], f7 = F7[k], f8 = F8[k]
      const r = f0 + f1 + f2 + f3 + f4 + f5 + f6 + f7 + f8, u = (f1 + f5 + f8 - f3 - f6 - f7) / r, v = (f2 + f5 + f6 - f4 - f7 - f8) / r
      rho[k] = r; ux[k] = u; uy[k] = v
      const c = 1 - 1.5 * (u * u + v * v), a = r / 9, b = r / 36, p = u + v, q = u - v
      const e0 = ((4 * r) / 9) * c, e1 = a * (c + 3 * u + 4.5 * u * u), e3 = a * (c - 3 * u + 4.5 * u * u), e2 = a * (c + 3 * v + 4.5 * v * v), e4 = a * (c - 3 * v + 4.5 * v * v)
      const e5 = b * (c + 3 * p + 4.5 * p * p), e7 = b * (c - 3 * p + 4.5 * p * p), e8 = b * (c + 3 * q + 4.5 * q * q), e6 = b * (c - 3 * q + 4.5 * q * q)
      let tau = tau0
      if (smagorinsky) {
        const n5 = f5 - e5, n6 = f6 - e6, n7 = f7 - e7, n8 = f8 - e8
        const xx = f1 - e1 + f3 - e3 + n5 + n6 + n7 + n8, yy = f2 - e2 + f4 - e4 + n5 + n6 + n7 + n8, xy = n5 - n6 + n7 - n8
        tau = 0.5 * (tau0 + Math.sqrt(tau0 * tau0 + (18 * smagorinsky * smagorinsky * Math.SQRT2 * Math.sqrt(xx * xx + yy * yy + 2 * xy * xy)) / r))
      }
      const w = 1 / tau
      F0[k] = f0 - w * (f0 - e0); F1[k] = f1 - w * (f1 - e1); F2[k] = f2 - w * (f2 - e2); F3[k] = f3 - w * (f3 - e3); F4[k] = f4 - w * (f4 - e4)
      F5[k] = f5 - w * (f5 - e5); F6[k] = f6 - w * (f6 - e6); F7[k] = f7 - w * (f7 - e7); F8[k] = f8 - w * (f8 - e8)
    }
    // Pull streaming, periodic in y. Wrapped values at the x edges are replaced by the inlet and outlet below.
    g[0].set(F0)
    for (let i = 1; i < 9; i++) { const s = (CY[i] * nx + CX[i] + n) % n; g[i].set(f[i].subarray(0, n - s), s); g[i].set(f[i].subarray(n - s), 0) }
    // Bounce-back and the momentum it exchanges with the body
    let Fx = 0, Fy = 0, M = 0; const [ox, oy] = this.centre
    for (let j = 0; j < links.length; j += 2) { const k = links[j], i = links[j + 1], q = f[i][k]; g[OPP[i]][k] = q; const px = 2 * q * CX[i], py = 2 * q * CY[i]; Fx += px; Fy += py; M += ((k % nx) - ox) * py - (Math.floor(k / nx) - oy) * px }
    this.fx = Fx; this.fy = Fy; this.torque = M
    // Inlet: fixed velocity equilibrium. Outlet: zero-gradient.
    for (let i = 0; i < 9; i++) { const G = g[i], e = LBM.feq(i, 1, u0, 0); for (let y = 0; y < ny; y++) { const l = y * nx; G[l] = e; G[l + nx - 1] = G[l + nx - 2] } }
    this.f = g; this.g = f; this.steps++
  }
  curl(x: number, y: number) { const { nx, ny, ux, uy } = this; if (x < 1 || y < 1 || x >= nx - 1 || y >= ny - 1) return 0; const k = y * nx + x; return (uy[k + 1] - uy[k - 1] - ux[k + nx] + ux[k - nx]) / 2 }
}
/** NACA four-digit section, unit chord. Returns true when (x, y) lies inside. x from 0 (leading edge) to 1. */
export function insideNaca(code: string, x: number, y: number) {
  if (x < 0 || x > 1) return false
  const m = +code[0] / 100, p = +code[1] / 10, t = +code.slice(2) / 100
  const yt = 5 * t * (0.2969 * Math.sqrt(x) - 0.126 * x - 0.3516 * x * x + 0.2843 * x ** 3 - 0.1036 * x ** 4)
  const yc = !m ? 0 : x < p ? (m / p ** 2) * (2 * p * x - x * x) : (m / (1 - p) ** 2) * (1 - 2 * p + 2 * p * x - x * x)
  return Math.abs(y - yc) <= yt
}
