/** A small language for formulas. One text is drawn on the page, checked with numbers in the tests, and used to read a typed answer. Nothing is ever run as JavaScript. */
export type Node = { t: 'n'; v: number; s: string } | { t: 'v'; n: string } | { t: 'b'; o: string; a: Node; b: Node } | { t: 'm'; a: Node } | { t: 'f'; n: string; a: Node[] }
/** Numbers, or formulas for names that depend on others, such as x: 'A*cos(w*t)'. */
export type Given = Record<string, number | string>

const TOKEN = /\s*(?:(\d+\.?\d*(?:e[+-]?\d+)?|\.\d+(?:e[+-]?\d+)?)|([A-Za-z][A-Za-z0-9]*(?:_[A-Za-z0-9]+)?)|(.))/gy
export function parse(src: string): Node {
  const T: { k: 'n' | 'v' | 'o'; s: string }[] = []; TOKEN.lastIndex = 0; const text = src.trimEnd()
  for (let m; TOKEN.lastIndex < text.length && (m = TOKEN.exec(text));) T.push(m[1] ? { k: 'n', s: m[1] } : m[2] ? { k: 'v', s: m[2] } : { k: 'o', s: m[3] })
  let i = 0; const is = (s: string) => T[i]?.k === 'o' && T[i].s === s, bad = () => new Error(`Cannot read the formula “${src}”${T[i] ? ` near “${T[i].s}”` : ''}`)
  const sum = (): Node => { let a = is('-') ? (i++, { t: 'm', a: prod() } as Node) : prod(); while (is('+') || is('-')) { const o = T[i++].s; a = { t: 'b', o, a, b: prod() } } return a }
  const prod = (): Node => { let a = unary(); for (;;) { if (is('*') || is('/')) { const o = T[i++].s; a = { t: 'b', o, a, b: unary() } } else if (T[i]?.k === 'v' || is('(')) a = { t: 'b', o: '*', a, b: pow() } /* 2 pi */; else return a } }
  const unary = (): Node => (is('-') ? (i++, { t: 'm', a: unary() }) : pow())
  const pow = (): Node => { const a = atom(); if (is('^')) { i++; return { t: 'b', o: '^', a, b: unary() } } return a }
  const atom = (): Node => { const q = T[i++]; if (!q) throw bad(); if (q.k === 'n') return { t: 'n', v: Number(q.s), s: q.s }
    if (q.k === 'v') { if (FN.has(q.s) && is('(')) { i++; const a = [sum()]; while (is(',')) { i++; a.push(sum()) } if (!is(')')) throw bad(); i++; return { t: 'f', n: q.s, a } } return { t: 'v', n: q.s } }
    if (q.s === '(') { const a = sum(); if (!is(')')) throw bad(); i++; return a } i--; throw bad() }
  const r = sum(); if (i < T.length) throw bad(); return r
}
const F: Record<string, (...a: number[]) => number> = { sin: Math.sin, cos: Math.cos, tan: Math.tan, asin: Math.asin, acos: Math.acos, atan: Math.atan, sinh: Math.sinh, cosh: Math.cosh, tanh: Math.tanh, exp: Math.exp, ln: Math.log, log10: Math.log10, log2: Math.log2, sqrt: Math.sqrt, cbrt: Math.cbrt, abs: Math.abs, max: Math.max, min: Math.min, fact: n => { let p = 1; for (let k = 2; k <= n; k++) p *= k; return p } }
/** D(x, t) is a derivative, D2 the second one, Int(f, x, a, b) an integral, Sum(f, k, a, b) a sum. All are worked out numerically. */
const FN = new Set([...Object.keys(F), 'D', 'D2', 'Int', 'Sum'])

