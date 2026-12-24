/** Descriptive statistics, distributions and classical tests. */
export const mean = (a: ArrayLike<number>) => { let s = 0; for (let i = 0; i < a.length; i++) s += a[i]; return s / a.length }
export const variance = (a: ArrayLike<number>) => { const m = mean(a); let s = 0; for (let i = 0; i < a.length; i++) s += (a[i] - m) ** 2; return s / (a.length - 1) }
export const sd = (a: ArrayLike<number>) => Math.sqrt(variance(a))
export function quantile(a: number[], q: number) { const s = [...a].sort((x, y) => x - y), p = (s.length - 1) * q, i = Math.floor(p); return s[i] + (s[Math.min(i + 1, s.length - 1)] - s[i]) * (p - i) }
const LG = [676.5203681218851, -1259.1392167224028, 771.32342877765313, -176.61502916214059, 12.507343278686905, -0.13857109526572012, 9.9843695780195716e-6, 1.5056327351493116e-7]
export function lgamma(x: number): number { if (x < 0.5) return Math.log(Math.PI / Math.abs(Math.sin(Math.PI * x))) - lgamma(1 - x); x -= 1; let a = 0.99999999999980993; const t = x + 7.5; LG.forEach((g, i) => { a += g / (x + i + 1) }); return 0.5 * Math.log(2 * Math.PI) + (x + 0.5) * Math.log(t) - t + Math.log(a) }
/** Regularised incomplete beta by Lentz continued fraction. */
export function ibeta(a: number, b: number, x: number): number {
  if (x <= 0) return 0; if (x >= 1) return 1
  if (x > (a + 1) / (a + b + 2)) return 1 - ibeta(b, a, 1 - x)
  const F = 1e-300; let c = 1, d = 1 - ((a + b) * x) / (a + 1); d = 1 / (Math.abs(d) < F ? F : d); let h = d
  for (let m = 1; m < 400; m++) { let n = (m * (b - m) * x) / ((a + 2 * m - 1) * (a + 2 * m)); d = 1 / (1 + n * d || F); c = 1 + n / c || F; h *= d * c; n = (-(a + m) * (a + b + m) * x) / ((a + 2 * m) * (a + 2 * m + 1)); d = 1 / (1 + n * d || F); c = 1 + n / c || F; const q = d * c; h *= q; if (Math.abs(q - 1) < 1e-14) break }
  return (h * Math.exp(a * Math.log(x) + b * Math.log(1 - x) + lgamma(a + b) - lgamma(a) - lgamma(b))) / a
}
/** Regularised lower incomplete gamma P(a, x). */
export function igamma(a: number, x: number) {
  if (x <= 0) return 0
  if (x < a + 1) { let s = 1 / a, t = s; for (let n = 1; n < 1000; n++) { t *= x / (a + n); s += t; if (t < s * 1e-15) break } return s * Math.exp(-x + a * Math.log(x) - lgamma(a)) }
  let b = x + 1 - a, c = 1e300, d = 1 / b, h = d; for (let i = 1; i < 1000; i++) { const an = -i * (i - a); b += 2; d = 1 / (an * d + b || 1e-300); c = b + an / c || 1e-300; const q = d * c; h *= q; if (Math.abs(q - 1) < 1e-15) break }
  return 1 - Math.exp(-x + a * Math.log(x) - lgamma(a)) * h
}
export const erf = (x: number) => (x < 0 ? -1 : 1) * igamma(0.5, x * x)
export const normalCdf = (z: number) => 0.5 * (1 + erf(z / Math.SQRT2))
export const tCdf = (t: number, v: number) => { const p = 0.5 * ibeta(v / 2, 0.5, v / (v + t * t)); return t > 0 ? 1 - p : p }
export const chi2Cdf = (x: number, k: number) => igamma(k / 2, x / 2)
export const fCdf = (x: number, a: number, b: number) => ibeta(a / 2, b / 2, (a * x) / (a * x + b))
export function tQuantile(p: number, v: number) { let lo = -200, hi = 200; for (let i = 0; i < 100; i++) { const m = (lo + hi) / 2; if (tCdf(m, v) < p) lo = m; else hi = m } return (lo + hi) / 2 }

