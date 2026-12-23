/** Recorded spacecraft paths and small-body orbits from JPL Horizons, read back from their reduced form. */
import { positionFromElements, type Vec3 } from './orbital'

export interface Close { body: string; /** Julian date, TDB */ t: number; km: number; R: number; v: number; ends?: boolean; /** Rows of t, x, y, z (km), vx, vy, vz (km/s), centred on the body */ path: number[] }
export interface Voyage { id: string; from: number; to: number; /** Rows of t, x, y, z (au), vx, vy, vz (au/day), ecliptic J2000 */ path: number[]; close: Close[] }
export const AU = 149597870.7, KMS = AU / 86400, /** Sun's pull, km³/s² */ GM = 132712440041.94
export const toJD = (ms: number) => ms / 864e5 + 2440587.5, fromJD = (jd: number) => (jd - 2440587.5) * 864e5

/** State at a time, on the cubic Hermite curve through the stored rows. k is the number of velocity time units in a day. */
export function at(path: ArrayLike<number>, t: number, k = 1): { r: Vec3; v: Vec3 } {
  const n = path.length / 7; let lo = 0, hi = n - 1; if (t <= path[0]) hi = 1; else if (t >= path[hi * 7]) lo = hi - 1; else while (hi - lo > 1) { const m = (lo + hi) >> 1; if (path[m * 7] <= t) lo = m; else hi = m }
  const a = lo * 7, b = hi * 7, h = (path[b] - path[a]) * k, s = Math.max(0, Math.min(1, ((t - path[a]) * k) / h)), s2 = s * s, s3 = s2 * s, r: Vec3 = [0, 0, 0], v: Vec3 = [0, 0, 0]
  for (let i = 1; i < 4; i++) { const p = path[a + i], q = path[b + i], u = path[a + i + 3], w = path[b + i + 3]; r[i - 1] = (2 * s3 - 3 * s2 + 1) * p + (s3 - 2 * s2 + s) * h * u + (3 * s2 - 2 * s3) * q + (s3 - s2) * h * w; v[i - 1] = ((6 * s2 - 6 * s) * (p - q)) / h + (3 * s2 - 4 * s + 1) * u + (3 * s2 - 2 * s) * w }
  return { r, v }
}
/** Points along a path for drawing: more of them where it turns. */
export function trace(path: ArrayLike<number>, k = 1, degrees = 3): { t: number; r: Vec3; v: Vec3 }[] {
  const out = [{ t: path[0], ...at(path, path[0], k) }]
  for (let i = 7; i < path.length; i += 7) { const u = [path[i - 3], path[i - 2], path[i - 1]], w = [path[i + 4], path[i + 5], path[i + 6]], c = (u[0] * w[0] + u[1] * w[1] + u[2] * w[2]) / (Math.hypot(...u) * Math.hypot(...w)), n = Math.min(48, Math.max(3, Math.ceil((Math.acos(Math.max(-1, Math.min(1, c))) * 180) / Math.PI / degrees))); for (let j = 1; j <= n; j++) { const t = path[i - 7] + ((path[i] - path[i - 7]) * j) / n; out.push({ t, ...at(path, t, k) }) } }
  return out
}
export const speed = (v: Vec3) => Math.hypot(...v) * KMS
/** Speed needed at this distance (au) to leave the Sun for good, km/s. */
export const escape = (r: number) => Math.sqrt((2 * GM) / (r * AU))
/** The mission stayed at this planet, or its stored path stops during the encounter. */
export const arrives = (id: string, v: Voyage, c: Close) => ['cassini', 'juno', 'galileo', 'messenger'].includes(id) && c === v.close[v.close.length - 1]
/**
 * What a fly-by did. In the planet's own view the craft leaves as fast as it came, only turned; adding the planet's motion
 * (km/s, ecliptic J2000, at closest approach) before and after the turn gives the speed around the Sun that the planet gave
 * or took. This leaves out what the Sun's pull did in the same days, which `before` and `after` include.
 * Null where the Sun-centred path does not cover the whole encounter.
 */
export function assist(v: Voyage, c: Close, planet: Vec3) {
  if (c.path[0] < v.from || c.path[c.path.length - 7] > v.to) return null
  const n = c.path.length, a = c.path.slice(4, 7), b = c.path.slice(n - 3), cos = (a[0] * b[0] + a[1] * b[1] + a[2] * b[2]) / (Math.hypot(...a) * Math.hypot(...b)), sun = (u: number[]) => Math.hypot(u[0] + planet[0], u[1] + planet[1], u[2] + planet[2])
  return { bend: (Math.acos(Math.max(-1, Math.min(1, cos))) * 180) / Math.PI, gain: sun(b) - sun(a), before: speed(at(v.path, c.path[0]).v), after: speed(at(v.path, c.path[n - 7]).v), days: c.path[n - 7] - c.path[0] }
}

