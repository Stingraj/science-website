import { parse, derivative, simplify, complex, type MathNode } from 'mathjs'
/** Expressions are parsed by mathjs into a syntax tree and compiled to closures or GLSL. No text is ever evaluated as JavaScript. */
export type Fn = (v: Record<string, number>) => number
const own = <T extends object>(o: T): T => Object.assign(Object.create(null), o)
const F1: Record<string, (x: number) => number> = own({ sin: Math.sin, cos: Math.cos, tan: Math.tan, asin: Math.asin, acos: Math.acos, atan: Math.atan, sinh: Math.sinh, cosh: Math.cosh, tanh: Math.tanh, exp: Math.exp, ln: Math.log, log10: Math.log10, log2: Math.log2, sqrt: Math.sqrt, cbrt: Math.cbrt, abs: Math.abs, sign: Math.sign, floor: Math.floor, ceil: Math.ceil, round: Math.round, sec: x => 1 / Math.cos(x), csc: x => 1 / Math.sin(x), cot: x => 1 / Math.tan(x), sinc: x => (x === 0 ? 1 : Math.sin(x) / x), gamma: x => gammaFn(x) } as Record<string, (x: number) => number>)
const F2: Record<string, (a: number, b: number) => number> = own({ atan2: Math.atan2, mod: (a, b) => a - b * Math.floor(a / b), pow: Math.pow, min: Math.min, max: Math.max, hypot: Math.hypot } as Record<string, (a: number, b: number) => number>)
const K: Record<string, number> = own({ pi: Math.PI, e: Math.E, tau: 2 * Math.PI, phi: (1 + Math.sqrt(5)) / 2, π: Math.PI, τ: 2 * Math.PI } as Record<string, number>)
function gammaFn(x: number): number { if (x < 0.5) return Math.PI / (Math.sin(Math.PI * x) * gammaFn(1 - x)); x -= 1; const g = [0.99999999999980993, 676.5203681218851, -1259.1392167224028, 771.32342877765313, -176.61502916214059, 12.507343278686905, -0.13857109526572012, 9.9843695780195716e-6, 1.5056327351493116e-7]; let a = g[0]; const t = x + 7.5; for (let i = 1; i < 9; i++) a += g[i] / (x + i); return Math.sqrt(2 * Math.PI) * t ** (x + 0.5) * Math.exp(-t) * a }
export const FUNCTIONS = [...Object.keys(F1), 'log', ...Object.keys(F2)]
const tidy = (s: string) => s.replace(/−/g, '-').replace(/×|·/g, '*').replace(/÷/g, '/').replace(/²/g, '^2').replace(/³/g, '^3').replace(/π/g, 'pi').replace(/θ/g, 'theta')
type N = any
function build(n: N): Fn {
  switch (n.type) {
    case 'ConstantNode': { if (typeof n.value !== 'number') throw new Error('Only numbers, names and functions can be used here'); const v = n.value; return () => v }
    case 'ParenthesisNode': return build(n.content)
    case 'SymbolNode': { const k = n.name; return v => (Object.hasOwn(v, k) ? v[k] : k in K ? K[k] : NaN) }
    case 'OperatorNode': { const [a, b] = n.args.map(build); if (n.args.length === 1) { if (n.op === '-') return v => -a(v); if (n.op === '+') return a; if (n.op === '!') return v => gammaFn(a(v) + 1) }
      switch (n.op) { case '+': return v => a(v) + b(v); case '-': return v => a(v) - b(v); case '*': return v => a(v) * b(v); case '/': return v => a(v) / b(v); case '%': return v => F2.mod(a(v), b(v))
        case '^': { const c = n.args[1]; const e = c.type === 'ConstantNode' ? Number(c.value) : null; if (e === 2) return v => { const x = a(v); return x * x }; if (e === 3) return v => { const x = a(v); return x * x * x }; return v => { const x = a(v), y = b(v); if (x < 0 && y % 1) { const r = 1 / y; if (Math.abs(r - Math.round(r)) < 1e-9 && Math.round(r) % 2) return -((-x) ** y) } return x ** y } }
        case '<': return v => +(a(v) < b(v)); case '>': return v => +(a(v) > b(v)); case '<=': return v => +(a(v) <= b(v)); case '>=': return v => +(a(v) >= b(v)) } throw new Error(`Operator ${n.op} is not supported`) }
    case 'FunctionNode': { const f = n.fn.name as string, a = n.args.map(build) as Fn[]; if (f === 'log') return a.length === 2 ? v => Math.log(a[0](v)) / Math.log(a[1](v)) : v => Math.log(a[0](v)); if (F1[f] && a.length === 1) { const g = F1[f], h = a[0]; return v => g(h(v)) } if (F2[f] && a.length >= 2) { const g = F2[f]; return v => a.slice(1).reduce((s, h) => g(s, h(v)), a[0](v)) } throw new Error(`Unknown function ${f}()`) }
    case 'ConditionalNode': { const c = build(n.condition), a = build(n.trueExpr), b = build(n.falseExpr); return v => (c(v) ? a(v) : b(v)) }
    case 'RelationalNode': { const p = n.params.map(build) as Fn[], ops: Record<string, (a: number, b: number) => boolean> = { smaller: (a, b) => a < b, smallerEq: (a, b) => a <= b, larger: (a, b) => a > b, largerEq: (a, b) => a >= b }; return v => +p.slice(1).every((q, i) => ops[n.conditionals[i]](p[i](v), q(v))) }
  }
  throw new Error('This kind of expression is not supported here')
}
export interface Compiled { fn: Fn; symbols: string[]; tex: string; node: MathNode; source: string }
export function compile(src: string): Compiled {
  if (!src.trim()) throw new Error('Enter an expression')
  if (src.length > 600) throw new Error('Expressions are limited to 600 characters')
  let node: MathNode; try { node = parse(tidy(src)) } catch (e) { throw new Error((e as Error).message.replace(/\(char (\d+)\)/, 'at character $1')) }
  const names = new Set<string>(); node.traverse((n: N, path: string) => { if (n.type === 'SymbolNode' && path !== 'fn' && !(n.name in K)) names.add(n.name) })
  return { fn: build(node), symbols: [...names], tex: node.toTex({ parenthesis: 'auto' }), node, source: src }
}
export function differentiate(src: string, by: string) { const n = simplify(derivative(tidy(src.replace(/\bln\(/g, 'log(')), by)); return { text: n.toString(), tex: n.toTex({ parenthesis: 'auto' }) } }
export function simplifyExpr(src: string) { const n = simplify(tidy(src)); return { text: n.toString(), tex: n.toTex({ parenthesis: 'auto' }) } }
/** Real roots of f on [a, b] found by scanning for sign changes and refining with Brent-style bisection. */
export function roots(f: (x: number) => number, a: number, b: number, n = 1200) { const out: number[] = []; let x0 = a, y0 = f(a); for (let i = 1; i <= n; i++) { const x1 = a + ((b - a) * i) / n, y1 = f(x1); if (Number.isFinite(y0) && Number.isFinite(y1)) { if (y0 === 0) out.push(x0); else if (y0 * y1 < 0) { let l = x0, h = x1, fl = y0; for (let k = 0; k < 80; k++) { const m = (l + h) / 2, fm = f(m); if (fl * fm <= 0) h = m; else { l = m; fl = fm } } const r = (l + h) / 2; if (Math.abs(f(r)) < 1e-3 * (1 + Math.abs(y0) + Math.abs(y1))) out.push(r) } } x0 = x1; y0 = y1 } if (y0 === 0) out.push(x0); return out.filter((r, i) => !i || r - out[i - 1] > 1e-9) }
/** Adaptive Simpson quadrature. */
export function integrate(f: (x: number) => number, a: number, b: number, eps = 1e-9): number { const S = (a: number, b: number, fa: number, fm: number, fb: number) => ((b - a) / 6) * (fa + 4 * fm + fb); const go = (a: number, b: number, fa: number, fm: number, fb: number, w: number, e: number, d: number): number => { const m = (a + b) / 2, l = f((a + m) / 2), r = f((m + b) / 2), L = S(a, m, fa, l, fm), Rr = S(m, b, fm, r, fb), q = L + Rr - w; return d <= 0 || Math.abs(q) < 15 * e ? L + Rr + q / 15 : go(a, m, fa, l, fm, L, e / 2, d - 1) + go(m, b, fm, r, fb, Rr, e / 2, d - 1) }; const fa = f(a), fb = f(b), fm = f((a + b) / 2); return go(a, b, fa, fm, fb, S(a, b, fa, fm, fb), eps, 22) }
/** Emit complex-valued GLSL for a function of z (used by the domain-colouring view). */
export function toComplexGLSL(src: string) {
  const u: Record<string, string> = own({ sin: 'csin', cos: 'ccos', tan: 'ctan', exp: 'cexp', ln: 'clog', log: 'clog', sqrt: 'csqrt', sinh: 'csinh', cosh: 'ccosh', conj: 'cconj', abs: 'cabs' } as Record<string, string>)
  const g = (n: N): string => { switch (n.type) { case 'ConstantNode': return `vec2(${Number(n.value).toFixed(8)},0.)`; case 'ParenthesisNode': return g(n.content); case 'SymbolNode': if (n.name === 'z') return 'z'; if (n.name === 'i') return 'vec2(0.,1.)'; if (n.name === 'c') return 'uC'; if (n.name === 't') return 'vec2(uT,0.)'; if (n.name in K) return `vec2(${K[n.name].toFixed(8)},0.)`; throw new Error(`Use z, c, t or i; "${n.name}" is not defined`)
    case 'OperatorNode': { const a = n.args.map(g); if (a.length === 1) return n.op === '-' ? `(-${a[0]})` : a[0]; if (n.op === '+' || n.op === '-') return `(${a[0]}${n.op}${a[1]})`; if (n.op === '*') return `cmul(${a[0]},${a[1]})`; if (n.op === '/') return `cdiv(${a[0]},${a[1]})`; if (n.op === '^') { const e = n.args[1]; if (e.type === 'ConstantNode' && Number(e.value) % 1 === 0 && Number(e.value) > 0 && Number(e.value) <= 8) return Array(Number(e.value)).fill(a[0]).reduce((p, q) => `cmul(${p},${q})`); return `cpow(${a[0]},${a[1]})` } throw new Error(`Operator ${n.op} is not supported`) }
    case 'FunctionNode': { const f = u[n.fn.name]; if (!f) throw new Error(`Unknown complex function ${n.fn.name}()`); return `${f}(${g(n.args[0])})` } } throw new Error('Unsupported expression') }
  return g(parse(tidy(src)))
}

/** Rewrite a formula as SymPy source. Only names and functions on the list get through, so text from a link or file can never run as code. */
export function toSymPy(src: string, rename: Record<string, string> = {}): { code: string; symbols: string[] } {
  const f: Record<string, string> = own({ sin: 'sin', cos: 'cos', tan: 'tan', asin: 'asin', acos: 'acos', atan: 'atan', arcsin: 'asin', arccos: 'acos', arctan: 'atan', sinh: 'sinh', cosh: 'cosh', tanh: 'tanh', sec: 'sec', csc: 'csc', cot: 'cot', exp: 'exp', ln: 'log', log: 'log', sqrt: 'sqrt', cbrt: 'cbrt', abs: 'Abs', erf: 'erf', gamma: 'gamma', factorial: 'factorial', sign: 'sign', floor: 'floor', ceil: 'ceiling' } as Record<string, string>), sy = new Set<string>(), k: Record<string, string> = own({ pi: 'sp.pi', e: 'sp.E', i: 'sp.I', oo: 'sp.oo', inf: 'sp.oo', Infinity: 'sp.oo' } as Record<string, string>)
  const g = (n: N): string => { switch (n.type) { case 'ConstantNode': { const t = String(n.value); if (!/^\d*\.?\d+(e[-+]?\d+)?$/i.test(t)) throw new Error('Only numbers and formulas can be used here'); return /^\d+$/.test(t) ? `sp.Integer(${t})` : `sp.Rational('${t}')` } case 'ParenthesisNode': return `(${g(n.content)})`
    case 'SymbolNode': if (Object.hasOwn(rename, n.name)) return rename[n.name]; if (k[n.name]) return k[n.name]; if (!/^[A-Za-z][A-Za-z0-9]{0,11}$/.test(n.name)) throw new Error(`${n.name} cannot be used as a name`); sy.add(n.name); return `S['${n.name}']`
    case 'OperatorNode': { const a = n.args.map(g); if (a.length === 1) { if (n.op === '-') return `(-${a[0]})`; if (n.op === '+') return a[0]; if (n.op === '!') return `sp.factorial(${a[0]})` } const o = own({ '+': '+', '-': '-', '*': '*', '/': '/', '^': '**' } as Record<string, string>)[n.op as string]; if (!o || a.length !== 2) throw new Error(`The sign ${n.op} is not supported here`); return `(${a[0]}${o}${a[1]})` }
    case 'FunctionNode': { const h = f[n.fn.name]; if (!h || n.args.length !== 1) throw new Error(n.fn.name === 'log10' ? 'Write log10(x) as ln(x)/ln(10)' : `${n.fn.name}() is not available here`); return `sp.${h}(${g(n.args[0])})` } } throw new Error('This formula could not be read') }
  return { code: g(parse(tidy(src))), symbols: [...sy].sort() }
}
/** Evaluate a formula of one complex variable z with constants c and t. */
export function complexFn(src: string) { toComplexGLSL(src); const c = parse(tidy(src).replace(/\bln\(/g, 'log(')).compile(); return (z: { re: number; im: number }, k = { re: 0, im: 0 }, t = 0): { re: number; im: number } => { const v = c.evaluate({ z: complex(z.re, z.im), c: complex(k.re, k.im), t }) as any; return typeof v === 'number' ? { re: v, im: 0 } : { re: v.re, im: v.im } } }