export function value(n: Node, g: Given, seen = 0): number {
  if (seen > 60) throw new Error('A name is defined by itself')
  switch (n.t) {
    case 'n': return n.v
    case 'm': return -value(n.a, g, seen)
    case 'v': { const q = Object.hasOwn(g, n.n) ? g[n.n] : n.n === 'pi' ? Math.PI : undefined; if (q === undefined) throw new Error(`“${n.n}” has no value`); return typeof q === 'number' ? q : value(read(q), g, seen + 1) }
    case 'b': { const a = value(n.a, g, seen), b = value(n.b, g, seen); return n.o === '+' ? a + b : n.o === '-' ? a - b : n.o === '*' ? a * b : n.o === '/' ? a / b : a ** b }
    case 'f': {
      if (F[n.n]) return F[n.n](...n.a.map(q => value(q, g, seen)))
      const [f, x] = n.a, name = x?.t === 'v' ? x.n : ''; if (!name) throw new Error(`${n.n} needs a name as its second part`); const at = (v: number) => value(f, { ...g, [name]: v }, seen)
      if (n.n === 'D' || n.n === 'D2') { const x0 = value(x, g, seen), h = (Math.abs(x0) || 1) * (n.n === 'D' ? 1e-3 : 4e-3); return n.n === 'D' ? (8 * (at(x0 + h) - at(x0 - h)) - at(x0 + 2 * h) + at(x0 - 2 * h)) / (12 * h) : (16 * (at(x0 + h) + at(x0 - h)) - at(x0 + 2 * h) - at(x0 - 2 * h) - 30 * at(x0)) / (12 * h * h) }
      const a = value(n.a[2], g, seen), b = value(n.a[3], g, seen); if (n.n === 'Sum') { let s = 0; for (let k = a; k <= b; k++) s += at(k); return s }
      const N = 2000, h = (b - a) / N; let s = at(a) + at(b); for (let k = 1; k < N; k++) s += at(a + k * h) * (k % 2 ? 4 : 2); return (s * h) / 3
    }
  }
}
const cache = new Map<string, Node>(), read = (s: string) => { let n = cache.get(s); if (!n) cache.set(s, (n = parse(s))); return n }
export const evaluate = (s: string, g: Given = {}) => value(read(s), g)

const REL = /\s(<=|>=|=|~|<|>)\s/, SIGN: Record<string, string> = { '=': '=', '~': '\\approx', '<': '<', '>': '>', '<=': '\\le', '>=': '\\ge' }
/** Is this line true for these numbers? “=” must hold to one part in 100,000 and “~” to near. */
export function holds(line: string, g: Given, near = 0.05): boolean {
  const P = line.split(REL); if (P.length < 3) throw new Error(`“${line}” says nothing that could be true or false`)
  for (let i = 1; i < P.length; i += 2) { const a = evaluate(P[i - 1], g), b = evaluate(P[i + 1], g), s = Math.max(Math.abs(a), Math.abs(b)); if (!Number.isFinite(a) || !Number.isFinite(b)) return false
    const d = s ? Math.abs(a - b) / s : 0, o = P[i]; if (!(o === '=' ? d < 1e-5 : o === '~' ? d <= near : o === '<' ? a < b : o === '>' ? a > b : o === '<=' ? a <= b : a >= b)) return false }
  return true
}

