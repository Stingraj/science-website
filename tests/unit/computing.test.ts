import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { apply, describe as stat, fromRows, parseCSV, replay, toCSV, type Step } from '@/science/table'
import { solveTriangle, triangle } from '@/science/triangle'
import { complexFn, toSymPy } from '@/science/expr'
import { fromIpynb, newId, toIpynb, type Cell } from '@/core/ipynb'
import { linreg, welch } from '@/science/stats'
import { eig3 } from '@/science/linalg'

const penguins = parseCSV(readFileSync('public/data/palmer_penguins.csv', 'utf8')), col = (t: typeof penguins, n: string) => t.cols.find(c => c.name === n)!.v
describe('data table', () => {
  it('reads types, missing cells, quotes and duplicate headers', () => {
    const t = parseCSV('\uFEFFa,b,a\n1,"x, y",\n−2.5,NA,3e2\n'); expect(t.cols.map(c => c.name)).toEqual(['a', 'b', 'a_2']); expect(t.cols[0].v).toEqual([1, -2.5]); expect(t.cols[1].v).toEqual(['x, y', null]); expect(t.cols[2].v).toEqual([null, 300])
    expect(() => parseCSV('only,a,header')).toThrow(/header row/); expect(() => parseCSV('a,b\n"1,2\n3,4')).toThrow(/quotation/)
  })
  it('replays steps without touching the original', () => {
    const before = JSON.stringify(penguins), steps: Step[] = [{ op: 'dropMissing' }, { op: 'filter', col: 'species', cmp: '=', value: 'Gentoo' }, { op: 'derive', name: 'kg', expr: 'body_mass_g/1000' }, { op: 'sort', col: 'kg', desc: true }], r = replay(penguins, steps)
    expect(penguins.n).toBe(344); expect(r.log.map(l => l.rows)).toEqual([333, 119, 119, 119]); expect(col(r.table, 'kg')[0]).toBe(6.3); expect(JSON.stringify(penguins)).toBe(before)
  })
  it('reports a broken step and carries on', () => { const r = replay(penguins, [{ op: 'drop', col: 'nope' }, { op: 'dedupe' }]); expect(r.log[0].error).toMatch(/no column/); expect(r.table.n).toBe(344) })
  it('matches published penguin statistics', () => {
    const g = apply(apply(penguins, { op: 'filter', col: 'species', cmp: '=', value: 'Gentoo' }), { op: 'dropMissing', col: 'body_mass_g' }), d = stat(g.cols.find(c => c.name === 'body_mass_g')!) as any; expect(g.n).toBe(123); expect(d.mean).toBeCloseTo(5076.02, 1); expect(d.sd).toBeCloseTo(504.12, 1)
    const all = apply(penguins, { op: 'dropMissing', col: 'body_mass_g' }), L = linreg(col(all, 'flipper_length_mm') as number[], col(all, 'body_mass_g') as number[]); expect(L.slope).toBeCloseTo(49.69, 1); expect(L.r2).toBeCloseTo(0.759, 3)
  })
  it('writes CSV that reads back the same and cannot start a spreadsheet formula', () => { const t = fromRows([['n', 's'], [1.5, 'a,"b"'], [null, '=HYPERLINK("x")'], [-3, 'ok']]), out = toCSV(t); expect(out).toContain("'=HYPERLINK"); const b = parseCSV(out); expect(b.cols[0].v).toEqual([1.5, null, -3]); expect(b.cols[1].v[0]).toBe('a,"b"') })
  it('finds Kepler’s third law in the exoplanet catalogue', () => { const t = parseCSV(readFileSync('public/data/exoplanets.csv', 'utf8')), r = replay(t, [{ op: 'filter', col: 'star_mass_msun', cmp: '>', value: '0' }, { op: 'dropMissing', col: 'semi_major_axis_au' }, { op: 'dropMissing', col: 'period_days' }, { op: 'derive', name: 'p', expr: 'log10(period_days/365.25*sqrt(star_mass_msun))' }, { op: 'derive', name: 'a', expr: 'log10(semi_major_axis_au)' }]).table; expect(Math.abs(linreg(col(r, 'a') as number[], col(r, 'p') as number[]).slope - 1.5)).toBeLessThan(0.01) })
})
describe('geometry', () => {
  it('knows the 3-4-5 triangle', () => { const t = triangle([0, 0], [4, 0], [0, 3]); expect([t.area, t.R, t.r, t.perimeter]).toEqual([6, 2.5, 1, 12]); expect(t.alpha).toBeCloseTo(Math.PI / 2, 12); expect(t.H[0]).toBeCloseTo(0, 12) })
  it('keeps Euler’s line, Euler’s formula and the nine-point circle', () => { const t = triangle([-3.2, -1.9], [3.4, -1.6], [0.6, 2.5]), d = (a: number[], b: number[]) => Math.hypot(a[0] - b[0], a[1] - b[1]); expect(d(t.O, t.H)).toBeCloseTo(3 * d(t.O, t.G), 10); expect(d(t.O, t.I) ** 2).toBeCloseTo(t.R * (t.R - 2 * t.r), 10); for (const p of [...t.mids, ...t.feet]) expect(d(p, t.N)).toBeCloseTo(t.R / 2, 10) })
  it('solves every kind of triangle', () => {
    expect(solveTriangle({ a: 3, b: 4, c: 5 })[0].C).toBeCloseTo(90, 10); expect(solveTriangle({ a: 1, b: 2, c: 5 })).toEqual([]); const two = solveTriangle({ a: 7, b: 9, A: 40 }); expect(two.length).toBe(2); expect(two[0].B + two[1].B).toBeCloseTo(180, 9)
    expect(solveTriangle({ a: 2, b: 9, A: 40 })).toEqual([]); expect(solveTriangle({ A: 60, B: 60, c: 2 })[0].a).toBeCloseTo(2, 10); expect(solveTriangle({ b: 5, c: 7, A: 90 })[0].a).toBeCloseTo(Math.sqrt(74), 10); expect(() => solveTriangle({ A: 60, B: 60, C: 60 })).toThrow(/at least one side/)
  })
})
describe('formulas leaving the page', () => {
  it('only lets known names through to Python', () => {
    expect(toSymPy('x sin(x)').code).toBe("(S['x']*sp.sin(S['x']))"); expect(toSymPy('exp(-x^2)', {}).symbols).toEqual(['x']); expect(toSymPy('0.1x').code).toBe("(sp.Rational('0.1')*S['x'])")
    for (const bad of ['__import__("os")', 'x.__class__', 'eval("1")', 'open("a")', "x['a']", 'f(x)=1', '"text"', 'x; y', 'lambda', 'x'.repeat(40)]) { let r = ''; try { r = toSymPy(bad).code } catch { continue } expect(r).toMatch(/^S\['[A-Za-z0-9]{1,12}'\]$/) }
  })
  it('evaluates complex functions', () => { const f = complexFn('exp(z) + 1'), v = f({ re: 0, im: Math.PI }); expect(Math.hypot(v.re, v.im)).toBeLessThan(1e-12); const g = complexFn('ln(z)')({ re: 0, im: 1 }); expect(g.im).toBeCloseTo(Math.PI / 2, 12); expect(() => complexFn('q + 1')).toThrow() })
})
describe('notebook files', () => {
  it('survives a round trip through .ipynb', () => { const cells: Cell[] = [{ id: newId(), type: 'markdown', src: '# Title\n\n$x^2$' }, { id: newId(), type: 'code', src: 'print("hé")\n1+1' }], j = toIpynb(cells, 'Test'), b = JSON.parse(j); expect(b.nbformat).toBe(4); expect(b.cells.map((c: any) => c.cell_type)).toEqual(['markdown', 'code']); const back = fromIpynb(j); expect((Array.isArray(back) ? back : (back as any).cells).map((c: Cell) => c.src)).toEqual(cells.map(c => c.src)); expect(() => fromIpynb('{"a":1}')).toThrow() })
})
describe('Darwin’s maize and a 3×3 matrix', () => {
  it('agrees with SciPy', () => { const a = [23.5, 12, 21, 22, 19.125, 21.5, 22.125, 20.375, 18.25, 21.625, 23.25, 21, 22.125, 23, 12], b = [17.375, 20.375, 20, 20, 18.375, 18.625, 18.625, 15.25, 16.5, 18, 16.25, 18, 12.75, 15.5, 18], w = welch(a, b); expect(w.statistic).toBeCloseTo(2.4371, 3); expect(w.p).toBeCloseTo(0.02328, 4) })
  it('finds eigenvectors that only stretch', () => { const m = [[1.4, 0.4, 0], [0.4, 1.1, 0.3], [0, 0.3, 0.7]], e = eig3(m); e.vectors.forEach((v, i) => m.forEach((r, k) => expect(r[0] * v[0] + r[1] * v[1] + r[2] * v[2]).toBeCloseTo(e.roots[i] * v[k], 9))) })
})
