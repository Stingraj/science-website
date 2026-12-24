import { describe, expect, it } from 'vitest'
import { sanitize, type Experiment } from '@/core/experiment'
import { shadowPoint, sky } from '@/science/daylight'
import { bow, water } from '@/science/drop'
import { Axon } from '@/science/nerve'
import { duration } from '@/science/nuclei'
import { arrivals, arrive, shoot } from '@/science/quake'
import { besselZero } from '@/science/vibrate'

/* Faults a review of the laboratories found. */
describe('Found by review', () => {
  it('keeps the noughts of whole numbers in a length of time', () => { const D = 86400, Y = 365.25 * D; expect(duration(120 * D)).toBe('120 days'); expect(duration(100)).toBe('100 s'); expect(duration(150e6 * Y)).toBe('150 million years'); expect(duration(2.5 * D)).toBe('2.5 days'); expect(duration(5700 * Y)).toContain('700 years') })
  it('bends light less in hot water, as measured', () => { expect(water(589.26, 20)).toBeCloseTo(1.333, 3); expect(Math.abs(water(589.26, 80) - 1.323)).toBeLessThan(0.0006); expect(bow(water(570, 80), 1).angle).toBeGreaterThan(bow(water(570, 20), 1).angle + 1) })
  it('finds an earthquake wave wherever one arrives', () => {
    for (const depth of [0, 300, 700]) for (const w of ['P', 'S'] as const) {
      const fan = arrivals(w, depth), ray = (a: number) => shoot(a, w, depth), seen = new Map<number, number>(); let fold = 999 /* where the rays through the outer core turn back; within a tenth of a degree of it a second may be missed */
      for (let a = 0.02; a < 89.9; a += 0.02) { const q = ray(a); if (q.end !== 'surface') continue; if (q.deepest < 3479 && q.deepest > 1222) fold = Math.min(fold, q.delta); const k = Math.round(q.delta); if (k >= 12 && k <= 180 && Math.abs(q.delta - k) < 0.03) seen.set(k, Math.min(seen.get(k) ?? Infinity, q.time + (q.p * (k - q.delta) * Math.PI) / 180)) }
      expect(seen.size).toBeGreaterThan(50); for (const [k, t] of seen) if (Math.abs(k - fold) > 0.1) expect(arrive(fan, k), `${w} ${depth} km ${k}°`).toBeLessThan(t + 0.3)
    }
    const P = arrivals('P', 0), S = arrivals('S', 0); expect(Math.abs(arrive(P, 95) - 803)).toBeLessThan(5); expect(Math.abs(arrive(S, 95) - 1479)).toBeLessThan(8); expect(arrive(P, 108)).toBe(Infinity); expect(arrive(S, 110)).toBe(Infinity); for (const [st, s] of [[30, 371], [60, 608], [150, 1185], [180, 1211]]) expect(Math.abs(arrive(P, st) - s), `${st}°`).toBeLessThan(5) /* standard travel-time tables */; expect(arrive(arrivals('P', 600), 2)).toBeLessThan(100)
  })
  it('does not mix up two impulses on a slow fibre', () => {
    const run = (d: number, every: number, till: number) => { const ax = new Axon({ d, T: 18.5, wrapped: false }), out: [number, string][] = []; let next = 0.4, off = 0; while (ax.t < till) { if (ax.t >= next) { off = ax.t + 0.3; next = ax.t + every; ax.push(420); ax.pulse() } if (off && ax.t >= off) { ax.push(0); off = 0 } ax.step(0.01); out.push([ax.speed(), ax.state(5)]) } return out }
    const slow = run(10, 12, 60).filter(q => Number.isFinite(q[0])); expect(slow.length).toBeGreaterThan(0); for (const [v] of slow) expect(v).toBeLessThan(4)
    const one = run(100, 99, 16).map(q => q[1]).filter((s, i, a) => s !== a[i - 1]); expect(one).toEqual(['waiting', 'carried'])
    const ax = new Axon({ d: 476, T: 18.5, wrapped: false, na: 0.05 }); ax.push(420); ax.pulse(); for (let i = 0; i < 900; i++) { if (i === 30) ax.push(0); ax.step(0.01) } expect(ax.state(5)).toBe('lost'); expect(ax.speed()).toBeNaN()
  })
  it('puts no deepest shadow on the Earth when the Moon is behind it', () => { expect(shadowPoint(sky(new Date('2028-12-31T16:52:00Z')))).toBeNull(); expect(shadowPoint(sky(new Date('2027-08-02T10:07:00Z')))).not.toBeNull() })
  it('rounds whole-number settings that come from a link', () => { const x = { params: [{ key: 'n', label: 'n', type: 'range', value: 1, min: 1, max: 6, step: 1 }, { key: 'f', label: 'f', type: 'range', value: 1, min: 0, max: 6, step: 0.1 }] } as unknown as Experiment; expect(sanitize(x, { n: 2.6, f: 2.64 })).toEqual({ n: 3, f: 2.64 }) })
  it('takes half a mode number for the nearest whole one', () => { expect(besselZero(0, 1.4)).toBeCloseTo(2.4048, 3); expect(besselZero(1, 0)).toBeCloseTo(3.8317, 3) })
})