export interface Dist { name: string; params: { key: string; label: string; min: number; max: number; step: number; value: number }[]; discrete?: boolean; pdf: (x: number, p: number[]) => number; cdf: (x: number, p: number[]) => number; range: (p: number[]) => [number, number]; mean: (p: number[]) => number; variance: (p: number[]) => number; sample: (R: { (): number; normal(): number }, p: number[]) => number; use: string }
const P = (key: string, label: string, min: number, max: number, step: number, value: number) => ({ key, label, min, max, step, value })
export const dists: Record<string, Dist> = {
  normal: { name: 'Normal', params: [P('mu', 'μ', -5, 5, 0.1, 0), P('s', 'σ', 0.2, 4, 0.1, 1)], pdf: (x, [m, s]) => Math.exp(-((x - m) ** 2) / (2 * s * s)) / (s * Math.sqrt(2 * Math.PI)), cdf: (x, [m, s]) => normalCdf((x - m) / s), range: ([m, s]) => [m - 4 * s, m + 4 * s], mean: p => p[0], variance: p => p[1] ** 2, sample: (R, [m, s]) => m + s * R.normal(), use: 'Sums of many small independent effects, measurement error.' },
  t: { name: "Student's t", params: [P('v', 'ν', 1, 40, 1, 4)], pdf: (x, [v]) => Math.exp(lgamma((v + 1) / 2) - lgamma(v / 2)) / Math.sqrt(v * Math.PI) * (1 + (x * x) / v) ** (-(v + 1) / 2), cdf: (x, [v]) => tCdf(x, v), range: () => [-6, 6], mean: p => (p[0] > 1 ? 0 : NaN), variance: p => (p[0] > 2 ? p[0] / (p[0] - 2) : Infinity), sample: (R, [v]) => { let c = 0; for (let i = 0; i < v; i++) c += R.normal() ** 2; return R.normal() / Math.sqrt(c / v) }, use: 'A mean estimated from a small sample with unknown variance.' },
  exponential: { name: 'Exponential', params: [P('l', 'λ', 0.1, 4, 0.1, 1)], pdf: (x, [l]) => (x < 0 ? 0 : l * Math.exp(-l * x)), cdf: (x, [l]) => (x < 0 ? 0 : 1 - Math.exp(-l * x)), range: ([l]) => [0, 6 / l], mean: p => 1 / p[0], variance: p => 1 / p[0] ** 2, sample: (R, [l]) => -Math.log(1 - R()) / l, use: 'Waiting time between independent events, radioactive decay.' },
  gamma: { name: 'Gamma', params: [P('k', 'k', 0.5, 12, 0.5, 3), P('th', 'θ', 0.2, 3, 0.1, 1)], pdf: (x, [k, t]) => (x <= 0 ? 0 : Math.exp((k - 1) * Math.log(x) - x / t - lgamma(k) - k * Math.log(t))), cdf: (x, [k, t]) => igamma(k, x / t), range: ([k, t]) => [0, k * t + 5 * Math.sqrt(k) * t], mean: ([k, t]) => k * t, variance: ([k, t]) => k * t * t, sample: (R, [k, t]) => { const a = k < 1 ? k + 1 : k, d = a - 1 / 3, c = 1 / Math.sqrt(9 * d); for (;;) { const z = R.normal(), v = (1 + c * z) ** 3; if (v > 0 && Math.log(R() || 1e-300) < 0.5 * z * z + d - d * v + d * Math.log(v)) return d * v * t * (k < 1 ? R() ** (1 / k) : 1) } }, use: 'Total waiting time for several events, rainfall amounts.' },
  uniform: { name: 'Uniform', params: [P('a', 'a', -5, 0, 0.5, 0), P('b', 'b', 0.5, 6, 0.5, 1)], pdf: (x, [a, b]) => (x >= a && x <= b ? 1 / (b - a) : 0), cdf: (x, [a, b]) => Math.max(0, Math.min(1, (x - a) / (b - a))), range: ([a, b]) => [a - 0.3 * (b - a), b + 0.3 * (b - a)], mean: ([a, b]) => (a + b) / 2, variance: ([a, b]) => (b - a) ** 2 / 12, sample: (R, [a, b]) => a + R() * (b - a), use: 'Rounding error, random phase.' },
  binomial: { name: 'Binomial', discrete: true, params: [P('n', 'n', 1, 60, 1, 20), P('p', 'p', 0.01, 0.99, 0.01, 0.3)], pdf: (x, [n, p]) => (x < 0 || x > n || x % 1 ? 0 : Math.exp(lgamma(n + 1) - lgamma(x + 1) - lgamma(n - x + 1) + x * Math.log(p) + (n - x) * Math.log(1 - p))), cdf: (x, [n, p]) => (x < 0 ? 0 : x >= n ? 1 : 1 - ibeta(Math.floor(x) + 1, n - Math.floor(x), p)), range: ([n]) => [0, n], mean: ([n, p]) => n * p, variance: ([n, p]) => n * p * (1 - p), sample: (R, [n, p]) => { let k = 0; for (let i = 0; i < n; i++) if (R() < p) k++; return k }, use: 'Number of successes in a fixed number of trials.' },
  poisson: { name: 'Poisson', discrete: true, params: [P('l', 'λ', 0.2, 30, 0.2, 4)], pdf: (x, [l]) => (x < 0 || x % 1 ? 0 : Math.exp(x * Math.log(l) - l - lgamma(x + 1))), cdf: (x, [l]) => (x < 0 ? 0 : 1 - igamma(Math.floor(x) + 1, l)), range: ([l]) => [0, Math.ceil(l + 5 * Math.sqrt(l) + 2)], mean: p => p[0], variance: p => p[0], sample: (R, [l]) => { const L = Math.exp(-l); let k = 0, q = 1; do { k++; q *= R() } while (q > L); return k - 1 }, use: 'Counts of rare events: photons, decays, mutations.' },
}
export interface Test { statistic: number; df: number | [number, number]; p: number; estimate: number; ci: [number, number]; name: string }
export function welch(a: number[], b: number[]): Test {
  const va = variance(a) / a.length, vb = variance(b) / b.length, se = Math.sqrt(va + vb), d = mean(a) - mean(b), t = d / se, df = (va + vb) ** 2 / (va ** 2 / (a.length - 1) + vb ** 2 / (b.length - 1)), q = tQuantile(0.975, df)
  return { name: 'Welch two-sample t-test', statistic: t, df, p: 2 * (1 - tCdf(Math.abs(t), df)), estimate: d, ci: [d - q * se, d + q * se] }
}
export function anova(groups: number[][]): Test {
  const all = groups.flat(), m = mean(all), k = groups.length, n = all.length, ssb = groups.reduce((s, g) => s + g.length * (mean(g) - m) ** 2, 0), ssw = groups.reduce((s, g) => { const gm = mean(g); return s + g.reduce((q, v) => q + (v - gm) ** 2, 0) }, 0), F = ssb / (k - 1) / (ssw / (n - k))
  return { name: 'One-way analysis of variance', statistic: F, df: [k - 1, n - k], p: 1 - fCdf(F, k - 1, n - k), estimate: ssb / (ssb + ssw), ci: [NaN, NaN] }
}
export function mannWhitney(a: number[], b: number[]): Test {
  const all = [...a.map(v => [v, 0]), ...b.map(v => [v, 1])].sort((x, y) => x[0] - y[0]), n = all.length, r = new Array(n); let ties = 0
  for (let i = 0; i < n;) { let j = i; while (j < n && all[j][0] === all[i][0]) j++; for (let k = i; k < j; k++) r[k] = (i + j + 1) / 2; ties += (j - i) ** 3 - (j - i); i = j }
  const R1 = all.reduce((s, v, i) => s + (v[1] ? 0 : r[i]), 0), n1 = a.length, n2 = b.length, U = R1 - (n1 * (n1 + 1)) / 2, mu = (n1 * n2) / 2, sg = Math.sqrt(((n1 * n2) / 12) * (n + 1 - ties / (n * (n - 1)))), z = (U - mu - Math.sign(U - mu) * 0.5) / sg
  return { name: 'Mann–Whitney U test', statistic: U, df: NaN, p: Math.min(1, 2 * (1 - normalCdf(Math.abs(z)))), estimate: U / (n1 * n2), ci: [NaN, NaN] }
}
export function correlation(x: number[], y: number[]) { const mx = mean(x), my = mean(y); let a = 0, b = 0, c = 0; for (let i = 0; i < x.length; i++) { a += (x[i] - mx) * (y[i] - my); b += (x[i] - mx) ** 2; c += (y[i] - my) ** 2 } const r = a / Math.sqrt(b * c), n = x.length, t = r * Math.sqrt((n - 2) / (1 - r * r)); return { r, t, p: 2 * (1 - tCdf(Math.abs(t), n - 2)), n } }
export const ranks = (a: number[]) => { const o = a.map((v, i) => [v, i]).sort((x, y) => x[0] - y[0]), r = new Array<number>(a.length); for (let i = 0; i < o.length;) { let j = i; while (j < o.length && o[j][0] === o[i][0]) j++; for (let k = i; k < j; k++) r[o[k][1]] = (i + j + 1) / 2; i = j } return r }
/** Ordinary least squares with standard errors and a mean-response confidence band. */
export function linreg(x: number[], y: number[]) {
  const n = x.length, mx = mean(x), my = mean(y); let sxx = 0, sxy = 0, syy = 0; for (let i = 0; i < n; i++) { sxx += (x[i] - mx) ** 2; sxy += (x[i] - mx) * (y[i] - my); syy += (y[i] - my) ** 2 }
  const b = sxy / sxx, a = my - b * mx, sse = syy - b * sxy, s = Math.sqrt(sse / (n - 2)), seb = s / Math.sqrt(sxx), sea = s * Math.sqrt(1 / n + mx * mx / sxx), t = b / seb, q = tQuantile(0.975, n - 2)
  return { slope: b, intercept: a, r2: 1 - sse / syy, se: s, seSlope: seb, seIntercept: sea, p: 2 * (1 - tCdf(Math.abs(t), n - 2)), n, ciSlope: [b - q * seb, b + q * seb] as [number, number], band: (v: number) => q * s * Math.sqrt(1 / n + (v - mx) ** 2 / sxx) }
}
export function histogram(a: number[], bins?: number, range?: [number, number]) {
  const lo = range?.[0] ?? Math.min(...a.length < 1e5 ? a : [a.reduce((p, v) => Math.min(p, v), Infinity)]), hi = range?.[1] ?? Math.max(...a.length < 1e5 ? a : [a.reduce((p, v) => Math.max(p, v), -Infinity)])
  if (!bins) { const w = 2 * (quantile(a, 0.75) - quantile(a, 0.25)) / Math.cbrt(a.length); bins = Math.max(5, Math.min(80, Math.ceil((hi - lo) / (w || (hi - lo) / 10 || 1)))) }
  const w = (hi - lo) / bins || 1, c = new Array(bins).fill(0); for (const v of a) { if (v < lo || v > hi) continue; c[Math.min(bins - 1, Math.floor((v - lo) / w))]++ }
  return { lo, w, counts: c as number[], density: c.map(k => k / (a.length * w)) as number[] }
}
/** Percentile bootstrap interval for any statistic. */
export function bootstrap(a: number[], stat: (s: number[]) => number, B: number, R: () => number) { const out: number[] = []; for (let b = 0; b < B; b++) { const s = new Array(a.length); for (let i = 0; i < a.length; i++) s[i] = a[Math.floor(R() * a.length)]; out.push(stat(s)) } return { values: out, ci: [quantile(out, 0.025), quantile(out, 0.975)] as [number, number], se: sd(out) } }
