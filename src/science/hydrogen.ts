import { rng } from './rng'
/** Exact non-relativistic hydrogen-like orbitals in atomic units (lengths in Bohr radii). */
const fact = (n: number): number => { let f = 1; for (let i = 2; i <= n; i++) f *= i; return f }
function laguerre(k: number, a: number, x: number) {
  let l0 = 1, l1 = 1 + a - x
  if (k === 0) return l0
  for (let i = 1; i < k; i++) { const l2 = ((2 * i + 1 + a - x) * l1 - (i + a) * l0) / (i + 1); l0 = l1; l1 = l2 }
  return l1
}
/** Normalised radial function R_nl(r). */
export function radial(n: number, l: number, Z: number, r: number) {
  const rho = (2 * Z * r) / n
  const N = Math.sqrt(((2 * Z) / n) ** 3 * fact(n - l - 1) / (2 * n * fact(n + l)))
  return N * Math.exp(-rho / 2) * rho ** l * laguerre(n - l - 1, 2 * l + 1, rho)
}
function legendre(l: number, m: number, x: number) {
  let pmm = 1; const s = Math.sqrt(Math.max(0, 1 - x * x))
  for (let i = 1; i <= m; i++) pmm *= -(2 * i - 1) * s
  if (l === m) return pmm
  let p1 = x * (2 * m + 1) * pmm
  for (let ll = m + 2; ll <= l; ll++) { const p2 = (x * (2 * ll - 1) * p1 - (ll + m - 1) * pmm) / (ll - m); pmm = p1; p1 = p2 }
  return p1
}
/** Real spherical harmonic (m > 0: cos mφ, m < 0: sin |m|φ). */
export function realY(l: number, m: number, cosT: number, phi: number) {
  const am = Math.abs(m)
  const N = Math.sqrt(((2 * l + 1) / (4 * Math.PI)) * (fact(l - am) / fact(l + am)))
  const P = N * legendre(l, am, cosT) * (am % 2 ? -1 : 1)
  return m === 0 ? P : Math.SQRT2 * P * (m > 0 ? Math.cos(am * phi) : Math.sin(am * phi))
}
export function psi(n: number, l: number, m: number, Z: number, x: number, y: number, z: number) {
  const r = Math.hypot(x, y, z) || 1e-9
  return radial(n, l, Z, r) * realY(l, m, z / r, Math.atan2(y, x))
}
export const energyEV = (n: number, Z: number) => (-13.605693122990 * Z * Z) / (n * n)
export const meanRadius = (n: number, l: number, Z: number) => (3 * n * n - l * (l + 1)) / (2 * Z)
export const orbitalName = (n: number, l: number) => `${n}${'spdfghik'[l]}`

/** Draw electron positions from |ψ|² by inverse-CDF sampling in r and rejection in angle. Returns xyz + sign of ψ. */
export function sampleOrbital(n: number, l: number, m: number, Z: number, count: number, seed: number) {
  const R = rng(seed), rMax = (n * n * 2.6 + 9 * n) / Z, bins = 2400, cdf = new Float64Array(bins + 1)
  for (let i = 1; i <= bins; i++) { const r = ((i - 0.5) / bins) * rMax; cdf[i] = cdf[i - 1] + r * r * radial(n, l, Z, r) ** 2 }
  let yMax = 0
  for (let i = 0; i <= 100; i++) for (let j = 0; j < 48; j++) yMax = Math.max(yMax, realY(l, m, -1 + i / 50, (j / 48) * 2 * Math.PI) ** 2)
  yMax *= 1.02
  const out = new Float32Array(count * 4)
  for (let k = 0; k < count; k++) {
    const u = R() * cdf[bins]; let lo = 0, hi = bins
    while (hi - lo > 1) { const mid = (lo + hi) >> 1; if (cdf[mid] < u) lo = mid; else hi = mid }
    const r = ((lo + (u - cdf[lo]) / (cdf[hi] - cdf[lo] || 1)) / bins) * rMax
    let c = 0, p = 0, y = 0
    do { c = R() * 2 - 1; p = R() * 2 * Math.PI; y = realY(l, m, c, p) } while (R() * yMax > y * y)
    const s = Math.sqrt(1 - c * c)
    out[k * 4] = r * s * Math.cos(p); out[k * 4 + 1] = r * s * Math.sin(p); out[k * 4 + 2] = r * c
    out[k * 4 + 3] = Math.sign(y * radial(n, l, Z, r))
  }
  return { points: out, rMax }
}
/** Vacuum wavelength in nm of the n2 → n1 transition (infinite nuclear mass). */
export const transitionNm = (n1: number, n2: number, Z = 1) => 1239.841984 / (13.605693122990 * Z * Z * (1 / n1 ** 2 - 1 / n2 ** 2))

export interface Subshell { n: number; l: number; count: number; Zeff: number }
const NOBLE: Record<string, string> = { He: '1s2', Ne: '[He] 2s2 2p6', Ar: '[Ne] 3s2 3p6', Kr: '[Ar] 3d10 4s2 4p6', Xe: '[Kr] 4d10 5s2 5p6', Rn: '[Xe] 4f14 5d10 6s2 6p6' }
/** Expand a configuration such as "[Ar] 3d6 4s2" and give each subshell its effective nuclear charge by Slater's rules (Slater 1930). */
export function slater(config: string, Z: number): Subshell[] {
  let c = config; for (let k = 0; k < 8 && /\[/.test(c); k++) c = c.replace(/\[(\w+)\]/, (_, s) => NOBLE[s] ?? '')
  const S = [...c.matchAll(/(\d)([spdf])(\d*)/g)].map(m => ({ n: +m[1], l: 'spdf'.indexOf(m[2]), count: m[3] ? +m[3] : 1 })), grp = (q: { n: number; l: number }) => q.n * 10 + (q.l < 2 ? 0 : q.l)
  return S.map(q => { let s = 0; for (const o of S) { const same = grp(o) === grp(q), k = o.count - (o.n === q.n && o.l === q.l ? 1 : 0); if (same) s += k * (q.n === 1 ? 0.3 : 0.35); else if (q.l >= 2) { if (grp(o) < grp(q)) s += o.count } else if (o.n === q.n - 1) s += 0.85 * o.count; else if (o.n < q.n - 1) s += o.count } return { ...q, Zeff: Z - s } })
}
