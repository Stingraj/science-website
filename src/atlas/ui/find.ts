import { ATLAS } from '@/atlas/names'
import { get } from '@/atlas/get'
import { FAME } from './fame'
import type { Index } from './SizeMap'
export interface Hit { kind: string; id: string; name: string; color: string; one: string }
/** Without accents, dashes and spaces, so that bootes finds Boötes and 67p finds the comet. */
export const plain = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/ø/g, 'o').replace(/ł/g, 'l').replace(/[^a-z0-9α-ω]+/g, ' ').trim()
let ready: Promise<{ index: Index; rows: { h: Hit; p: string; n: string; a: string[]; f: number }[] }> | null = null
const tightly = (s: string) => plain(s).replace(/ /g, '')
export const index = () => (ready ??= get<{ kinds: Index }>('atlas/index.json').then(j => ({ index: j.kinds, rows: ATLAS.flatMap(k => (j.kinds[k.id] ?? []).map(q => ({ h: { kind: k.id, id: q[0], name: q[1], color: k.color, one: k.one }, p: ` ${plain(q[1])} ${plain(q[0])} ${plain(k.one)}${q[3] ? ` ${plain(q[3])}` : ''}`, n: tightly(q[1].replace(/^The /, '')), a: [...(q[3]?.split('|') ?? []), ...(k.id === 'comet' ? [q[1].split('/')[1]] : [])].map(tightly), f: FAME[k.id]?.includes(q[0]) ? 1.5 : 0 }))) })).catch(e => { ready = null; throw e }))
/** Finds objects by name. The exact name or a nickname counts most, then whole words, beginnings and anything inside. Where several fit equally well, the best known comes first. */
export async function search(q: string, most = 40): Promise<{ hits: Hit[]; n: number }> {
  /* people leave out spaces and dashes: trappist 1e, uranium238 */
  const w = plain(q).split(' ').filter(Boolean); if (!w.length) return { hits: [], n: 0 }; const { rows } = await index(), out: { h: Hit; s: number }[] = [], whole = ` ${w.join(' ')} `, tight = w.join('').replace(/^the(?=.{3})/, '')
  for (const { h, p, n, a, f } of rows) { let s = 0; for (const v of w) { const i = p.indexOf(v); if (i < 0) { s = -1; break } s += p.includes(` ${v} `) || p.endsWith(` ${v}`) ? 3 : p.includes(` ${v}`) ? 2 : 0.5 } if (s < 0 && (tight.length < 4 || !p.replace(/ /g, '').includes(tight))) continue; if (n === tight) s += 6; else if (a.includes(tight)) s += 5; else if (p.startsWith(whole)) s += 1; out.push({ h, s: s + f - p.length / 400 }) }
  return { hits: out.sort((a, b) => b.s - a.s).slice(0, most).map(o => o.h), n: out.length }
}
