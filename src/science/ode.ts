export type Deriv = (t: number, y: Float64Array | number[], out: Float64Array) => void
export function eulerStep(f: Deriv, t: number, y: Float64Array, h: number) { const k = new Float64Array(y.length); f(t, y, k); for (let i = 0; i < y.length; i++) y[i] += h * k[i] }
export function rk4Step(f: Deriv, t: number, y: Float64Array, h: number, w?: Float64Array[]) {
  const n = y.length, [k1, k2, k3, k4, s] = w ?? Array.from({ length: 5 }, () => new Float64Array(n))
  f(t, y, k1); for (let i = 0; i < n; i++) s[i] = y[i] + (h / 2) * k1[i]
  f(t + h / 2, s, k2); for (let i = 0; i < n; i++) s[i] = y[i] + (h / 2) * k2[i]
  f(t + h / 2, s, k3); for (let i = 0; i < n; i++) s[i] = y[i] + h * k3[i]
  f(t + h, s, k4); for (let i = 0; i < n; i++) y[i] += (h / 6) * (k1[i] + 2 * k2[i] + 2 * k3[i] + k4[i])
}
/** Dormand–Prince 5(4) adaptive integration. Returns the trajectory at accepted steps. */
export function dopri(f: Deriv, t0: number, t1: number, y0: number[], tol = 1e-8, hMax = Infinity, maxSteps = 200000) {
  const A = [[], [1 / 5], [3 / 40, 9 / 40], [44 / 45, -56 / 15, 32 / 9], [19372 / 6561, -25360 / 2187, 64448 / 6561, -212 / 729], [9017 / 3168, -355 / 33, 46732 / 5247, 49 / 176, -5103 / 18656], [35 / 384, 0, 500 / 1113, 125 / 192, -2187 / 6784, 11 / 84]]
  const Cc = [0, 1 / 5, 3 / 10, 4 / 5, 8 / 9, 1, 1], E = [71 / 57600, 0, -71 / 16695, 71 / 1920, -17253 / 339200, 22 / 525, -1 / 40]
  const n = y0.length; let y = Float64Array.from(y0), t = t0, h = Math.min((t1 - t0) / 100, hMax)
  const k = Array.from({ length: 7 }, () => new Float64Array(n)), s = new Float64Array(n)
  const ts = [t], ys = [Array.from(y)]; let steps = 0, rejected = 0
  f(t, y, k[0])
  while (t < t1 - 1e-14 * Math.abs(t1) && steps < maxSteps) {
    h = Math.min(h, t1 - t)
    for (let j = 1; j < 7; j++) { for (let i = 0; i < n; i++) { let a = 0; for (let m = 0; m < j; m++) a += A[j][m] * k[m][i]; s[i] = y[i] + h * a } f(t + Cc[j] * h, s, k[j]) }
    let err = 0; for (let i = 0; i < n; i++) { let e = 0; for (let j = 0; j < 7; j++) e += E[j] * k[j][i]; err += ((h * e) / (tol * (1 + Math.max(Math.abs(y[i]), Math.abs(s[i]))))) ** 2 }
    err = Math.sqrt(err / n)
    if (err <= 1) { t += h; y = Float64Array.from(s); k[0].set(k[6]); ts.push(t); ys.push(Array.from(y)); steps++ } else rejected++
    h = Math.min(hMax, h * Math.min(5, Math.max(0.2, 0.9 * (err || 1e-10) ** -0.2)))
    if (!Number.isFinite(h) || h < 1e-16) break
  }
  return { ts, ys, steps, rejected }
}
/** Named dynamical systems for the attractor laboratory. */
export const systems: Record<string, { name: string; eq: string[]; params: Record<string, number>; f: (p: Record<string, number>) => Deriv; y0: number[]; scale: number; centre: number[]; dt: number; ref: string }> = {
  lorenz: { name: 'Lorenz', eq: ['ẋ = σ(y − x)', 'ẏ = x(ρ − z) − y', 'ż = xy − βz'], params: { a: 10, b: 28, c: 8 / 3 }, y0: [1, 1, 1], scale: 1 / 9, centre: [0, 0, 25], dt: 0.005, ref: 'Lorenz 1963, J. Atmos. Sci. 20, 130',
    f: p => (_t, y, o) => { o[0] = p.a * (y[1] - y[0]); o[1] = y[0] * (p.b - y[2]) - y[1]; o[2] = y[0] * y[1] - p.c * y[2] } },
  rossler: { name: 'Rössler', eq: ['ẋ = −y − z', 'ẏ = x + ay', 'ż = b + z(x − c)'], params: { a: 0.2, b: 0.2, c: 5.7 }, y0: [1, 1, 0], scale: 1 / 5, centre: [0, 0, 6], dt: 0.02, ref: 'Rössler 1976, Phys. Lett. A 57, 397',
    f: p => (_t, y, o) => { o[0] = -y[1] - y[2]; o[1] = y[0] + p.a * y[1]; o[2] = p.b + y[2] * (y[0] - p.c) } },
  thomas: { name: 'Thomas', eq: ['ẋ = sin y − bx', 'ẏ = sin z − by', 'ż = sin x − bz'], params: { a: 0.208186, b: 0, c: 0 }, y0: [1.1, 1.1, -0.01], scale: 0.75, centre: [0, 0, 0], dt: 0.05, ref: 'Thomas 1999, Int. J. Bifurc. Chaos 9, 1889',
    f: p => (_t, y, o) => { o[0] = Math.sin(y[1]) - p.a * y[0]; o[1] = Math.sin(y[2]) - p.a * y[1]; o[2] = Math.sin(y[0]) - p.a * y[2] } },
  aizawa: { name: 'Aizawa', eq: ['ẋ = (z − b)x − 3.5y', 'ẏ = 3.5x + (z − b)y', 'ż = c + az − z³/3 − (x² + y²)(1 + 0.25z) + 0.1zx³'], params: { a: 0.95, b: 0.7, c: 0.6 }, y0: [0.1, 0, 0], scale: 2, centre: [0, 0, 0.6], dt: 0.01, ref: 'Attributed to Aizawa; see Sprott, Elegant Chaos (2010)',
    f: p => (_t, y, o) => { const [x, v, z] = y as number[]; o[0] = (z - p.b) * x - 3.5 * v; o[1] = 3.5 * x + (z - p.b) * v; o[2] = p.c + p.a * z - z ** 3 / 3 - (x * x + v * v) * (1 + 0.25 * z) + 0.1 * z * x ** 3 } },
  halvorsen: { name: 'Halvorsen', eq: ['ẋ = −ax − 4y − 4z − y²', 'ẏ = −ay − 4z − 4x − z²', 'ż = −az − 4x − 4y − x²'], params: { a: 1.89, b: 0, c: 0 }, y0: [-1.48, -1.51, 2.04], scale: 1 / 4, centre: [-3, -3, -3], dt: 0.005, ref: 'Sprott, Chaos and Time-Series Analysis (2003)',
    f: p => (_t, y, o) => { const [x, v, z] = y as number[]; o[0] = -p.a * x - 4 * v - 4 * z - v * v; o[1] = -p.a * v - 4 * z - 4 * x - z * z; o[2] = -p.a * z - 4 * x - 4 * v - x * x } },
}
/** Planar double pendulum, equal treatment of masses and lengths. y = [θ1, θ2, ω1, ω2]. */
export function doublePendulum(m1: number, m2: number, l1: number, l2: number, g: number): Deriv {
  return (_t, y, o) => {
    const d = y[0] - y[1], M = 2 * m1 + m2 - m2 * Math.cos(2 * y[0] - 2 * y[1])
    o[0] = y[2]; o[1] = y[3]
    o[2] = (-g * (2 * m1 + m2) * Math.sin(y[0]) - m2 * g * Math.sin(y[0] - 2 * y[1]) - 2 * Math.sin(d) * m2 * (y[3] ** 2 * l2 + y[2] ** 2 * l1 * Math.cos(d))) / (l1 * M)
    o[3] = (2 * Math.sin(d) * (y[2] ** 2 * l1 * (m1 + m2) + g * (m1 + m2) * Math.cos(y[0]) + y[3] ** 2 * l2 * m2 * Math.cos(d))) / (l2 * M)
  }
}
export function doublePendulumEnergy(y: ArrayLike<number>, m1: number, m2: number, l1: number, l2: number, g: number) {
  const K = 0.5 * m1 * (l1 * y[2]) ** 2 + 0.5 * m2 * ((l1 * y[2]) ** 2 + (l2 * y[3]) ** 2 + 2 * l1 * l2 * y[2] * y[3] * Math.cos(y[0] - y[1]))
  return K - (m1 + m2) * g * l1 * Math.cos(y[0]) - m2 * g * l2 * Math.cos(y[1])
}
