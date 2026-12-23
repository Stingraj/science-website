/** Two-dimensional finite-difference time-domain Maxwell solver (TMz: Ez, Hx, Hy) on a Yee grid with a split-field PML. Normalised units: c = Δx = 1. */
export class FDTD {
  n: number; ez: Float32Array; hx: Float32Array; hy: Float32Array; eps: Float32Array; wall: Uint8Array
  private ezx: Float32Array; private s: Float32Array; readonly dt = 0.5; t = 0; steps = 0; energyIn = 0; pml: number
  intensity: Float32Array
  constructor(n: number, pml = 14) {
    this.n = n; this.pml = pml; const N = n * n
    this.ez = new Float32Array(N); this.ezx = new Float32Array(N); this.hx = new Float32Array(N); this.hy = new Float32Array(N)
    this.eps = new Float32Array(N).fill(1); this.wall = new Uint8Array(N); this.intensity = new Float32Array(N)
    this.s = new Float32Array(n * 2) // conductivity at integer and half nodes
    const sMax = 1.6
    for (let i = 0; i < n * 2; i++) { const p = i / 2, d = Math.max(pml - p, p - (n - 1 - pml), 0) / pml; this.s[i] = sMax * d ** 3 }
  }
  clear() { for (const a of [this.ez, this.ezx, this.hx, this.hy, this.intensity]) a.fill(0); this.t = 0; this.steps = 0 }
  step(source?: (t: number, add: (x: number, y: number, v: number) => void) => void) {
    const { n, ez, ezx, hx, hy, eps, wall, s, dt, intensity } = this
    for (let y = 0; y < n - 1; y++) {
      const sy = s[y * 2 + 1], ay = (1 - sy * dt / 2) / (1 + sy * dt / 2), by = dt / (1 + sy * dt / 2)
      for (let x = 0; x < n - 1; x++) {
        const k = y * n + x, sx = s[x * 2 + 1]
        hx[k] = ay * hx[k] - by * (ez[k + n] - ez[k])
        hy[k] = ((1 - sx * dt / 2) * hy[k] + dt * (ez[k + 1] - ez[k])) / (1 + sx * dt / 2)
      }
    }
    for (let y = 1; y < n - 1; y++) {
      const sy = s[y * 2]
      for (let x = 1; x < n - 1; x++) {
        const k = y * n + x; if (wall[k]) { ez[k] = ezx[k] = 0; continue }
        const sx = s[x * 2], d = dt / eps[k], ezy = ez[k] - ezx[k]
        const nx = ((1 - sx * dt / 2) * ezx[k] + d * (hy[k] - hy[k - 1])) / (1 + sx * dt / 2)
        const nyv = ((1 - sy * dt / 2) * ezy - d * (hx[k] - hx[k - n])) / (1 + sy * dt / 2)
        ezx[k] = nx; ez[k] = nx + nyv
      }
    }
    source?.(this.t, (x, y, v) => { const k = y * n + x; ez[k] += v; ezx[k] += v / 2 })
    for (let k = 0; k < n * n; k++) intensity[k] += (ez[k] * ez[k] - intensity[k]) * 0.012
    this.t += dt; this.steps++
  }
  energy() { let e = 0; const { n, pml } = this; for (let y = pml; y < n - pml; y++) for (let x = pml; x < n - pml; x++) { const k = y * n + x; e += 0.5 * (this.eps[k] * this.ez[k] ** 2 + this.hx[k] ** 2 + this.hy[k] ** 2) } return e }
}
