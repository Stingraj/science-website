import { describe, expect, it } from 'vitest'
import * as st from '@/science/stats'
import { MLP, datasets, evaluate, kmeans } from '@/science/ml'
import { eig3, eigSym } from '@/science/linalg'
import { compile, differentiate, integrate, roots, toComplexGLSL } from '@/science/expr'
import { GalaxyEncounter, PLANETS, blackbody, borisStep, bvToT, deflection, mainSequence } from '@/science/astro'
import { rng } from '@/science/rng'
describe('Statistics', () => {
  it('evaluates distribution functions', () => { expect(st.normalCdf(1.96)).toBeCloseTo(0.9750021, 6); expect(st.tCdf(2.228, 10)).toBeCloseTo(0.975, 3); expect(st.chi2Cdf(3.841, 1)).toBeCloseTo(0.95, 3); expect(st.fCdf(4.96, 1, 10)).toBeCloseTo(0.95, 2); expect(st.tQuantile(0.975, 5)).toBeCloseTo(2.5706, 3) })
  it('has densities that integrate to one and sample to the right moments', () => { const R = rng(4); for (const [k, d] of Object.entries(st.dists)) { const p = d.params.map(q => q.value), [a, b] = d.range(p); let s = 0; if (d.discrete) for (let x = Math.ceil(a); x <= b; x++) s += d.pdf(x, p); else for (let x = a; x < b; x += (b - a) / 20000) s += (d.pdf(x + (b - a) / 40000, p) * (b - a)) / 20000; expect(s, k).toBeGreaterThan(0.985); expect(s, k).toBeLessThan(1.001); const S = Array.from({ length: 20000 }, () => d.sample(R, p)); expect(Math.abs(st.mean(S) - d.mean(p)), k).toBeLessThan(0.05 * Math.sqrt(d.variance(p)) + 1e-9) } })
  it('reproduces R for Welch, ANOVA and regression', () => {
    const a = [5.1, 4.9, 6.2, 5.7, 5.5], b = [6.8, 7.1, 6.4, 7.7, 6.9], t = st.welch(a, b); expect(t.statistic).toBeCloseTo(-4.8, 0); expect(t.p).toBeLessThan(0.01)
    const g = st.anova([[6, 8, 4, 5, 3, 4], [8, 12, 9, 11, 6, 8], [13, 9, 11, 8, 7, 12]]); expect(g.statistic).toBeCloseTo(9.3, 1); expect(g.p).toBeCloseTo(0.0024, 3)
    const r = st.linreg([1, 2, 3, 4, 5], [2, 4, 5, 4, 5]); expect(r.slope).toBeCloseTo(0.6, 9); expect(r.r2).toBeCloseTo(0.6, 9); expect(r.p).toBeCloseTo(0.124, 3); expect(st.correlation([1, 2, 3, 4, 5], [2, 4, 5, 4, 5]).r).toBeCloseTo(Math.sqrt(0.6), 9)
  })
})
describe('Machine learning', () => {
  it('has gradients that match finite differences', () => { const n = new MLP([2, 4, 3, 1], 'tanh', 3), X = [[0.3, -0.7], [1.1, 0.4]], y = [1, 0], { gW } = n.gradient(X, y, [0, 1]), L = () => evaluate(n, X, y).loss; for (const [l, i] of [[0, 1], [1, 5], [2, 0]]) { const h = 1e-5, o = n.W[l][i]; n.W[l][i] = o + h; const a = L(); n.W[l][i] = o - h; const b = L(); n.W[l][i] = o; expect(gW[l][i]).toBeCloseTo((a - b) / (2 * h), 6) } })
  it('separates the two moons', () => { const R = rng(1), d = datasets.moons.make(300, 0.12, R), n = new MLP([2, 8, 8, 1], 'tanh', 1); for (let e = 0; e < 800; e++) n.trainBatch(d.X, d.y, Array.from({ length: 32 }, () => R.int(300)), 0.02); const e = evaluate(n, d.X, d.y); expect(e.accuracy).toBeGreaterThan(0.95); expect(e.auc).toBeGreaterThan(0.98) })
  it('finds separated clusters', () => { const R = rng(2), X = [[0, 0], [5, 5], [0, 6]].flatMap(c => Array.from({ length: 40 }, () => c.map(v => v + R.normal() * 0.3))); expect(kmeans(X, 3, R).inertia).toBeLessThan(40) })
})
describe('Linear algebra', () => { it('diagonalises', () => { const e = eigSym([[2, 1, 0], [1, 2, 0], [0, 0, 5]]); [5, 3, 1].forEach((v, i) => expect(e.values[i]).toBeCloseTo(v, 10)); const r = eig3([[0, -1, 0], [1, 0, 0], [0, 0, 1]]); expect(r.roots[0]).toBeCloseTo(1, 9); expect(r.complex!.im).toBeCloseTo(1, 9); expect(eig3([[2, 0, 0], [0, 3, 0], [0, 0, 4]]).roots.sort()[0]).toBeCloseTo(2, 8) }) })
describe('Expressions', () => {
  it('compiles with parameters and common notation', () => { expect(compile('a sin(b x)').fn({ a: 2, b: 1, x: Math.PI / 2 })).toBeCloseTo(2, 12); expect(compile('2x^2 − 3').fn({ x: 3 })).toBe(15); expect(compile('a x').symbols.sort()).toEqual(['a', 'x']); expect(compile('ln(e)').fn({})).toBe(1); expect(compile('x^(1/3)').fn({ x: -8 })).toBeCloseTo(-2, 9) })
  it('never evaluates JavaScript', () => { for (const s of ['alert(1)', 'x=5', 'a.b', '[1,2]', 'constructor("x")', '"s"']) expect(() => compile(s).fn({ x: 1 }), s).toThrow() })
  it('does calculus', () => { expect(differentiate('x^2 * sin(x)', 'x').text).toContain('cos'); expect(integrate(Math.sin, 0, Math.PI)).toBeCloseTo(2, 9); expect(roots(x => x * x - 2, -3, 3).map(v => +v.toFixed(6))).toEqual([-1.414214, 1.414214]); expect(roots(x => 1 / x, -1, 1.01)).toEqual([]); expect(toComplexGLSL('(z^2-1)/(z^2+c)')).toContain('cdiv') })
})
describe('Astrophysics', () => {
  it('bends light as general relativity predicts', () => { const b = 400; expect(deflection(b)).toBeCloseTo(2 / b + (15 * Math.PI) / (16 * b * b), 5); expect(deflection(2.59)).toBe(Infinity); expect(deflection(2.61)).toBeGreaterThan(2) })
  it('gives stars the lifetimes of detailed models, also the heavy ones', () => { expect(mainSequence(1).life).toBeGreaterThan(9.5); expect(mainSequence(1).life).toBeLessThan(11); for (const [m, myr] of [[15, 11.1], [20, 8.1], [25, 6.7]]) expect(Math.abs((mainSequence(m).life * 1000) / myr - 1), `${m} Suns`).toBeLessThan(0.15) }) // Woosley, Heger and Weaver 2002, table 1
  it('knows the Sun', () => { const s = mainSequence(1); expect(s.T).toBeCloseTo(5772, 0); expect(s.cls).toBe('G'); expect(bvToT(0.65)).toBeCloseTo(5770, -2); const c = blackbody(3000); expect(c[0]).toBeGreaterThan(c[2]) })
  it('has consistent planetary data', () => { for (const p of PLANETS) { expect((p.a ** 1.5 * 365.256) / p.year, p.name).toBeCloseTo(1, 1); expect((6.6743e-11 * p.mass * 1e24) / (p.radius * 1e3) ** 2 / p.g, p.name).toBeGreaterThan(0.94) } })
  it('keeps the galaxy cores on their orbit and speed constant in a magnetic field', () => { const g = new GalaxyEncounter({ perDisc: 50, massRatio: 1, peri: 1, ecc: 1, inc1: 0, inc2: 1, start: 2, seed: 1 }); let m = 9; for (let i = 0; i < 2000; i++) { g.step(0.01); m = Math.min(m, g.separation()) } expect(m).toBeGreaterThan(0.8); expect(m).toBeLessThan(1.4); const x = Float64Array.from([4, 0, 0]), v = Float64Array.from([0, 0.001, 0.001]), s = Math.hypot(...v); for (let i = 0; i < 20000; i++) borisStep(x, v, 1, 2); expect(Math.hypot(...v)).toBeCloseTo(s, 12); expect(Math.hypot(...x)).toBeLessThan(6) })
})
