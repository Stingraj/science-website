import { fmt } from '@/core/units'
import type { Get, Measure, Row, Thing } from './types'
export { fmt }
export const Y = 365.25, AU_KM = 149597870.7, LY = 3.26156, EARTH = 6371, MOON = 1737.4
/** A name as part of an address: letters without accents, digits and single hyphens. */
export const slug = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[ıİ]/g, 'i').replace(/[øØ]/g, 'o').replace(/[łŁ]/g, 'l').replace(/[ßẞ]/g, 'ss').replace(/[æÆ]/g, 'ae').replace(/[đĐðÐ]/g, 'd').replace(/[’'‘`ʻ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
export const cap = (s: string) => s[0].toUpperCase() + s.slice(1)
/** The catalogue of elements is American in two names. */
export const en = (n: string) => (n === 'Aluminum' ? 'Aluminium' : n === 'Cesium' ? 'Caesium' : n)
/** A share in per cent that never rounds up to all or down to nothing. */
export const share = (p: number) => (p >= 100 ? '100%' : p > 99.95 ? 'more than 99.9%' : p < 0.01 ? 'less than 0.01%' : `${fmt(p, 3)}%`)
/** A distance in light-years with no more digits than anyone knows. */
export const reach = (ly: number) => (ly >= 1000 ? whole(+ly.toPrecision(3)) : fmt(ly, 3))
/** Whole number with thin spaces. */
export const whole = (v: number) => (Math.abs(v) < 1e4 ? String(Math.round(v)) : Math.round(v).toLocaleString('en').replace(/,/g, '\u202f'))
export const many = (n: number, one: string, more = one + 's') => `${n === 1 ? 'one' : n < 13 ? ['no', '', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve'][n] : whole(n)} ${n === 1 ? one : more}`
export const ord = (n: number) => `${n}${n % 100 > 10 && n % 100 < 14 ? 'th' : ['th', 'st', 'nd', 'rd'][n % 10] ?? 'th'}`
/** Days as a person would say them. */
export function days(d: number, digits = 3): string { const one = (v: number, u: string) => { const s = fmt(v, digits); return `${s} ${s === '1' ? u : u + 's'}` }; return d < 2 / 24 ? one(d * 1440, 'minute') : d < 2 ? one(d * 24, 'hour') : d < 700 ? one(d, 'day') : one(d / Y, 'year') }
export const hours = (h: number) => days(h / 24)
/** "3.2 times", "half", "4% of": how one value compares with another, ready to stand before "the size of Earth". */
export function times(x: number): string { return x >= 9.95 ? `${fmt(x, 2)} times` : x >= 1.15 ? `${fmt(x, 2)} times` : x > 0.87 ? 'about' : x > 0.45 && x < 0.55 ? 'half' : x > 0.31 && x < 0.36 ? 'a third of' : x > 0.23 && x < 0.27 ? 'a quarter of' : x >= 0.01 ? `${fmt(x * 100, 2)}% of` : `${fmt(x * 100, 1)}% of` }
export const list = (a: string[], and = 'and') => (a.length < 2 ? a.join('') : `${a.slice(0, -1).join(', ')} ${and} ${a.at(-1)}`)
export const an = (w: string) => `${/^[aeiou]/i.test(w) ? 'an' : 'a'} ${w}`
/** Names in the catalogues come with straight or slanted marks. */
export const neat = (n: string) => n.replace(/(\w)['`‘ʻ](?=\w)/g, '$1’')
/** Rows of a file { fields, rows } as objects. */
export const rows = (j: { fields: string[]; rows: any[][] }): Row[] => j.rows.map(r => Object.fromEntries(j.fields.map((k, i) => [k, r[i]])))
/** Comma separated values with a header. None of the files used here quotes a field. */
export const csv = (s: string): Row[] => { const [h, ...L] = s.trim().split(/\r?\n/), k = h.split(','); return L.map(l => { const c = l.split(','); return Object.fromEntries(k.map((q, i) => [q, c[i] === undefined || c[i] === '' ? null : /^-?[\d.]+(e[-+]?\d+)?$/i.test(c[i]) && q !== 'name' ? +c[i] : c[i]])) }) }

const kept = new WeakMap<Thing[], Map<Measure, Float64Array>>()
/** All known values of a measure, in order. */
export function values(all: Thing[], m: Measure): Float64Array { let q = kept.get(all); if (!q) kept.set(all, (q = new Map())); let v = q.get(m); if (!v) q.set(m, (v = Float64Array.from(all.map(t => m.of(t.row)).filter((x): x is number => typeof x === 'number' && Number.isFinite(x) && (!m.log || x > 0))).sort())); return v }
export function standing(all: Thing[], m: Measure, v: number) { const a = values(all, m); let lo = 0, hi = a.length; while (lo < hi) { const k = (lo + hi) >> 1; if (a[k] < v * (1 - 1e-12)) lo = k + 1; else hi = k } let up = lo; while (up < a.length && a[up] <= v * (1 + 1e-12)) up++; return { below: lo, same: up - lo, above: a.length - up, of: a.length } }
/** Where this one stands, in words: "larger than 62% of the 4 121 planets whose radius is known". */
export function rank(all: Thing[], m: Measure, v: number): string {
  const s = standing(all, m, v), n = whole(s.of), who = m.who, top = s.above + 1, low = s.below + 1; if (s.of < 5) return ''
  if (s.same < 3 && top <= 20 && top <= s.of / 2) return top === 1 ? `${s.same > 1 ? 'shares first place as ' : ''}the ${m.top} of all ${n} ${who}` : `the ${ord(top)} ${m.top} of the ${n} ${who}`
  if (s.same < 3 && low <= 20) return low === 1 ? `the ${m.low} of all ${n} ${who}` : `the ${ord(low)} ${m.low} of the ${n} ${who}`
  const p = (s.below / s.of) * 100; return p >= 50 ? `${m.over} than ${Math.min(99, Math.floor(p))}% of the ${n} ${who}` : `${m.under} than ${Math.min(99, Math.floor((s.above / s.of) * 100))}% of the ${n} ${who}`
}
/** The nearest others by a measure, on a ratio scale. */
export function closest(t: Thing, all: Thing[], d: (r: Row) => number | null, n = 4): Thing[] {
  const best: [number, Thing][] = []
  for (const q of all) { if (q === t) continue; const v = d(q.row); if (v === null || !Number.isFinite(v) || (best.length === n && v >= best[n - 1][0])) continue; let i = best.length; while (i > 0 && best[i - 1][0] > v) i--; best.splice(i, 0, [v, q]); if (best.length > n) best.pop() }
  return best.map(q => q[1])
}
export const ref = (t: Thing): [string, string, string] => [t.kind, t.id, t.name]
const cache = new Map<string, Promise<any>>()
/** The browser's way to a data file. */
export const fetched: Get = f => { let p = cache.get(f); if (!p) { p = fetch(`./data/${f}`).then(r => { if (!r.ok) throw new Error('The data of the atlas could not be loaded'); return f.endsWith('.json') ? r.json() : f.endsWith('.bin') ? r.arrayBuffer() : r.text() }); p.catch(() => cache.delete(f)); cache.set(f, p) } return p }
/** Julian date as year and month, or as a day. */
export const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']
export function date(jd: number, day = false) { const d = new Date((jd - 2440587.5) * 864e5); return `${day ? `${d.getUTCDate()} ` : ''}${MONTHS[d.getUTCMonth()]} ${d.getUTCFullYear()}` }
export const yearOf = (jd: number) => 2000 + (jd - 2451545) / Y
