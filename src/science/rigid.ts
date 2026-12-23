/** A rigid body turning, with or without gravity pulling at it about a fixed point. Vectors are in body axes unless said otherwise. */
export type Q4 = [number, number, number, number]; export type V = [number, number, number]
export const turn = (q: ArrayLike<number>, v: ArrayLike<number>): V => { const [x, y, z, w] = [q[0], q[1], q[2], q[3]], tx = 2 * (y * v[2] - z * v[1]), ty = 2 * (z * v[0] - x * v[2]), tz = 2 * (x * v[1] - y * v[0]); return [v[0] + w * tx + y * tz - z * ty, v[1] + w * ty + z * tx - x * tz, v[2] + w * tz + x * ty - y * tx] }
const back = (q: ArrayLike<number>, v: ArrayLike<number>) => turn([-q[0], -q[1], -q[2], q[3]], v)
export class Rigid {
  I: V; y: Float64Array; t = 0; /** Weight times distance from the pivot to the centre of mass, along the body’s own y axis (N m). */ mgr: number
  constructor(I: V, w: V, q: Q4 = [0, 0, 0, 1], mgr = 0) { this.I = I; this.mgr = mgr; this.y = Float64Array.from([...w, ...q]) }
  get w(): V { return [this.y[0], this.y[1], this.y[2]] } get q(): Q4 { return [this.y[3], this.y[4], this.y[5], this.y[6]] }
  private f(s: ArrayLike<number>, o: Float64Array) {
    const [a, b, c] = this.I, wx = s[0], wy = s[1], wz = s[2], q = [s[3], s[4], s[5], s[6]]; let tx = 0, tz = 0; if (this.mgr) { const g = back(q, [0, -1, 0]); tx = this.mgr * g[2]; tz = -this.mgr * g[0] }
    o[0] = ((b - c) * wy * wz + tx) / a; o[1] = ((c - a) * wz * wx) / b; o[2] = ((a - b) * wx * wy + tz) / c
    o[3] = 0.5 * (q[3] * wx + q[1] * wz - q[2] * wy); o[4] = 0.5 * (q[3] * wy + q[2] * wx - q[0] * wz); o[5] = 0.5 * (q[3] * wz + q[0] * wy - q[1] * wx); o[6] = -0.5 * (q[0] * wx + q[1] * wy + q[2] * wz)
  }
  step(h: number) { const y = this.y, k = [0, 1, 2, 3].map(() => new Float64Array(7)), s = new Float64Array(7); this.f(y, k[0]); for (const [i, c] of [[1, 0.5], [2, 0.5], [3, 1]] as const) { for (let j = 0; j < 7; j++) s[j] = y[j] + h * c * k[i - 1][j]; this.f(s, k[i]) } for (let j = 0; j < 7; j++) y[j] += (h / 6) * (k[0][j] + 2 * k[1][j] + 2 * k[2][j] + k[3][j]); const n = Math.hypot(y[3], y[4], y[5], y[6]); for (let j = 3; j < 7; j++) y[j] /= n; this.t += h }
  /** Angular momentum in the room’s axes. */
  L(): V { return turn(this.q, [this.I[0] * this.y[0], this.I[1] * this.y[1], this.I[2] * this.y[2]]) }
  axis(): V { return turn(this.q, [0, 1, 0]) }
  energy() { const [a, b, c] = this.I, w = this.w; return 0.5 * (a * w[0] ** 2 + b * w[1] ** 2 + c * w[2] ** 2) + this.mgr * this.axis()[1] }
}
