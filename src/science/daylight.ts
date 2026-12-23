import * as A from 'astronomy-engine'
/** Sun and Moon as seen from the centre of the Earth, in Earth radii, in axes fixed to the equator of the day: x towards the spring point, y north, z = −(right-handed y). */
export const ERAD = 6378.137, KM_AU = 149597870.7, MOON = 1737.4 / ERAD, SUN = 695700 / ERAD
export type V = [number, number, number]
const map = (v: { x: number; y: number; z: number }): V => { const k = KM_AU / ERAD; return [v.x * k, v.z * k, -v.y * k] }
export interface Sky { sun: V; moon: V; spin: number; phase: number; lit: number }
export function sky(date: Date): Sky { const t = A.MakeTime(date), R = A.Rotation_EQJ_EQD(t); return { sun: map(A.RotateVector(R, A.GeoVector(A.Body.Sun, t, true))), moon: map(A.RotateVector(R, A.GeoMoon(t))), spin: (A.SiderealTime(t) * Math.PI) / 12, phase: A.MoonPhase(t), lit: A.Illumination(A.Body.Moon, t).phase_fraction } }
export const len = (v: ArrayLike<number>) => Math.hypot(v[0], v[1], v[2]), dot = (a: ArrayLike<number>, b: ArrayLike<number>) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]
/** Direction of a place on the turning Earth. */
export const place = (lat: number, lon: number, spin: number): V => { const f = (lat * Math.PI) / 180, l = (lon * Math.PI) / 180 + spin; return [Math.cos(f) * Math.cos(l), Math.sin(f), -Math.cos(f) * Math.sin(l)] }
export const declination = (s: V) => (Math.asin(s[1] / len(s)) * 180) / Math.PI
/** Hours from sunrise to sunset, counting the bending of light by the air and the width of the Sun. */
export function dayLength(lat: number, dec: number) { const f = (lat * Math.PI) / 180, d = (dec * Math.PI) / 180, c = (Math.sin(-0.833 * (Math.PI / 180)) - Math.sin(f) * Math.sin(d)) / (Math.cos(f) * Math.cos(d)); return c >= 1 ? 0 : c <= -1 ? 24 : (24 * Math.acos(c)) / Math.PI }
/** Share of one disc hidden by another, from their radii and separation (any one unit). */
export function hidden(rs: number, rm: number, d: number) { if (d >= rs + rm) return 0; if (d <= rm - rs) return 1; if (d <= rs - rm) return (rm / rs) ** 2; const a = Math.acos(Math.max(-1, Math.min(1, (d * d + rs * rs - rm * rm) / (2 * d * rs)))), b = Math.acos(Math.max(-1, Math.min(1, (d * d + rm * rm - rs * rs) / (2 * d * rm)))); return (rs * rs * (a - Math.sin(2 * a) / 2) + rm * rm * (b - Math.sin(2 * b) / 2)) / (Math.PI * rs * rs) }
/** Share of the Sun that the Moon hides from a point on the Earth. */
export function eclipsed(q: V, s: Sky) { const m = s.moon.map((v, i) => v - q[i]) as V, u = s.sun.map((v, i) => v - q[i]) as V; if (dot(u, q) < 0) return 0; const lm = len(m), lu = len(u), c = Math.min(1, dot(m, u) / (lm * lu)); return hidden(Math.asin(SUN / lu), Math.asin(MOON / lm), Math.acos(c)) }
/** Where the axis of the Moon’s shadow meets the Earth, if it does. */
export function shadowPoint(s: Sky): V | null { const d = s.moon.map((v, i) => v - s.sun[i]) as V, l = len(d); for (let i = 0; i < 3; i++) d[i] /= l; const b = dot(s.moon, d), c = dot(s.moon, s.moon) - 1, D = b * b - c; if (D < 0) return null; const t = -b - Math.sqrt(D); if (t < 0) return null /* the Moon is behind the Earth, and its shadow points away */; return s.moon.map((v, i) => v + d[i] * t) as V }
/** Height of the still-water tide in metres at a direction from the centre: Moon and Sun, before coasts and depth shape it. */
export function tide(q: V, s: Sky) { const f = (b: V, k: number, d0: number) => { const l = len(b), c = dot(q, b) / l; return k * (d0 / l) ** 3 * (1.5 * c * c - 0.5) }; return { moon: f(s.moon, 0.358, 60.268), sun: f(s.sun, 0.164, KM_AU / ERAD) } }
export const nextSolar = (d: Date) => A.SearchGlobalSolarEclipse(d), nextLunar = (d: Date) => A.SearchLunarEclipse(d)
