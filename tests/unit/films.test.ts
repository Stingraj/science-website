import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { Axon } from '@/science/nerve'
import { MS, Sheet } from '@/science/excitable'
import { CRYSTALS, density, neighbours, powder } from '@/science/crystal'
import { Rigid, turn } from '@/science/rigid'
import { bow, deviation, strength, water } from '@/science/drop'
import { aberration, aboard, doppler, gamma, seen } from '@/science/relativity'
import { besselJ, besselZero, drumModes, stringModes } from '@/science/vibrate'
import { shoot, speedAt } from '@/science/quake'
import { age, FFT3, growth, PLANCK, Universe } from '@/science/cosmos'
import { Population } from '@/science/evolve'
import { CHAINS, drop, Nuclides } from '@/science/nuclei'
import { dayLength, declination, eclipsed, hidden, nextLunar, nextSolar, place, shadowPoint, sky, tide } from '@/science/daylight'
import { rng } from '@/science/rng'

const fire = (a: Axon, ms: number, I = 60, dt = 0.01) => { a.push(I); for (let t = 0; t < ms; t += dt) { if (t > 0.5) a.push(0); a.step(dt) } return a }
describe('a nerve', () => {
  it('conducts at the speed Hodgkin and Huxley calculated, 18.8 m/s in the squid at 18.5 °C', () => { const v = fire(new Axon({ d: 476, T: 18.5, wrapped: false, L: 100, n: 500 }), 7, 400, 0.005).speed(); expect(v).toBeGreaterThan(18); expect(v).toBeLessThan(19.6) })
  it('is faster in proportion to the square root of its width', () => { const f = (d: number, L: number) => fire(new Axon({ d, T: 18.5, wrapped: false, L, n: 500 }), 7, 400, 0.005).speed(); expect(f(476, 100) / f(119, 50)).toBeCloseTo(2, 1) })
  it('ignores a weak push and stays silent without sodium', () => { expect(Math.max(...fire(new Axon({ d: 476, T: 18.5, wrapped: false }), 3, 5).V)).toBeLessThan(-40); expect(fire(new Axon({ d: 476, T: 18.5, wrapped: false, na: 0.1 }), 6, 100).speed()).toBeNaN() })
  it('is many times faster when wrapped', () => { const w = fire(new Axon({ d: 10, T: 20, wrapped: true }), 6, 900, 0.004).speed(), b = fire(new Axon({ d: 10, T: 20, wrapped: false, L: 14 }), 7, 400, 0.01).speed(); expect(w / b).toBeGreaterThan(5) })
})
describe('heart muscle', () => {
  it('carries a beat across and falls quiet again', () => { const s = new Sheet(120, 40); s.spark(x => x < 4); let far = 0; for (let i = 0; i < 1000; i++) { s.step(); far = Math.max(far, s.u[20 * 120 + 100]) } expect(far).toBeGreaterThan(0.85); for (let i = 0; i < 6000; i++) s.step(); expect(s.excited()).toBe(0) })
  it('keeps a spiral turning by itself after a badly timed second beat', () => { const s = new Sheet(160, 160); s.spark(x => x < 4); let i = 0; for (; i < 4000; i++) { s.step(); if (s.t > 40 && s.u[80 * 160 + 80] < 0.1 && s.u[80 * 160 + 130] < 0.95 && s.t > 60) break } s.spark((x, y) => x < 80 && y < 80); for (let k = 0; k < 6000; k++) s.step(); expect(s.tips().length).toBeGreaterThan(0); expect(s.excited()).toBeGreaterThan(0.05) })
})
describe('one beat', () => {
  it('keeps a piece of heart muscle active for about 330 ms, the length its time scale was fitted to', () => { const s = new Sheet(60, 3); s.spark(x => x < 4); let on = 0, off = 0; for (let i = 0; i < 6000 && !off; i++) { s.step(); const u = s.u[60 + 30]; if (!on && u > 0.1) on = s.t; else if (on && s.t > on + 5 && u < 0.1) off = s.t } expect((off - on) * MS).toBeGreaterThan(315); expect((off - on) * MS).toBeLessThan(345) })
})
describe('crystals', () => {
  it.each(Object.entries(CRYSTALS))('%s has its measured density', (_k, s) => { expect(density(s) / s.density).toBeGreaterThan(0.985); expect(density(s) / s.density).toBeLessThan(1.015) })
  it('has the right neighbours', () => { const n = (k: string) => neighbours(CRYSTALS[k]); expect(n('salt')).toEqual({ d: expect.closeTo(2.82, 2), n: 6 }); expect(n('diamond').n).toBe(4); expect(n('diamond').d).toBeCloseTo(1.545, 2); expect(n('graphite').n).toBe(3); expect(n('graphite').d).toBeCloseTo(1.422, 2); expect(n('copper').n).toBe(12); expect(n('iron').n).toBe(8); expect(n('quartz').n).toBeGreaterThanOrEqual(2); expect(n('quartz').d).toBeCloseTo(1.61, 1) })
  it('gives X-ray peaks at the published angles', () => { const at = (k: string, hkl: string) => powder(CRYSTALS[k]).find(q => q.hkl === hkl)!; expect(at('salt', '2 0 0').tt).toBeCloseTo(31.7, 1); expect(at('salt', '2 0 0').I).toBe(100); expect(at('copper', '1 1 1').tt).toBeCloseTo(43.3, 1); expect(at('iron', '1 1 0').tt).toBeCloseTo(44.67, 1); expect(at('diamond', '1 1 1').tt).toBeCloseTo(43.92, 1); expect(at('graphite', '0 0 2').tt).toBeCloseTo(26.54, 1); expect(at('quartz', '1 0 1') ?? at('quartz', '0 1 1')).toBeTruthy(); expect(powder(CRYSTALS.diamond).some(q => q.hkl === '2 0 0' || q.hkl === '2 2 2')).toBe(false); expect(powder(CRYSTALS.iron).some(q => q.hkl === '1 0 0')).toBe(false) })
})
describe('spinning things', () => {
  it('keep energy and angular momentum when nothing pulls', () => { const b = new Rigid([1, 2, 3], [0.01, 6, 0.01]), E = b.energy(), L = b.L(); let flips = 0, s = 1; for (let i = 0; i < 40000; i++) { b.step(0.0005); const q = Math.sign(turn(b.q, [0, 1, 0])[1]); if (q !== s) { flips++; s = q } } expect(b.energy() / E).toBeCloseTo(1, 8); expect(b.L()[1] / L[1]).toBeCloseTo(1, 8); expect(flips, 'the middle axis flips over').toBeGreaterThan(2) })
  it('stay put about the longest and shortest axis', () => { for (const [I, k] of [[[2, 1, 3], 1], [[1, 3, 2], 1]] as const) { const b = new Rigid([...I] as [number, number, number], [0.01, 6, 0.01]); let low = 1; for (let i = 0; i < 20000; i++) { b.step(0.0005); low = Math.min(low, turn(b.q, [0, 1, 0])[k]) } expect(low).toBeGreaterThan(0.99) } })
  it('a fast top goes round at mgr / Iω', () => { const I: [number, number, number] = [0.002, 0.001, 0.002], w = 300, mgr = 0.05, a = 0.4, s = Math.sin(a / 2), b = new Rigid(I, [0, w, 0], [0, 0, -s, Math.cos(a / 2)], mgr); let p = Math.atan2(b.axis()[2], b.axis()[0]), sum = 0; const T = 20; for (let t = 0; t < T; t += 0.0002) { b.step(0.0002); const q = Math.atan2(b.axis()[2], b.axis()[0]); let d = q - p; if (d > Math.PI) d -= 2 * Math.PI; if (d < -Math.PI) d += 2 * Math.PI; sum += d; p = q } expect(Math.abs(sum / T) / (mgr / (I[1] * w))).toBeCloseTo(1, 1) })
})
describe('a raindrop', () => {
  it('bends light as measured water does', () => { expect(water(589.3)).toBeCloseTo(1.3333, 3); expect(water(404.7)).toBeCloseTo(1.3428, 3); expect(water(656.3)).toBeCloseTo(1.3312, 3) })
  it('puts the bow at 42 degrees for red and 40 for violet, and the second one outside it with its colours reversed', () => { const r = water(700), v = water(400); expect(bow(r).angle).toBeCloseTo(42.4, 0); expect(bow(v).angle).toBeCloseTo(40.5, 0); expect(bow(r, 2).angle).toBeCloseTo(50.3, 0); expect(bow(v, 2).angle).toBeCloseTo(53.6, 0) })
  it('turns light least at the bow and dims the second one', () => { const n = 1.333, b = bow(n).b; expect(deviation(b, n)).toBeLessThan(deviation(b + 0.05, n)); expect(deviation(b, n)).toBeLessThan(deviation(b - 0.05, n)); expect(strength(bow(n, 2).b, n, 2)).toBeLessThan(strength(b, n, 1)) })
})
describe('near the speed of light', () => {
  it('follows the exact formulas', () => { expect(gamma(0.6)).toBeCloseTo(1.25); expect(gamma(0.8)).toBeCloseTo(5 / 3); expect(doppler([0, 0, 1], 0.6)).toBeCloseTo(2); expect(doppler([0, 0, -1], 0.6)).toBeCloseTo(0.5); expect(aberration(90, 0.5)).toBeCloseTo(60); expect(aboard(4.2465, 0.99)).toBeCloseTo(0.605, 2) })
  it('moves what it draws to the angle aberration demands', () => { for (const a of [20, 90, 150]) { const t = (a * Math.PI) / 180, q = seen([Math.sin(t) * 7, 0, Math.cos(t) * 7], 0.8); expect((Math.atan2(Math.hypot(q[0], q[1]), q[2]) * 180) / Math.PI).toBeCloseTo(aberration(a, 0.8), 6) } })
})
describe('things that ring', () => {
  it('knows the zeros of Bessel functions', () => { expect(besselZero(0, 1)).toBeCloseTo(2.404826, 5); expect(besselZero(1, 1)).toBeCloseTo(3.831706, 5); expect(besselZero(2, 3)).toBeCloseTo(11.619841, 5); expect(besselJ(0, 0)).toBeCloseTo(1, 10) })
  it('a drum is out of tune with itself and a string is not', () => { const d = drumModes(100, 0.4); expect(d[1].f / d[0].f).toBeCloseTo(1.5933, 3); expect(d[2].f / d[0].f).toBeCloseTo(2.1355, 3); expect(stringModes(110, 0.2)[4].amp).toBeCloseTo(0, 10); expect(stringModes(110, 0.2)[2].f).toBe(330) })
})
describe('earthquake waves', () => {
  it('uses the reference Earth', () => { expect(speedAt(3500, 'P')).toBeCloseTo(13.7, 1); expect(speedAt(3400, 'P')).toBeCloseTo(8.2, 1); expect(speedAt(2000, 'S')).toBe(0); expect(speedAt(600, 'P')).toBeCloseTo(11.2, 1) })
  it('arrives when seismologists expect it', () => {
    const at = (w: 'P' | 'S', D: number) => { let best = { d: 1e9, t: 0, dl: 0 }; for (let a = 14; a < 80; a += 0.05) { const q = shoot(a, w); if (q.end === 'surface' && q.deepest > 3480 && Math.abs(q.delta - D) < best.d) best = { d: Math.abs(q.delta - D), t: q.time, dl: q.delta } } return best }
    const P = at('P', 60), S = at('S', 60); expect(P.t / 60).toBeCloseTo(10.1, 0); expect(S.t / 60).toBeCloseTo(18.4, 0); expect(shoot(0.0001, 'P').time / 60).toBeCloseTo(20.2, 0)
  })
  it('leaves a shadow behind the core', () => { let far = 0; for (let a = 12; a < 60; a += 0.02) { const q = shoot(a, 'P'); if (q.end === 'surface' && q.deepest > 3480) far = Math.max(far, q.delta) } expect(far).toBeGreaterThan(95); expect(far).toBeLessThan(105); let stop = 0; for (let a = 1; a < 25; a += 1) if (shoot(a, 'S').end === 'core') stop++; expect(stop).toBeGreaterThan(10) })
})
describe('the cosmic web', () => {
  it('has the measured age and slows its growth because of dark energy', () => { expect(age(PLANCK, 1)).toBeCloseTo(13.8, 1); expect(growth(PLANCK, 1)).toBeCloseTo(1); expect(growth(PLANCK, 0.5)).toBeGreaterThan(0.58); expect(growth({ ...PLANCK, Om: 1 }, 0.5)).toBeCloseTo(0.5, 2) })
  it('transforms there and back', () => { const f = new FFT3(8), a = Float64Array.from({ length: 512 }, (_, i) => Math.sin(i * 1.7)), b = a.slice(), z = new Float64Array(512); f.run(a, z, -1); f.run(a, z, 1); for (let i = 0; i < 512; i++) expect(a[i]).toBeCloseTo(b[i], 10) })
  it('grows long ripples as linear theory says', () => {
    const c = { ...PLANCK, s8: 0.02 }, n = 64, u = new Universe(c, 200, 32, n, 0.1, rng(4)), F = new FFT3(n), K = (i: number) => (i < n / 2 ? i : i - n)
    const long = () => { const r = u.density().slice(), q = new Float64Array(n ** 3); F.run(r, q, -1); let s = 0; for (let z = 0, i = 0; z < n; z++) for (let y = 0; y < n; y++) for (let x = 0; x < n; x++, i++) { const k = Math.hypot(K(x), K(y), K(z)); if (k > 0 && k < 3.5) s += r[i] ** 2 + q[i] ** 2 } return Math.sqrt(s) }
    const r0 = long(), D0 = growth(c, u.a); for (let i = 0; i < 20; i++) u.step(0.02); const r = long() / r0, D = growth(c, u.a) / D0; expect(r / D).toBeGreaterThan(0.96); expect(r / D).toBeLessThan(1.04)
  })
})
describe('evolution', () => {
  it('moves as the Price equation predicts, plus chance', () => { let p = 0, m = 0; const q = new Population(3000, 'one', 3, 0.02, [-0.6, 0.6], 0.1, rng(3)); for (let i = 0; i < 40; i++) { q.step(); p += q.price; m += q.moved } expect(m / p).toBeGreaterThan(0.9); expect(m / p).toBeLessThan(1.1); expect(q.mean().h).toBeGreaterThan(0.5) })
  it('loses every family line but one by chance alone', () => { const q = new Population(30, 'flat', 0, 0.01, [0, 0], 0.1, rng(8)); for (let i = 0; i < 600; i++) q.step(); expect(q.lines()).toBe(1) })
})
describe('loudness of the overtones', () => {
  it('of a plucked string add up to the shape it was pulled into', () => { const s = 0.2, M = stringModes(110, s, 400), y = (x: number) => M.reduce((t, q) => t + q.amp * Math.sin(q.n * Math.PI * x), 0); expect(y(s)).toBeCloseTo(1, 2); expect(y(0.1)).toBeCloseTo(0.5, 2); expect(y(0.6)).toBeCloseTo(0.5, 2) })
  it('of a struck drum follow from the area each pattern covers', () => {
    // A blow at s gives each pattern a speed J(zs) over its mean square on the skin. Its swing is that over its frequency.
    const s = 0.4, area = (m: number, z: number) => { let t = 0; for (let i = 0; i < 2000; i++) { const x = (i + 0.5) / 2000; t += (besselJ(m, z * x) ** 2 * x) / 2000 } return t * (m ? Math.PI : 2 * Math.PI) }
    const k = drumModes(100, s, 3, 3).map(q => (q.amp * area(q.m, q.z) * q.z) / besselJ(q.m, q.z * s)); for (const v of k) expect(v / k[0]).toBeCloseTo(1, 3) })
})
describe('nuclei', () => {
  it('that throw out alpha particles live as long as their energy says', () => {
    // The rule of Viola and Seaborg for even numbers of both particles, with the constants of Sobiczewski, Patyk and Cwiok (1989). It holds within a factor of four over 24 powers of ten.
    // Polonium-210 is left out: its 126 neutrons fill a shell, and it lives about forty times longer than the rule says.
    let n = 0; for (const c of Object.values(CHAINS)) for (const l of c.links) if (l[3] === 'α' && l[0] % 2 === 0 && l[1] % 2 === 0 && l[1] !== 126) { n++; const want = (1.66175 * l[0] - 8.5166) / Math.sqrt(nu.q(l)) - 0.20228 * l[0] - 33.9069; expect(Math.abs(Math.log10(l[2]) - want), `${l[0]}, ${l[1]}`).toBeLessThan(0.6) } expect(n).toBeGreaterThan(11) })
  const nu = new Nuclides(JSON.parse(readFileSync('public/data/nuclides.json', 'utf8')))
  it('hold their measured energies', () => { expect(nu.per(26, 30)).toBeCloseTo(8.79, 2); expect(nu.total(2, 2)).toBeCloseTo(28.296, 2); expect(drop(26, 30)).toBeCloseTo(8.79, 0) })
  it('release the measured energy along the uranium chain', () => { const L = CHAINS.u238.links; expect(nu.q(L[0])).toBeCloseTo(4.27, 2); expect(L.reduce((s, l) => s + nu.q(l), 0)).toBeCloseTo(51.7, 0) })
  it.each(Object.entries(CHAINS))('%s steps from each nucleus to the next', (_k, c) => { c.links.forEach((l, i) => { const n = c.links[i + 1]; if (!n) return expect(l[2]).toBe(Infinity); expect([n[0], n[1]]).toEqual(l[3] === 'α' ? [l[0] - 2, l[1] - 2] : [l[0] + 1, l[1] - 1]); expect(nu.q(l)).toBeGreaterThan(0) }) })
})
describe('Earth, Moon and shadow', () => {
  it('leans by 23.4 degrees at the solstice and gives the published day lengths', () => { const s = sky(new Date('2027-06-21T14:11:00Z')); expect(declination(s.sun)).toBeCloseTo(23.43, 1); expect(dayLength(0, 0)).toBeCloseTo(12.1, 1); expect(dayLength(51.5, 23.44)).toBeCloseTo(16.6, 1); expect(dayLength(70, 23.4)).toBe(24); expect(dayLength(70, -23.4)).toBe(0) })
  it('puts the 2027 eclipse over Egypt, where NASA says it is', () => { const s = sky(new Date('2027-08-02T10:07:50Z')), q = shadowPoint(s)!, lat = (Math.asin(q[1]) * 180) / Math.PI, lon = (((Math.atan2(-q[2], q[0]) - s.spin) * 180) / Math.PI + 540) % 360 - 180; expect(lat).toBeCloseTo(25.5, 0); expect(lon).toBeCloseTo(33.2, 0); expect(eclipsed(q, s)).toBe(1); expect(nextSolar(new Date('2027-07-01')).peak.date.toISOString().slice(0, 13)).toBe('2027-08-02T10') })
  it('knows a total lunar eclipse', () => { const l = nextLunar(new Date('2028-12-01')); expect(l.kind).toBe('total'); expect(l.peak.date.toISOString().slice(0, 13)).toBe('2028-12-31T16') })
  it('raises about half a metre of still water', () => { const s = sky(new Date('2027-03-22T12:00:00Z')); let hi = -9, lo = 9; for (let i = 0; i < 360; i++) { const h = tide(place(0, i, s.spin), s), t = h.moon + h.sun; hi = Math.max(hi, t); lo = Math.min(lo, t) } expect(hi - lo).toBeGreaterThan(0.5); expect(hi - lo).toBeLessThan(1) })
  it('hides discs correctly', () => { expect(hidden(1, 1, 0)).toBe(1); expect(hidden(1, 1, 2)).toBe(0); expect(hidden(1, 1, 1)).toBeCloseTo(0.391, 3); expect(hidden(1, 0.5, 0)).toBeCloseTo(0.25) })
})