const GREEK = new Set('alpha beta gamma delta epsilon zeta eta theta kappa lambda mu nu xi rho sigma tau phi chi psi omega Gamma Delta Theta Lambda Sigma Phi Psi Omega hbar ell'.split(' '))
function name(s: string): string {
  const [h, k] = s.split('_'), one = (w: string): string => { if (w === 'pi') return '\\pi'; if (w === 'eps') return '\\varepsilon'; if (GREEK.has(w)) return `\\${w}`; if (/^Delta[A-Za-z]/.test(w)) return `\\Delta ${one(w.slice(5))}`; if (/^d[A-Za-z]$/.test(w)) return w; const m = /^([A-Za-z])(\d+)$/.exec(w); if (m) return `${m[1]}_{${m[2]}}`; return w.length > 1 ? `\\mathrm{${w}}` : w }
  return k === undefined ? one(h) : `${one(h).replace(/_\{.*\}$/, '')}_{${/^\d+$/.test(k) || k.length === 1 ? k : GREEK.has(k) || k === 'pi' ? one(k) : `\\text{${k}}`}}`
}
const num = (s: string) => { const m = /^([\d.]+)e([+-]?\d+)$/.exec(s); return !m ? s : Number(m[1]) === 1 ? `10^{${+m[2]}}` : `${m[1]}\\times10^{${+m[2]}}` }
const rank = (n: Node): number => (n.t === 'b' ? (n.o === '+' || n.o === '-' ? 1 : n.o === '/' ? 5 : n.o === '*' ? 2 : 4) : n.t === 'm' ? 1 : n.t === 'f' && /^(D2?|Int|Sum)$/.test(n.n) ? 2 : 5)
const par = (n: Node, least: number) => (rank(n) < least ? `\\left(${draw(n)}\\right)` : draw(n))
const starts = (n: Node): Node => (n.t === 'b' && n.o !== '/' ? starts(n.a) : n)
function draw(n: Node): string {
  switch (n.t) {
    case 'n': return num(n.s)
    case 'v': return name(n.n)
    case 'm': return `-${par(n.a, 2)}`
    case 'b': { if (n.o === '/') return `\\frac{${draw(n.a)}}{${draw(n.b)}}`; if (n.o === '^') { const f = n.a.t === 'f' && /^(sin|cos|tan|sinh|cosh|tanh|ln)$/.test(n.a.n) ? n.a : null; if (f) return `\\${f.n}^{${draw(n.b)}}${arg(f.a[0])}`; return `${n.a.t === 'b' || n.a.t === 'm' || n.a.t === 'f' || (n.a.t === 'n' && /e/.test(n.a.s)) ? `\\left(${draw(n.a)}\\right)` : `{${draw(n.a)}}`}^{${draw(n.b)}}` }
      if (n.o === '*') { const s = starts(n.b); return `${par(n.a, 2)}${s.t === 'n' || (n.a.t === 'n' && /e/.test(n.a.s)) ? '\\cdot ' : '\\,'}${par(n.b, n.b.t === 'm' ? 6 : 2)}` }
      return `${draw(n.a)} ${n.o} ${n.o === '-' ? par(n.b, 2) : draw(n.b)}` }
    case 'f': { const [a, x, lo, hi] = n.a
      if (n.n === 'sqrt') return `\\sqrt{${draw(a)}}`; if (n.n === 'cbrt') return `\\sqrt[3]{${draw(a)}}`; if (n.n === 'abs') return `\\left|${draw(a)}\\right|`; if (n.n === 'exp') return `e^{${draw(a)}}`; if (n.n === 'fact') return `${par(a, 5)}!`
      if (n.n === 'D' || n.n === 'D2') { const two = n.n === 'D2', d = two ? 'd^2' : 'd', b = `d${draw(x)}${two ? '^2' : ''}`; return a.t === 'v' ? `\\frac{${d}${draw(a)}}{${b}}` : `\\frac{${d}}{${b}}\\left(${draw(a)}\\right)` }
      if (n.n === 'Int') return `\\int_{${draw(lo)}}^{${draw(hi)}} ${par(a, 2)}\\,d${draw(x)}`; if (n.n === 'Sum') return `\\sum_{${draw(x)}=${draw(lo)}}^{${draw(hi)}} ${par(a, 2)}`
      if (n.n === 'log10' || n.n === 'log2') return `\\log_{${n.n.slice(3)}}${arg(a)}`; if (n.n === 'asin' || n.n === 'acos' || n.n === 'atan') return `\\arc${n.n.slice(1)}${arg(a)}`; return `\\${n.n}${n.a.length > 1 ? `\\left(${n.a.map(draw).join(', ')}\\right)` : arg(a)}` }
  }
}
const arg = (a: Node) => (a.t === 'v' || a.t === 'n' ? ` ${draw(a)}` : `\\left(${draw(a)}\\right)`)
/** The line as TeX. */
export const tex = (line: string) => line.split(REL).map((p, i) => (i % 2 ? SIGN[p] : draw(read(p)))).join(' ')

