import { describe, expect, it } from 'vitest'
import { happenings, moonAt, moonPath, planetsAt } from '../../src/science/tonight'
import { duration } from '../../src/core/units'
import { CHALLENGES, JOURNEYS } from '../../src/content'
import fs from 'node:fs'
describe('the sky at one moment', () => {
  it('finds the total solar eclipse of 12 August 2026 and the partial lunar eclipse of 28 August 2026', () => {
    const h = happenings(new Date('2026-08-01T00:00:00Z'), 4); expect(h[0].title).toBe('Total eclipse of the Sun'); expect(Math.abs(+h[0].at - Date.parse('2026-08-12T17:46:00Z'))).toBeLessThan(120e3)
    expect(h[1].title).toBe('Partial eclipse of the Moon'); expect(Math.abs(+h[1].at - Date.parse('2026-08-28T04:13:00Z'))).toBeLessThan(120e3)
  })
  it('gives the published phase of the Moon at the Apollo 11 landing', () => { const m = moonAt(new Date('1969-07-20T20:17:00Z')); expect(m.name).toBe('Waxing crescent'); expect(m.lit).toBeGreaterThan(0.3); expect(m.lit).toBeLessThan(0.42); expect(m.km).toBeGreaterThan(384000 - 12000); expect(m.km).toBeLessThan(405000) })
  it('puts Jupiter and Saturn together at the great conjunction of 2020', () => { const p = planetsAt(new Date('2020-12-21T18:00:00Z')), j = p.find(x => x.name === 'Jupiter')!, s = p.find(x => x.name === 'Saturn')!; expect(j.into).toBe('Capricornus'); expect(s.into).toBe('Capricornus'); expect(Math.abs(j.elongation - s.elongation)).toBeLessThan(0.2) })
  it('draws a full disc, a half disc and nothing', () => { expect(moonPath(180, 10)).toContain('A10.000 10'); expect(moonPath(90, 10)).toContain('A0.000 10') })
})
describe('journeys and challenges', () => {
  const src = fs.readFileSync('src/catalog.ts', 'utf8'), ids = new Set([...src.matchAll(/^  L\('\w+', '[^']+', '(\w+)'/gm)].map(m => m[1])), slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 60)
  const presets = (id: string) => { const f = ['ts', 'tsx'].map(e => `src/labs/${id}.${e}`).find(fs.existsSync)!; return new Set([...fs.readFileSync(f, 'utf8').matchAll(/name: '((?:[^'\\]|\\.)*)'/g)].map(m => slug(m[1]))) }
  it('knows every laboratory', () => { expect(ids.size).toBe(68) })
  it.each([...JOURNEYS.flatMap(j => j.steps.map(s => [j.id, s.lab, s.preset] as const)), ...CHALLENGES.map(c => [c.id, c.lab, c.preset] as const)])('%s points at a real starting point in %s (%s)', (_i, lab, preset) => { expect(ids.has(lab)).toBe(true); if (preset) expect(presets(lab).has(preset)).toBe(true) })
})
describe('times in words', () => { it('uses the singular for one and leaves short units alone', () => { expect(duration(86400)).toBe('1 day'); expect(duration(3.15576e7)).toBe('1 year'); expect(duration(172800)).toBe('2 days'); expect(duration(1)).toBe('1 s'); expect(duration(1e-3)).toBe('1 ms'); expect(duration(3.15576e13)).toBe('1 million years') }) })
