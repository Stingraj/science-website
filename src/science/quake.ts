/** The Preliminary Reference Earth Model (Dziewonski and Anderson 1981). Radii in km, speeds in km/s. The thin ocean layer is replaced by crust. */
const L: [number, number, number[], number[]][] = [
  [0, 1221.5, [11.2622, 0, -6.364], [3.6678, 0, -4.4475]], [1221.5, 3480, [11.0487, -4.0362, 4.8023, -13.5732], [0]], [3480, 3630, [15.3891, -5.3181, 5.5242, -2.5514], [6.9254, 1.4672, -2.0834, 0.9783]], [3630, 5600, [24.952, -40.4673, 51.4832, -26.6419], [11.1671, -13.7818, 17.4575, -9.2777]],
  [5600, 5701, [29.2766, -23.6027, 5.5242, -2.5514], [22.3459, -17.2473, -2.0834, 0.9783]], [5701, 5771, [19.0957, -9.8672], [9.9839, -4.9324]], [5771, 5971, [39.7027, -32.6166], [22.3512, -18.5856]], [5971, 6151, [20.3926, -12.2569], [8.9496, -4.4597]], [6151, 6346.6, [4.1875, 3.9382], [2.1519, 2.3481]], [6346.6, 6356, [6.8], [3.9]], [6356, 6371, [5.8], [3.2]],
]
export const R = 6371, CMB = 3480, ICB = 1221.5
export function speedAt(r: number, wave: 'P' | 'S'): number { const q = L.find(l => r <= l[1]) ?? L[L.length - 1], x = r / R; return (wave === 'P' ? q[2] : q[3]).reduce((s, c, i) => s + c * x ** i, 0) }
export interface Ray { p: number; delta: number; time: number; pts: [number, number, number][]; end: 'surface' | 'core'; deepest: number }
/** Follow one ray from a source at depth km, leaving at angle a from straight down (degrees). Points are [angle°, radius km, seconds]. A shear wave stops at the liquid core.
 * Inside each thin shell the speed is taken as A r^B, for which the angle and the time have exact formulas, so the turning point needs no small steps. */
export function shoot(a: number, wave: 'P' | 'S', depth = 0): Ray {
  const r0 = R - depth, deg = 180 / Math.PI, v0 = speedAt(r0 - 1e-6, wave), p = (r0 * Math.sin(a / deg)) / v0, pts: Ray['pts'] = [[0, r0, 0]]; let r = r0, th = 0, t = 0, down = a < 90, deepest = r0
  const E = [0, ...L.map(l => l[1])], ac = (u: number) => Math.acos(Math.min(1, p / u)), sq = (u: number) => Math.sqrt(Math.max(0, u * u - p * p)), put = () => pts.push([th * deg, r, t])
  for (let n = 0; n < 4000; n++) {
    if (!down && r >= R - 1e-6) break
    const edge = down ? Math.max(0, ...E.filter(e => e < r - 1e-6)) : Math.min(...E.filter(e => e > r + 1e-6)), q = down ? Math.max(edge, r - 25) : Math.min(edge, r + 25), lo = Math.max(1, Math.min(r, q)), hi = Math.max(r, q)
    if (down && r <= 1.001) { th += Math.PI; down = false; deepest = 0; put(); continue }
    const vl = speedAt(lo + 1e-6, wave), vh = speedAt(hi - 1e-6, wave); if (vl <= 0 || vh <= 0) return { p, delta: th * deg, time: t, pts, end: 'core', deepest: Math.min(deepest, r) }
    const B = Math.log(vh / vl) / Math.log(hi / lo), k = 1 / (1 - B), ul = lo / vl, uh = hi / vh
    if (down) { if (uh <= p) { down = false; deepest = r; continue } if (ul <= p) { th += k * ac(uh); t += k * sq(uh); r = hi * (p / uh) ** k; deepest = r; put(); th += k * ac(uh); t += k * sq(uh); r = hi; down = false; put(); continue } th += k * (ac(uh) - ac(ul)); t += k * (sq(uh) - sq(ul)); r = lo }
    else { if (ul <= p || uh <= p) { down = true; continue } th += k * (ac(uh) - ac(ul)); t += k * (sq(uh) - sq(ul)); r = hi }
    put()
  }
  return { p, delta: th * deg, time: t, pts, end: 'surface', deepest }
}
/** How deep a ray went: 0 it ended at the liquid core, 1 mantle, 2 outer core, 3 inner core. */
const branch = (q: Ray) => (q.end === 'core' ? 0 : q.deepest > CMB ? 1 : q.deepest > ICB ? 2 : 3)
/** A fan of rays for reading arrival times. It is made finer wherever neighbours come out far apart, down to the last ray before the core. */
export function arrivals(wave: 'P' | 'S', depth = 0): Ray[] {
  const at = (a: number) => shoot(a, wave, depth), out: Ray[] = [], top = depth ? 178 : 89.9
  const between = (a: number, p: Ray, b: number, q: Ray) => { if (b - a < 1e-6 || (branch(p) === branch(q) && Math.abs(p.delta - q.delta) < 0.8)) return; const m = (a + b) / 2, r = at(m); between(a, p, m, r); out.push(r); between(m, r, b, q) }
  let a = 0, q = at(0); out.push(q); while (a < top) { const b = Math.min(top, a + (a < 30 ? 0.3 : a < 90 ? 0.7 : 4)), r = at(b); between(a, q, b, r); out.push(r); a = b; q = r } return out
}
/** Seconds until the first wave of the fan reaches a station at this angle. Infinity where none comes. */
export function arrive(fan: Ray[], st: number) { let s = Infinity; for (let i = 1; i < fan.length; i++) { const x = fan[i - 1], y = fan[i], b = branch(x); if (!b || b !== branch(y)) continue; const w = y.delta - x.delta, f = w ? (st - x.delta) / w : st === x.delta ? 0 : -1; if (f >= -1e-9 && f <= 1 + 1e-9) s = Math.min(s, x.time + (y.time - x.time) * f) } return s }
