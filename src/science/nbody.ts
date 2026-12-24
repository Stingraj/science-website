/** Direct-summation gravitational N-body integration with a choice of schemes. Units are the caller's; G is a parameter. */
export type Scheme = 'yoshida4' | 'leapfrog' | 'rk4' | 'euler'

export class NBody {
  n: number
  m: Float64Array; x: Float64Array; v: Float64Array; a: Float64Array
  G: number; soft2: number; t = 0; steps = 0
  constructor(masses: number[], pos: number[][], vel: number[][], G = 1, softening = 0) {
    this.n = masses.length
    this.m = Float64Array.from(masses)
    this.x = Float64Array.from(pos.flat()); this.v = Float64Array.from(vel.flat())
    this.a = new Float64Array(this.n * 3); this.G = G; this.soft2 = softening * softening
    this.accel(this.x, this.a)
  }
  accel(x: Float64Array, a: Float64Array) {
    const { n, m, G, soft2 } = this
    a.fill(0)
    for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) {
      const dx = x[j * 3] - x[i * 3], dy = x[j * 3 + 1] - x[i * 3 + 1], dz = x[j * 3 + 2] - x[i * 3 + 2]
      const r2 = dx * dx + dy * dy + dz * dz + soft2, inv = G / (r2 * Math.sqrt(r2))
      const mi = m[i] * inv, mj = m[j] * inv
      a[i * 3] += dx * mj; a[i * 3 + 1] += dy * mj; a[i * 3 + 2] += dz * mj
      a[j * 3] -= dx * mi; a[j * 3 + 1] -= dy * mi; a[j * 3 + 2] -= dz * mi
    }
  }
  private kdk(dt: number) {
    const { x, v, a } = this
    for (let i = 0; i < x.length; i++) { v[i] += 0.5 * dt * a[i]; x[i] += dt * v[i] }
    this.accel(x, a)
    for (let i = 0; i < x.length; i++) v[i] += 0.5 * dt * a[i]
  }
  step(dt: number, scheme: Scheme = 'yoshida4') {
    const { x, v, a } = this
    if (scheme === 'leapfrog') this.kdk(dt)
    else if (scheme === 'yoshida4') {
      const c = Math.cbrt(2), w1 = 1 / (2 - c), w0 = -c * w1
      this.kdk(w1 * dt); this.kdk(w0 * dt); this.kdk(w1 * dt)
    } else if (scheme === 'euler') {
      this.accel(x, a)
      for (let i = 0; i < x.length; i++) { const vi = v[i]; v[i] += dt * a[i]; x[i] += dt * vi }
    } else {
      const N = x.length, k = [0, 1, 2, 3].map(() => ({ x: new Float64Array(N), v: new Float64Array(N) })), tx = new Float64Array(N)
      const c = [0, 0.5, 0.5, 1]
      for (let s = 0; s < 4; s++) {
        for (let i = 0; i < N; i++) { tx[i] = x[i] + (s ? c[s] * dt * k[s - 1].x[i] : 0); k[s].x[i] = v[i] + (s ? c[s] * dt * k[s - 1].v[i] : 0) }
        this.accel(tx, k[s].v)
      }
      for (let i = 0; i < N; i++) {
        x[i] += (dt / 6) * (k[0].x[i] + 2 * k[1].x[i] + 2 * k[2].x[i] + k[3].x[i])
        v[i] += (dt / 6) * (k[0].v[i] + 2 * k[1].v[i] + 2 * k[2].v[i] + k[3].v[i])
      }
      this.accel(x, a)
    }
    this.t += dt; this.steps++
  }
  energy() {
    const { n, m, x, v, G, soft2 } = this
    let K = 0, U = 0
    for (let i = 0; i < n; i++) {
      K += 0.5 * m[i] * (v[i * 3] ** 2 + v[i * 3 + 1] ** 2 + v[i * 3 + 2] ** 2)
      for (let j = i + 1; j < n; j++) U -= (G * m[i] * m[j]) / Math.sqrt((x[i * 3] - x[j * 3]) ** 2 + (x[i * 3 + 1] - x[j * 3 + 1]) ** 2 + (x[i * 3 + 2] - x[j * 3 + 2]) ** 2 + soft2)
    }
    return { K, U, E: K + U }
  }
  angularMomentum(): [number, number, number] {
    const { n, m, x, v } = this; const L: [number, number, number] = [0, 0, 0]
    for (let i = 0; i < n; i++) {
      const [a, b, c, d, e, f] = [x[i * 3], x[i * 3 + 1], x[i * 3 + 2], v[i * 3], v[i * 3 + 1], v[i * 3 + 2]]
      L[0] += m[i] * (b * f - c * e); L[1] += m[i] * (c * d - a * f); L[2] += m[i] * (a * e - b * d)
    }
    return L
  }
  /** Shift to the centre-of-mass frame. */
  recentre() {
    const { n, m, x, v } = this; let M = 0; const c = [0, 0, 0], p = [0, 0, 0]
    for (let i = 0; i < n; i++) { M += m[i]; for (let k = 0; k < 3; k++) { c[k] += m[i] * x[i * 3 + k]; p[k] += m[i] * v[i * 3 + k] } }
    for (let i = 0; i < n; i++) for (let k = 0; k < 3; k++) { x[i * 3 + k] -= c[k] / M; v[i * 3 + k] -= p[k] / M }
  }
}
