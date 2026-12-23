import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
type T = { fields: string[]; rows: (string | number | null)[][] }
const load = (n: string) => { const j = JSON.parse(readFileSync(`public/data/atlas/${n}.json`, 'utf8')) as T; return j.rows.map(r => { expect(r.length).toBe(j.fields.length); return Object.fromEntries(j.fields.map((k, i) => [k, r[i]])) as Record<string, any> }) }
const ast = load('asteroid'), com = load('comet'), moon = load('moon'), hl = load('nuclides')

describe('the data of the atlas', () => {
  it('has the asteroids it promises', () => {
    expect(ast.length).toBeGreaterThan(5000); expect(new Set(ast.map(a => a.no)).size).toBe(ast.length)
    for (const a of ast) { expect(a.d, a.name).toBeGreaterThan(0); expect(['MBA', 'OMB', 'IMB'].includes(a.cls) && a.d < 10, a.name).toBe(false); expect(a.e).toBeLessThan(1); if (a.albedo !== null) { expect(a.albedo).toBeGreaterThan(0); expect(a.albedo, a.name).toBeLessThan(1.3) } }
    const c = ast.find(a => a.name === 'Ceres')!; expect([c.no, c.d, c.type]).toEqual([1, 939.4, 'C']); expect(c.a).toBeCloseTo(2.7656, 3)
    for (const [n, d, a] of [['Pluto', 2376.6, 39.5], ['Eris', 2326, 68], ['Makemake', 1430, 45.5], ['Haumea', 1560, 43]] as const) { const q = ast.find(a => a.name === n)!; expect(q, n).toBeTruthy(); expect(Math.abs(q.d / d - 1), n).toBeLessThan(0.12); expect(Math.abs(q.a / a - 1), n).toBeLessThan(0.02); expect(q.rho, n).toBeGreaterThan(1) } expect(ast.find(a => a.name === 'Apophis')!.near).toBe(2)
  })
  it('obeys Kepler’s third law around the Sun', () => { for (const a of [...ast, ...com]) expect(Math.abs(a.a ** 1.5 * 365.2569 / a.P - 1), a.name).toBeLessThan(0.005) })
  it('has every numbered comet once', () => { expect(com.length).toBeGreaterThan(480); expect(new Set(com.map(c => c.no)).size).toBe(com.length); const h = com[0]; expect(h.name).toBe('Halley'); expect(h.e).toBeCloseTo(0.968, 3); expect(h.i).toBeGreaterThan(160); for (const c of com) expect(Math.abs(c.a * (1 - c.e) / c.q - 1), c.name).toBeLessThan(0.001) })
  it('has the moons of seven worlds', () => {
    const n: Record<string, number> = {}; moon.forEach(m => (n[m.planet] = (n[m.planet] ?? 0) + 1)); expect(n).toEqual({ Earth: 1, Mars: 2, Jupiter: 115, Saturn: 292, Uranus: 29, Neptune: 16, Pluto: 5 })
    expect(new Set(moon.map(m => m.name)).size).toBe(moon.length); expect(moon.filter(m => !m.who).map(m => m.name), 'only our own Moon has no discoverer').toEqual(['Moon']); for (const m of moon) expect(m.name, 'a proper name or designation').toMatch(/^(S\/\d{4} [A-Z] \d+|\p{Lu}[\p{L}’'-]+)$/u)
    expect(moon.filter(m => m.R).length).toBe(46)
  })
  it('lets every moon obey the pull of its planet', () => {
    const GM: Record<string, number> = { Earth: 403503, Mars: 42828, Jupiter: 126686532, Saturn: 37931206, Uranus: 5793951, Neptune: 6835100, Pluto: 975.5 }, off = moon.filter(m => Math.abs((2 * Math.PI * Math.sqrt(m.a ** 3 / GM[m.planet])) / 86400 / m.P - 1) > 0.03).map(m => m.name)
    /* The table gives Styx a mean orbit that does not fit its period by 6%. The atlas shows both and says so. */ expect(off).toEqual(['Styx'])
  })
  it('has the half-lives people know', () => { const h = (z: number, n: number) => hl.find(q => q.Z === z && q.N === n)?.s, y = 31556926; expect(h(6, 8) / y).toBeCloseTo(5700, -2); expect(h(92, 146) / y / 1e9).toBeCloseTo(4.463, 2); expect(h(86, 136) / 86400).toBeCloseTo(3.82, 1); for (const [z, n] of [[6, 6], [82, 126], [82, 122], [74, 112]]) expect(hl.find(q => q.Z === z && q.N === n)!.how).toBe('s') })
  it('has a full table of nuclei', () => { expect(hl.length).toBe(3338); expect(new Set(hl.map(q => `${q.Z}-${q.N}`)).size).toBe(hl.length); expect(hl.filter(q => q.how === 's').length).toBe(252); const sum: Record<number, number> = { 1: 99.9855 /* ordinary hydrogen, a lone proton, has no page of its own */ }; for (const q of hl) if (q.ab) sum[q.Z] = (sum[q.Z] ?? 0) + q.ab; for (const [z, v] of Object.entries(sum)) expect(Math.abs(v - 100), z).toBeLessThan(0.06) })
  it('agrees with the half-lives already used in the nucleus laboratory', async () => { const { CHAINS } = await import('@/science/nuclei'); const bad: string[] = []; for (const c of Object.values(CHAINS)) for (const [z, n, t] of c.links) { const h = hl.find(q => q.Z === z && q.N === n)?.s; if (Number.isFinite(t) ? !h || Math.abs(h / t - 1) > 0.05 : h !== undefined && h !== null) bad.push(`${z}-${z + n}: ${t} against ${h}`) } /* The chain passes through an excited state of protactinium-234 that lives 70 seconds. The ground state lives 6.7 hours. */ expect(bad).toEqual(['91-234: 69.54 against 24120']) })
})
