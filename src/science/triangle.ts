export type P = [number, number]
const d = (a: P, b: P) => Math.hypot(a[0] - b[0], a[1] - b[1]), mid = (a: P, b: P): P => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]
const foot = (p: P, a: P, b: P): P => { const x = b[0] - a[0], y = b[1] - a[1], t = ((p[0] - a[0]) * x + (p[1] - a[1]) * y) / (x * x + y * y || 1); return [a[0] + t * x, a[1] + t * y] }
/** Everything classical about a triangle given its corners. Angles in radians. */
export function triangle(A: P, B: P, C: P) {
  const a = d(B, C), b = d(C, A), c = d(A, B), s = (a + b + c) / 2, cross = (B[0] - A[0]) * (C[1] - A[1]) - (B[1] - A[1]) * (C[0] - A[0]), area = Math.abs(cross) / 2, ang = (p: number, q: number, r: number) => Math.acos(Math.max(-1, Math.min(1, (q * q + r * r - p * p) / (2 * q * r || 1))))
  const D = 2 * cross, sq = (p: P) => p[0] ** 2 + p[1] ** 2, O: P = [(sq(A) * (B[1] - C[1]) + sq(B) * (C[1] - A[1]) + sq(C) * (A[1] - B[1])) / D, (sq(A) * (C[0] - B[0]) + sq(B) * (A[0] - C[0]) + sq(C) * (B[0] - A[0])) / D], G: P = [(A[0] + B[0] + C[0]) / 3, (A[1] + B[1] + C[1]) / 3], H: P = [3 * G[0] - 2 * O[0], 3 * G[1] - 2 * O[1]], I: P = [(a * A[0] + b * B[0] + c * C[0]) / (2 * s), (a * A[1] + b * B[1] + c * C[1]) / (2 * s)]
  return { a, b, c, alpha: ang(a, b, c), beta: ang(b, c, a), gamma: ang(c, a, b), area, perimeter: 2 * s, O, R: (a * b * c) / (4 * area), G, H, I, r: area / s, N: mid(O, H), mids: [mid(B, C), mid(C, A), mid(A, B)] as P[], feet: [foot(A, B, C), foot(B, C, A), foot(C, A, B)] as P[] }
}
/** Solve a triangle from three known parts. Sides a, b, c face angles A, B, C (degrees). Returns zero, one or two triangles. */
export function solveTriangle(k: Partial<Record<'a' | 'b' | 'c' | 'A' | 'B' | 'C', number>>): { a: number; b: number; c: number; A: number; B: number; C: number }[] {
  const R = Math.PI / 180, S = ['a', 'b', 'c'] as const, W = ['A', 'B', 'C'] as const, s = S.map(q => k[q]), w = W.map(q => (k[q] === undefined ? undefined : k[q]! * R)), ns = s.filter(v => v !== undefined).length, nw = w.filter(v => v !== undefined).length
  if (ns + nw !== 3) throw new Error('Give exactly three parts'); if (!ns) throw new Error('Three angles fix the shape but not the size. Give at least one side.'); if ([...s, ...w].some(v => v !== undefined && !(v > 0))) throw new Error('Sides and angles must be more than zero')
  const out: number[][] = [], fin = (q: number[]) => { const g = [0, 1, 2].map(i => Math.acos(Math.max(-1, Math.min(1, (q[(i + 1) % 3] ** 2 + q[(i + 2) % 3] ** 2 - q[i] ** 2) / (2 * q[(i + 1) % 3] * q[(i + 2) % 3]))))); if (q.every(v => v > 1e-12)) out.push([...q, ...g.map(v => v / R)]) }
  if (ns === 3) { const q = s as number[]; if (q.some((v, i) => v >= q[(i + 1) % 3] + q[(i + 2) % 3])) return []; fin(q) }
  else if (ns === 1) { const i = w.findIndex(v => v === undefined), sum = w.reduce((p: number, v) => p + (v ?? 0), 0); if (sum >= Math.PI) return []; const q = w.map((v, j) => (j === i ? Math.PI - sum : v!)), j = s.findIndex(v => v !== undefined), f = s[j]! / Math.sin(q[j]); fin(q.map(v => f * Math.sin(v))) }
  else { const i = w.findIndex(v => v !== undefined), an = w[i]!; if (an >= Math.PI) return []; const j = (i + 1) % 3, l = (i + 2) % 3; if (s[i] === undefined) { const q = [0, 0, 0]; q[j] = s[j]!; q[l] = s[l]!; q[i] = Math.sqrt(q[j] ** 2 + q[l] ** 2 - 2 * q[j] * q[l] * Math.cos(an)); fin(q) } else { const known = s[j] !== undefined ? j : l, other = known === j ? l : j, p = s[known]!, f = s[i]!, B = -2 * p * Math.cos(an), D = B * B - 4 * (p * p - f * f); if (D < -1e-12) return []; const z = Math.sqrt(Math.max(0, D)); for (const v of z < 1e-9 ? [-B / 2] : [(-B + z) / 2, (-B - z) / 2]) if (v > 1e-9) { const q = [0, 0, 0]; q[i] = f; q[known] = p; q[other] = v; fin(q) } } }
  return out.map(([a, b, c, A, B, C]) => ({ a, b, c, A, B, C }))
}
