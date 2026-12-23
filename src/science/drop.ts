/** Light through a round drop of water. */
/** Density of water in g/cm³ at normal pressure, 0 to 100 °C (Kell 1975). */
export const dense = (C: number) => (0.99983952 + C * (0.016945176 + C * (-7.9870401e-6 + C * (-4.6170461e-8 + C * (1.0556302e-10 - C * 2.8054253e-13))))) / (1 + 0.01687985 * C)
/** Refractive index of water after the IAPWS release of 1997, for a wavelength in nanometres and a temperature in °C. */
export function water(nm: number, C = 20) { const l = nm / 589, L = l * l, T = (C + 273.15) / 273.15, r = dense(C), U = 0.229202 ** 2, R = 5.432937 ** 2, k = r * (0.244257733 + 0.00974634476 * r - 0.00373234996 * T + 0.000268678472 * L * T + 0.0015892057 / L + 0.00245934259 / (L - U) + 0.90070492 / (L - R) - 0.0166626219 * r * r); return Math.sqrt((1 + 2 * k) / (1 - k)) }
/** Turn of a ray that enters at b (0 centre, 1 edge) and is reflected k times inside, in degrees. */
export const deviation = (b: number, n: number, k = 1) => { const i = Math.asin(b), r = Math.asin(b / n); return ((2 * (i - r) + k * (Math.PI - 2 * r)) * 180) / Math.PI }
/** Angle between the leaving ray and the point opposite the Sun. */
export const bowAngle = (b: number, n: number, k = 1) => { const d = deviation(b, n, k) % 360; return Math.abs(180 - d) }
/** Where the rays bunch together: the angle of the rainbow. */
export function bow(n: number, k = 1) { const c = Math.sqrt((n * n - 1) / (k * k + 2 * k)), b = Math.sqrt(1 - c * c); return { b, angle: bowAngle(b, n, k) } }
/** Share of light that gets through: two refractions and k reflections, averaged over both polarisations. */
export function strength(b: number, n: number, k = 1) { const ci = Math.sqrt(1 - b * b), cr = Math.sqrt(1 - (b / n) ** 2), s = ((ci - n * cr) / (ci + n * cr)) ** 2, p = ((n * ci - cr) / (n * ci + cr)) ** 2; return 0.5 * ((1 - s) ** 2 * s ** k + (1 - p) ** 2 * p ** k) }
/** Points of the ray in the plane of the drop of radius 1: from far left, through the drop, and out. */
export function path(b: number, n: number, k = 1, reach = 3) {
  const i = Math.asin(b), r = Math.asin(b / n), P: [number, number][] = [[-reach, b]]; let a = Math.PI - i; P.push([Math.cos(a), Math.sin(a)]); for (let j = 0; j <= k; j++) { a += Math.PI + 2 * r; P.push([Math.cos(a), Math.sin(a)]) }
  const d = -(deviation(b, n, k) * Math.PI) / 180, e = P.at(-1)!; P.push([e[0] + reach * Math.cos(d), e[1] + reach * Math.sin(d)]); return P
}
/** Brightness against the angle from the point opposite the Sun, for light of one colour, smoothed over the Sun’s half degree. */
export function glow(n: number, k: number, bins = 720, max = 90, sun = 0.53) { const H = new Float64Array(bins), N = 60000; for (let i = 0; i < N; i++) { const b = (i + 0.5) / N, a = bowAngle(b, n, k); if (a < max) H[Math.floor((a / max) * bins)] += b * strength(b, n, k) } const S = new Float64Array(bins), w = Math.max(1, Math.round(((sun / 2) * bins) / max)); for (let i = 0; i < bins; i++) { let s = 0, c = 0; for (let j = -w; j <= w; j++) if (i + j >= 0 && i + j < bins) { const g = Math.sqrt(1 - (j / (w + 0.5)) ** 2); s += H[i + j] * g; c += g } S[i] = s / c / Math.max(0.004, Math.sin((((i + 0.5) / bins) * max * Math.PI) / 180)) } return S }
