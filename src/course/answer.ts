import { evaluate } from './lines'
import { say } from '@/theory/say'
export type Trap = [(v: Record<string, number>) => number, string]
export interface Verdict { ok: boolean; say: string }
const SUP: Record<string, string> = { '⁰': '0', '¹': '1', '²': '2', '³': '3', '⁴': '4', '⁵': '5', '⁶': '6', '⁷': '7', '⁸': '8', '⁹': '9', '⁻': '-' }
/** A unit reduced to what a keyboard can write: m/s², m/s^2, m/s2 and m s^-2 are the same, and so are µm and um. Small and capital letters only count where they mean different things, as in meV and MeV or nm and N m. */
const bare = (q: string) => q.replace(/[⁰¹²³⁴-⁹⁻]/g, c => SUP[c]).replace(/−/g, '-').replace(/\s*([A-Za-z]+)\^?\(?-(\d)\)?/g, (_, w: string, n: string) => `/${w}${n === '1' ? '' : n}`).replace(/[A-Za-z]{4,}/g, w => w.toLowerCase()).replace(/\bhours?\b/g, 'h').replace(/\bminutes?\b/g, 'min').replace(/\bseconds?\b/g, 's').replace(/\b(kilo)?met(?:er|re)s?\b/g, (_, k) => (k ? 'km' : 'm')).replace(/[^mMnNpPgGtT]/g, c => c.toLowerCase()).replace(/[µμ]/g, 'u').replace(/[ωΩ]/g, 'ohm').replace(/per\s?cent/g, '%').replace(/°|degrees?\b/g, 'deg').replace(/[\s^()·⋅×*_{}]/g, '').replace(/([a-z]{3})s$/, '$1')
/** What somebody may have meant by what they typed: 1.5, 1,5, 1 500, 3e8, 3×10⁸, 3/4, 2 pi, 12 %, with or without the unit. */
export function numbers(text: string, unit = ''): number[] {
  let s = text.trim().replace(/[−–—]/g, '-').replace(/[×·⋅]/g, '*').replace(/[⁰¹²³⁴-⁹⁻]+/g, m => `^(${[...m].map(c => SUP[c]).join('')})`).replace(/π/g, 'pi').replace(/√\s*([\d.]+)/g, 'sqrt($1)').replace(/√/g, 'sqrt').replace(/^[=≈~+]\s*/, '').replace(/^[A-Za-z]\w*\s*[=≈]\s*/, '').replace(/\u00a0|\u202f/g, ' ')
  const u = bare(unit); if (u) for (let i = 1; i < s.length; i++) if (!/[a-zµμω]/i.test(s[i - 1]) && bare(s.slice(i)) === u) { s = s.slice(0, i); break }
  s = s.replace(/%$/, '').trim(); if (!s || s.length > 80) return []
  s = s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1').replace(/(\d)\s*[xX]\s*(?=10)/g, '$1*').replace(/(\d)E(?=[+-]?\d)/g, '$1e')
  const out: number[] = [], add = (q: string) => { if (!/^[\d.()+\-*/^\seE]*$/.test(q.replace(/pi|sqrt/g, ''))) return; try { const v = evaluate(q); if (Number.isFinite(v)) out.push(v) } catch { /* not a number */ } }
  if (s.includes(',')) { if (/^-?\d{1,3}(,\d{3})+(\.\d+)?(?!\d)/.test(s)) add(s.replace(/,/g, '')); if ((s.match(/,/g) ?? []).length === 1 && !s.includes('.')) add(s.replace(',', '.')) } else add(s)
  return out
}
const rel = (a: number, b: number) => (b === 0 ? Math.abs(a) : Math.abs(a - b) / Math.abs(b))
/** Judges an answer. tol is relative. A known mistake is only named when the answer it leads to can be told from the right one. */
export function judge(text: string, want: number, o: { unit?: string; tol?: number; traps?: Trap[]; v?: Record<string, number>; hint?: string } = {}): Verdict {
  const N = numbers(text, o.unit), tol = o.tol ?? 0.02; if (!N.length) return { ok: false, say: `That is not a number I can read. Write it like 1.5 or 3e8${o.unit ? `, in ${o.unit}` : ''}.` }
  const slack = want === 0 ? tol : tol * Math.abs(want); if (N.some(n => Math.abs(n - want) <= slack * (1 + 1e-9))) return { ok: true, say: 'Right.' }
  for (const [f, why] of o.traps ?? []) { const w = f(o.v ?? {}); if (Number.isFinite(w) && rel(w, want) > 2 * tol && N.some(n => rel(n, w) <= Math.max(tol, 0.01))) return { ok: false, say: why } }
  const n = N[0]; if (want !== 0 && n !== 0) {
    if (rel(-n, want) <= tol) return { ok: false, say: 'The size is right, the sign is not.' }
    const k = Math.log10(Math.abs(n / want)); if (Math.abs(k) > 0.5 && Math.abs(k - Math.round(k)) < tol / 2 && n * want > 0) return { ok: false, say: `The digits are right, but the answer is ${Math.round(k) > 0 ? 'too large' : 'too small'} by a power of ten. Check the units.` }
    if (rel(n, want) < 0.1) return { ok: false, say: 'Close, but not close enough. Keep more digits until the end.' }
  }
  return { ok: false, say: o.hint ?? 'Not yet.' }
}
/** Three digits as people write them, for solutions. */
export const three = (v: number) => say(v, 3)
