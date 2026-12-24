/** Formula parsing and exact reaction balancing over the integers. */
export function parseFormula(f: string): { atoms: Record<string, number>; charge: number } {
  let s = f.trim().replace(/[₀-₉]/g, c => String(c.charCodeAt(0) - 0x2080)).replace(/\((s|l|g|aq)\)$/i, '')
  let charge = 0
  const q = s.match(/\^\{?(\d*)([+-])\}?$/) ?? s.match(/(?<=[\])A-Za-z\d])()([+-])$/)
  if (q) { charge = (q[1] ? +q[1] : 1) * (q[2] === '+' ? 1 : -1); s = s.slice(0, q.index) }
  if (s === 'e') return { atoms: {}, charge: charge || -1 }
  let i = 0
  const group = (depth: number): Record<string, number> => {
    const out: Record<string, number> = {}
    const add = (o: Record<string, number>, k: number) => { for (const e in o) out[e] = (out[e] ?? 0) + o[e] * k }
    const num = () => { const m = s.slice(i).match(/^\d+/); if (!m) return 1; i += m[0].length; return +m[0] }
    while (i < s.length) {
      const c = s[i]
      if (c === '(' || c === '[') { i++; const g = group(depth + 1); add(g, num()) }
      else if (c === ')' || c === ']') { if (!depth) throw new Error(`Unmatched ")" in ${f}`); i++; return out }
      else if (c === '·' || c === '*' || c === '.') { i++; const k = num(); const rest = group(depth); add(rest, k); return out }
      else { const m = s.slice(i).match(/^[A-Z][a-z]?/); if (!m) throw new Error(`Cannot read "${s.slice(i)}" in ${f}`); i += m[0].length; add({ [m[0]]: 1 }, num()) }
    }
    if (depth) throw new Error(`Missing ")" in ${f}`)
    return out
  }
  return { atoms: group(0), charge }
}
const gcd = (a: bigint, b: bigint): bigint => { a = a < 0n ? -a : a; b = b < 0n ? -b : b; while (b) [a, b] = [b, a % b]; return a }
type Q = [bigint, bigint]
const q = (n: bigint, d = 1n): Q => { if (d < 0n) { n = -n; d = -d } const g = gcd(n, d) || 1n; return [n / g, d / g] }
const mul = (a: Q, b: Q) => q(a[0] * b[0], a[1] * b[1]), sub = (a: Q, b: Q) => q(a[0] * b[1] - b[0] * a[1], a[1] * b[1]), div = (a: Q, b: Q) => q(a[0] * b[1], a[1] * b[0])

export interface Balanced { left: { formula: string; coef: number }[]; right: { formula: string; coef: number }[]; elements: string[]; matrix: number[][] }
/** Balance "Fe + O2 -> Fe2O3" via the exact rational null space of the element (and charge) matrix. */
export function balance(eq: string): Balanced {
  const sides = eq.split(/->|→|=|⇌|⟶/)
  if (sides.length !== 2) throw new Error('Write the reaction as reactants -> products, for example H2 + O2 -> H2O')
  const [L, Rr] = sides.map(s => s.split(/\s\+\s|(?<=[\w)\]])\s*\+\s*(?=[A-Z[(])/).map(t => t.trim().replace(/^\d+\s*(?=[A-Z[(])/, '')).filter(Boolean))
  if (!L.length || !Rr.length) throw new Error('Both sides need at least one species')
  const sp = [...L, ...Rr].map(parseFormula)
  const els = [...new Set(sp.flatMap(s => Object.keys(s.atoms)))]
  const rows = els.map(e => sp.map((s, j) => (s.atoms[e] ?? 0) * (j < L.length ? 1 : -1)))
  if (sp.some(s => s.charge)) { rows.push(sp.map((s, j) => s.charge * (j < L.length ? 1 : -1))); els.push('charge') }
  for (const e of els) if (e !== 'charge') { const i = els.indexOf(e); if (!rows[i].some(v => v > 0) || !rows[i].some(v => v < 0)) throw new Error(`${e} appears on only one side`) }
  const M: Q[][] = rows.map(r => r.map(v => q(BigInt(v)))); const n = sp.length; const piv: number[] = []; let r = 0
  for (let c = 0; c < n && r < M.length; c++) {
    const p = M.findIndex((row, i) => i >= r && row[c][0] !== 0n); if (p < 0) continue
    ;[M[r], M[p]] = [M[p], M[r]]; const pv = M[r][c]; M[r] = M[r].map(v => div(v, pv))
    for (let i = 0; i < M.length; i++) if (i !== r && M[i][c][0] !== 0n) { const k = M[i][c]; M[i] = M[i].map((v, j) => sub(v, mul(k, M[r][j]))) }
    piv.push(c); r++
  }
  const free = [...Array(n).keys()].filter(c => !piv.includes(c))
  if (!free.length) throw new Error('No non-zero balance exists: check the formulas')
  if (free.length > 1) throw new Error('This equation has more than one independent balance, so it combines several reactions')
  const sol: Q[] = Array.from({ length: n }, () => q(0n)); sol[free[0]] = q(1n)
  piv.forEach((c, i) => { sol[c] = mul(q(-1n), M[i][free[0]]) })
  const lcm = sol.reduce((a, s) => (a * s[1]) / gcd(a, s[1]), 1n); let ints = sol.map(s => (s[0] * lcm) / s[1])
  const g = ints.reduce((a, b) => gcd(a, b), 0n); ints = ints.map(v => v / g); if (ints.every(v => v <= 0n)) ints = ints.map(v => -v)
  if (ints.some(v => v <= 0n)) throw new Error('A balance needs a species on the other side: check which are reactants and products')
  const co = ints.map(Number)
  return { left: L.map((f, i) => ({ formula: f, coef: co[i] })), right: Rr.map((f, i) => ({ formula: f, coef: co[L.length + i] })), elements: els, matrix: rows }
}
export function molarMass(formula: string, weights: Record<string, number>) {
  return Object.entries(parseFormula(formula).atoms).reduce((s, [e, k]) => { if (!(e in weights)) throw new Error(`Unknown element ${e}`); return s + weights[e] * k }, 0)
}
