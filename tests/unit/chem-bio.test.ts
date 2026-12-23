import { describe, expect, it } from 'vitest'
import { readFileSync } from 'node:fs'
import { balance, molarMass, parseFormula } from '@/science/chem'
import { meanRadius, radial, realY, sampleOrbital, transitionNm } from '@/science/hydrogen'
import { angle, parseMol, parsePDB, parseStructure, parseXYZ, toMol, toXYZ, torsion } from '@/science/pdb'
import { bDNA, gc, kimura, meltingTemp, orfs, punnett, reverseComplement, translate, wrightFisher } from '@/science/bio'
const w: Record<string, number> = Object.fromEntries(JSON.parse(readFileSync('public/data/elements.json', 'utf8')).map((e: { s: string; w: number }) => [e.s, e.w]))
const show = (s: string) => { const b = balance(s); return [b.left, b.right].map(x => x.map(t => (t.coef > 1 ? t.coef : '') + t.formula).join(' + ')).join(' -> ') }
describe('Chemistry', () => {
  it('parses nested, hydrated and charged formulas', () => { expect(parseFormula('Ca3(PO4)2').atoms).toEqual({ Ca: 3, P: 2, O: 8 }); expect(parseFormula('CuSO4·5H2O').atoms).toEqual({ Cu: 1, S: 1, O: 9, H: 10 }); expect(parseFormula('SO4^2-').charge).toBe(-2); expect(() => parseFormula('Xx(')).toThrow() })
  it('computes molar masses', () => { expect(molarMass('C6H12O6', w)).toBeCloseTo(180.156, 2); expect(molarMass('CuSO4·5H2O', w)).toBeCloseTo(249.68, 1) })
  it.each([['Fe + O2 -> Fe2O3', '4Fe + 3O2 -> 2Fe2O3'], ['C8H18 + O2 -> CO2 + H2O', '2C8H18 + 25O2 -> 16CO2 + 18H2O'], ['KMnO4 + HCl -> KCl + MnCl2 + H2O + Cl2', '2KMnO4 + 16HCl -> 2KCl + 2MnCl2 + 8H2O + 5Cl2'], ['MnO4^- + Fe^2+ + H^+ -> Mn^2+ + Fe^3+ + H2O', 'MnO4^- + 5Fe^2+ + 8H^+ -> Mn^2+ + 5Fe^3+ + 4H2O']])('balances %s', (a, b) => expect(show(a)).toBe(b))
  it('rejects impossible equations', () => { expect(() => balance('H2 -> O2')).toThrow(/only one side/); expect(() => balance('H2 + O2')).toThrow() })
})
describe('Hydrogen', () => {
  it('normalises radial functions and gives ⟨r⟩', () => { for (const [n, l] of [[1, 0], [2, 1], [3, 0], [4, 2], [6, 5]]) { let s = 0, m = 0; const h = 0.01; for (let r = h / 2; r < 160; r += h) { const p = r * r * radial(n, l, 1, r) ** 2 * h; s += p; m += p * r } expect(s).toBeCloseTo(1, 6); expect(m).toBeCloseTo(meanRadius(n, l, 1), 4) } })
  it('has orthonormal real harmonics', () => { const I = (a: number[], b: number[]) => { let s = 0; const N = 200; for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) { const c = -1 + (2 * i + 1) / N, p = (2 * Math.PI * (j + 0.5)) / N; s += realY(a[0], a[1], c, p) * realY(b[0], b[1], c, p) } return (s * 4 * Math.PI) / N ** 2 }; expect(I([3, 2], [3, 2])).toBeCloseTo(1, 3); expect(I([2, -1], [2, 1])).toBeCloseTo(0, 6); expect(I([2, 0], [3, 0])).toBeCloseTo(0, 4) })
  it('predicts the Balmer lines', () => { expect(transitionNm(2, 3)).toBeCloseTo(656.1, 0); expect(transitionNm(2, 4)).toBeCloseTo(486.0, 0); expect(transitionNm(1, 2)).toBeCloseTo(121.5, 0) })
  it('samples |ψ|² with the right mean radius', () => { const { points } = sampleOrbital(3, 1, 0, 1, 20000, 1); let m = 0; for (let i = 0; i < 20000; i++) m += Math.hypot(points[i * 4], points[i * 4 + 1], points[i * 4 + 2]); expect(m / 20000).toBeCloseTo(12.5, 0) })
})
describe('Structures', () => {
  it('reads crambin with its secondary structure and disulfides', () => { const s = parsePDB(readFileSync('public/pdb/1crn.pdb', 'utf8')); expect(s.atoms.length).toBe(327); expect(s.residues.length).toBe(46); expect(s.residues.filter(r => r.ss === 'H').length).toBeGreaterThan(15); expect(s.bonds.filter(b => s.atoms[b[0]].el === 'S' && s.atoms[b[1]].el === 'S').length).toBe(3); expect(s.resolution).toBe(1.5) })
  it('finds four haem irons in haemoglobin', () => { const s = parsePDB(readFileSync('public/pdb/4hhb.pdb', 'utf8')); expect(s.atoms.filter(a => a.el === 'Fe').length).toBe(4); expect(s.chains.length).toBe(4) })
  it('round-trips XYZ and MOL', () => { const x = parseXYZ('3\nwater\nO 0 0 0\nH 0.9572 0 0\nH -0.2400 0.9266 0\n'); expect(x.bonds.length).toBe(2); expect(angle(x.atoms[1], x.atoms[0], x.atoms[2])).toBeCloseTo(104.5, 1); const m = parseMol(toMol(x)); expect(m.atoms.length).toBe(3); expect(m.bonds.length).toBe(2); expect(parseStructure('a.xyz', toXYZ(x)).atoms[1].x).toBeCloseTo(0.9572, 4); expect(() => parseStructure('a.foo', 'nonsense')).toThrow() })
  it('measures torsions with the IUPAC sign', () => { const A = (x: number, y: number, z: number) => ({ el: 'C', x, y, z }); expect(Math.abs(torsion(A(1, 0, 0), A(0, 0, 0), A(0, 1, 0), A(-1, 1, 0)))).toBeCloseTo(180, 9); expect(torsion(A(1, 0, 0), A(0, 0, 0), A(0, 1, 0), A(0, 1, 1))).toBeCloseTo(-90, 9) })
})
describe('Biology', () => {
  it('translates and finds open reading frames', () => { expect(translate('ATGGCCTAA')).toBe('MA*'); expect(reverseComplement('ATGC')).toBe('GCAT'); expect(gc('ATGC')).toBe(0.5); const g = 'CC' + 'ATG' + 'GCT'.repeat(30) + 'TAA' + 'GG'; expect(orfs(g)[0].protein.length).toBe(31); expect(orfs(reverseComplement(g))[0].strand).toBe(-1); expect(orfs(g)[0].start).toBe(3) })
  it('predicts nearest-neighbour thermodynamics', () => { const t = meltingTemp('CGTTGA', 1e-4, 1)!; expect(t.H).toBeCloseTo(-43.5 + 2.2 + 0.2, 0); expect(meltingTemp('GCGCGCATATGCGCGC')!.Tm).toBeGreaterThan(meltingTemp('ATATATATATATATAT')!.Tm) })
  it('gives Mendelian ratios', () => { const p = punnett('AaBb', 'AaBb'); expect(Object.values(p.phenotypes).sort((a, b) => b - a)).toEqual([9, 3, 3, 1]) })
  it('fixes neutral alleles at their starting frequency', () => { const r = wrightFisher(30, 0.2, 0, 0.5, 0, 900, 1500, 7), f = r.filter(t => t.at(-1)! > 0.99).length / 1500; expect(f).toBeCloseTo(0.2, 1); const s = wrightFisher(50, 0.1, 0.04, 0.5, 0, 900, 1500, 8), fs = s.filter(t => t.at(-1)! > 0.99).length / 1500; console.log('fixation: simulated', fs.toFixed(3), 'Kimura', kimura(50, 0.04, 0.1).toFixed(3)); expect(Math.abs(fs - kimura(50, 0.04, 0.1))).toBeLessThan(0.05) })
  it('builds B-DNA with a 3.4 Å rise', () => { const d = bDNA('ATGC'); expect(d[1].y - d[0].y).toBeCloseTo(3.4, 9) })
})