export interface Orbit { name: string; from: string; to: string; /** Rows of the first date served, e, q (au), i, node, peri (degrees), perihelion time */ el: number[] }
/** Position from the stored elements that serve this date. */
export function smallBody(o: Orbit, jd: number): { r: Vec3; a: number; e: number; q: number; T: number } {
  const i = smallRow(o, jd), e = o.el[i + 1], q = o.el[i + 2]; return { r: place(o.el, i, jd), a: q / (1 - e), e, q, T: o.el[i + 6] }
}
const smallRow = (o: Orbit, jd: number) => { let lo = 0, hi = o.el.length / 7; while (hi - lo > 1) { const m = (lo + hi) >> 1; if (o.el[m * 7] <= jd) lo = m; else hi = m } return lo * 7 }
const place = (E: number[], i: number, jd: number) => { const e = E[i + 1], a = E[i + 2] / (1 - e), D = Math.PI / 180; return positionFromElements(a, e, E[i + 3] * D, E[i + 4] * D, E[i + 5] * D, (0.01720209895 / a ** 1.5) * (jd - E[i + 6])) }
const load = <T,>(f: string, what: string) => { let p: Promise<T> | undefined; return () => (p ??= fetch(`./data/${f}`).then(r => { if (!r.ok) throw new Error(`${what} could not be loaded`); return r.json() as Promise<T> })) }
export const voyages = load<{ made: string; missions: Record<string, Voyage> }>('missions.json', 'The mission paths')
export const smallBodies = load<{ made: string; bodies: Record<string, Orbit> }>('small-bodies.json', 'The asteroid and comet orbits')

/** Name and one line about each spacecraft. */
export const CRAFT: Record<string, [string, string]> = {
  voyager2: ['Voyager 2', 'The only visitor Uranus and Neptune have had. The planets line up for such a tour about once in 175 years.'], voyager1: ['Voyager 1', 'The farthest thing people have made. Saturn threw it up and out of the plane of the planets.'],
  pioneer10: ['Pioneer 10', 'First through the asteroid belt and first to Jupiter. Its last signal came in January 2003.'], pioneer11: ['Pioneer 11', 'Jupiter sent it back across the Solar System to become the first visitor to Saturn.'],
  parker: ['Parker Solar Probe', 'Seven passes of Venus lowered it towards the Sun. Nothing people have made has moved faster.'], cassini: ['Cassini', 'Venus twice, Earth and Jupiter, all to reach Saturn. The path here ends on arrival; it then circled Saturn until 2017.'],
  newhorizons: ['New Horizons', 'It left Earth faster than any craft before it, and still needed nine and a half years to reach Pluto.'], ulysses: ['Ulysses', 'Jupiter turned its path on edge, so that it could look down on the poles of the Sun.'],
  galileo: ['Galileo', 'It set off towards Venus, the wrong way, because its rocket could not reach Jupiter directly.'], rosetta: ['Rosetta', 'Ten years and four fly-bys, to meet a comet and travel beside it.'],
  messenger: ['MESSENGER', 'Six fly-bys, all to slow down enough to stay at Mercury.'], dawn: ['Dawn', 'A faint ion engine pushed for years. It is the only craft to have orbited two worlds beyond Earth and Moon, Vesta and Ceres.'],
  juno: ['Juno', 'Two years after launch it came back past Earth to collect the speed for Jupiter.'], osirisrex: ['OSIRIS-REx', 'It fetched a piece of asteroid Bennu and dropped it off while passing Earth.'], clipper: ['Europa Clipper', 'On its way to Jupiter’s moon Europa by way of Mars and Earth, due in April 2030.'],
}
/** The encounter under way at this time: place relative to the planet (km) and how far to trust it over the Sun-centred path, 0 to 1. */
export function encounter(v: Voyage, jd: number): { close: Close; r: Vec3; w: number } | null {
  for (const c of v.close) { const a = c.path[0], b = c.path[c.path.length - 7]; if (jd < a || jd > b) continue; const f = Math.min(1, (jd - a) / ((c.t - a) * 0.4 || 1), c.ends ? 1 : (b - jd) / ((b - c.t) * 0.4 || 1)); return { close: c, r: at(c.path, jd, 86400).r, w: f * f * (3 - 2 * f) } }
  return null
}
/** The ellipse a small body is on at this date, evenly spaced around it. */
export function ellipse(o: Orbit, jd: number, n: number): Vec3[] {
  const { a, e, T } = smallBody(o, jd), out: Vec3[] = [], k = 0.01720209895 / a ** 1.5, row = smallRow(o, jd); for (let i = 0; i <= n; i++) { const E = (i / n) * 2 * Math.PI; out.push(place(o.el, row, T + (E - e * Math.sin(E)) / k)) } return out
}
