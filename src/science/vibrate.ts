/** Bessel function of the first kind, whole order, by its integral. */
export function besselJ(m: number, x: number) { const N = 64 + 2 * Math.ceil(Math.abs(x)); let s = 0; for (let i = 0; i <= N; i++) { const t = (Math.PI * i) / N, f = Math.cos(m * t - x * Math.sin(t)); s += i === 0 || i === N ? f / 2 : f } return s / N }
/** The n-th place where J_m crosses zero. */
export function besselZero(m: number, n: number) { n = Math.max(1, Math.round(n)); let x = m + 0.5, f = besselJ(m, x), k = 0; for (;;) { const y = x + 0.1, g = besselJ(m, y); if (f * g < 0 && ++k === n) { let a = x, b = y; for (let i = 0; i < 50; i++) { const c = (a + b) / 2; if (besselJ(m, a) * besselJ(m, c) <= 0) b = c; else a = c } return (a + b) / 2 } x = y; f = g } }
export interface Mode { f: number; amp: number; m: number; n: number; z: number }
/** Modes of a round drum struck at distance s (0 centre, 1 rim). f0 is the lowest frequency in Hz. */
export function drumModes(f0: number, s: number, M = 7, N = 6): Mode[] { const z0 = besselZero(0, 1), out: Mode[] = []; for (let m = 0; m <= M; m++) for (let n = 1; n <= N; n++) { const z = besselZero(m, n), J = besselJ(m + 1, z); out.push({ m, n, z, f: (f0 * z) / z0, amp: ((m ? 2 : 1) * besselJ(m, z * s)) / (J * J * z) }) } return out.sort((a, b) => a.f - b.f) }
/** Harmonics of a string plucked at distance s along it. */
export const stringModes = (f0: number, s: number, N = 40): Mode[] => Array.from({ length: N }, (_, i) => { const n = i + 1; return { m: 0, n, z: n, f: f0 * n, amp: (2 * Math.sin(n * Math.PI * s)) / (n * n * Math.PI * Math.PI * s * (1 - s)) } })