const WORD: Record<string, string> = { '=': 'equals', '~': 'is about', '<': 'is less than', '>': 'is greater than', '<=': 'is at most', '>=': 'is at least', '+': 'plus', '-': 'minus', '*': 'times' }
const CALL: Record<string, string> = { sin: 'the sine of', cos: 'the cosine of', tan: 'the tangent of', asin: 'the arc sine of', acos: 'the arc cosine of', atan: 'the arc tangent of', sinh: 'the hyperbolic sine of', cosh: 'the hyperbolic cosine of', tanh: 'the hyperbolic tangent of', ln: 'the natural logarithm of', log10: 'the logarithm to base 10 of', log2: 'the logarithm to base 2 of', sqrt: 'the root of', cbrt: 'the cube root of', abs: 'the size of', fact: 'the factorial of' }
const letter = (w: string): string => (/^[A-Z]$/.test(w) ? `capital ${w}` : /^d[A-Za-z]$/.test(w) ? `d ${letter(w[1])}` : /^Delta[A-Za-z]$/.test(w) ? `capital delta ${letter(w[5])}` : GREEK.has(w) && /^[A-Z]/.test(w) ? `capital ${w.toLowerCase()}` : /^[A-Za-z]\d+$/.test(w) ? `${letter(w[0])} ${w.slice(1)}` : w === 'eps' ? 'epsilon' : w === 'hbar' ? 'h bar' : w)
const small = (n: Node): boolean => n.t === 'n' || n.t === 'v' || (n.t === 'f' && !/^(D2?|Int|Sum)$/.test(n.n) && n.a.length === 1 && small(n.a[0])) || (n.t === 'b' && n.o === '^' && small(n.a) && small(n.b))
const flat = (n: Node): boolean => small(n) || (n.t === 'b' && n.o === '*' && flat(n.a) && flat(n.b))
const hold = (n: Node, ok: boolean) => (ok ? speak(n) : `open bracket, ${speak(n)}, close bracket`)
function speak(n: Node): string {
  switch (n.t) {
    case 'n': { const m = /^([\d.]+)e([+-]?\d+)$/.exec(n.s), p = m && `10 to the power ${+m[2] < 0 ? 'minus ' : ''}${Math.abs(+m[2])}`; return !m ? n.s : Number(m[1]) === 1 ? p! : `${m[1]} times ${p}` }
    case 'v': return n.n.split('_').map(letter).join(' ')
    case 'm': return `minus ${hold(n.a, rank(n.a) >= 2)}`
    case 'b': { if (n.o === '/') return flat(n.a) && flat(n.b) ? `${speak(n.a)} over ${speak(n.b)}` : `the fraction ${speak(n.a)}, over ${speak(n.b)}, end of fraction`
      if (n.o === '^') { const e = n.b.t === 'n' ? n.b.v : 0; return `${hold(n.a, small(n.a))}${e === 2 ? ' squared' : e === 3 ? ' cubed' : ` to the power ${hold(n.b, flat(n.b) || (n.b.t === 'm' && flat(n.b.a)))}`}` }
      return n.o === '*' ? `${hold(n.a, rank(n.a) >= 2)} times ${hold(n.b, rank(n.b) >= 2)}` : `${speak(n.a)} ${WORD[n.o]} ${n.o === '-' ? hold(n.b, rank(n.b) >= 2) : speak(n.b)}` }
    case 'f': { const [a, x, lo, hi] = n.a
      if (n.n === 'D' || n.n === 'D2') return `the ${n.n === 'D2' ? 'second ' : ''}derivative of ${hold(a, small(a))} by ${speak(x)}`
      if (n.n === 'Int') return `the integral from ${speak(lo)} to ${speak(hi)} of ${hold(a, small(a))} d ${speak(x)}`; if (n.n === 'Sum') return `the sum, for ${speak(x)} from ${speak(lo)} to ${speak(hi)}, of ${hold(a, small(a))}`
      if (n.n === 'exp') return `e to the power ${hold(a, flat(a) || (a.t === 'm' && flat(a.a)))}`; if (n.a.length > 1) return `the ${n.n === 'max' ? 'larger' : 'smaller'} of ${n.a.map(speak).join(' and ')}`
      return `${CALL[n.n]} ${hold(a, small(a))}` }
  }
}
/** The line in words, for people who listen to the page. */
export const spoken = (line: string) => line.split(REL).map((p, i) => (i % 2 ? WORD[p] : speak(read(p)))).join(' ')
