import { fmt } from '@/core/units'
import type { Pt } from './types'
const nums = (p: Pt[]) => p.map(q => [Number(q.x), q.y] as const).filter(q => q.every(Number.isFinite))
/** Straight line by least squares: y = a + b x, with r² and the standard error of b. */
export function line(p: Pt[]) { return fitXY(nums(p)) }
function fitXY(L: (readonly [number, number])[]) {
  const n = L.length, mx = L.reduce((s, q) => s + q[0], 0) / n, my = L.reduce((s, q) => s + q[1], 0) / n; let xx = 0, xy = 0, yy = 0; for (const [x, y] of L) { xx += (x - mx) ** 2; xy += (x - mx) * (y - my); yy += (y - my) ** 2 }
  const b = xy / xx, rest = Math.max(0, yy - b * xy); return { a: my - b * mx, b, r2: yy ? 1 - rest / yy : 1, err: n > 2 ? Math.sqrt(rest / (n - 2) / xx) : Infinity, n }
}
/** Power law y = c xⁿ, as a straight line between logarithms. Readings that are not positive are left out. */
export function power(p: Pt[]) { const f = fitXY(nums(p).filter(q => q[0] > 0 && q[1] > 0).map(q => [Math.log(q[0]), Math.log(q[1])] as const)); return { n: f.b, c: Math.exp(f.a), r2: f.r2, err: f.err, used: f.n } }
/** Decides between exponents. The readings must spread over a factor of 1.5 at least, and the nearest exponent must be clearly nearer than the next. */
export function which(p: Pt[], exps: number[], slack = 0.35): { i: number | null; say: string } {
  const X = nums(p).map(q => q[0]).filter(x => x > 0), f = power(p); if (X.length < 3 || Math.max(...X) / Math.min(...X) < 1.5) return { i: null, say: 'These settings lie too close together. Spread them out, so that the largest is at least twice the smallest.' }
  const o = exps.map((e, i) => ({ i, d: Math.abs(e - f.n) })).sort((a, b) => a.d - b.d), gap = Math.min(...exps.flatMap((a, i) => exps.slice(i + 1).map(b => Math.abs(a - b)))), text = `The best power law through your readings has the exponent ${fmt(f.n, 3)}${Number.isFinite(f.err) && f.err > 0.004 ? `, give or take ${fmt(f.err, 2)}` : ''}.`
  return o[0].d <= gap * slack ? { i: o[0].i, say: text } : { i: null, say: `${text} That lies between the expectations, or the readings scatter too much.` }
}
export const near = (a: number, b: number, tol: number) => Math.abs(a - b) <= tol * Math.max(Math.abs(b), 1e-300)
export const ys = (p: Pt[]) => p.map(q => q.y)
export const rising = (p: Pt[]) => p.every((q, i) => !i || q.y > p[i - 1].y)
export const falling = (p: Pt[]) => p.every((q, i) => !i || q.y < p[i - 1].y)
/** Where the readings pass a level, by straight lines between neighbours. null when they never do. */
export function crossing(p: Pt[], level: number): number | null { const L = nums(p); for (let i = 1; i < L.length; i++) { const [a, b] = [L[i - 1], L[i]]; if ((a[1] - level) * (b[1] - level) <= 0 && a[1] !== b[1]) return a[0] + ((level - a[1]) / (b[1] - a[1])) * (b[0] - a[0]) } return null }
/** The steepness of the lower and of the upper half of the readings, as exponents. */
export function bend(p: Pt[]) { const h = Math.ceil(p.length / 2); return { low: power(p.slice(0, h)).n, high: power(p.slice(-h)).n } }
export const spread = (p: Pt[]) => { const X = nums(p).map(q => q[0]); return Math.max(...X) / Math.min(...X) }
export const at = (p: Pt[], x: number | string) => p.find(q => q.x === x)?.y ?? NaN
