import list from './library.json'
import type { Part } from './types'

/** What the map, the search and the links need to know about a chapter. The texts themselves are loaded with the page. */
export interface Entry { id: string; n: number; part: string; title: string; line: string; needs: string[]; film: string; stand: 'tested' | 'open' | 'untested'; words: [string, string][] }
export interface PartEntry { id: string; title: string; line: string; chapters: Entry[] }
let n = 0
export const PARTS: PartEntry[] = (list as (Omit<PartEntry, 'chapters'> & { chapters: Omit<Entry, 'n' | 'part'>[] })[]).map(p => ({ ...p, chapters: p.chapters.map(c => ({ ...c, n: ++n, part: p.id })) }))
export const CHAPTERS: Entry[] = PARTS.flatMap(p => p.chapters)
const BY = new Map(CHAPTERS.map(c => [c.id, c]))
export const chapter = (id?: string) => (id === undefined ? undefined : BY.get(id))
export const partOf = (c: Entry) => PARTS.find(p => p.id === c.part)!
/** Everything one has to have understood before this chapter, in the order of the path. */
export function before(id: string): Entry[] { const S = new Set<string>(), go = (q: string) => { for (const k of BY.get(q)?.needs ?? []) if (!S.has(k)) { S.add(k); go(k) } }; go(id); return CHAPTERS.filter(c => S.has(c.id)) }
/** The chapters that rest directly on this one. */
export const leads = (id: string) => CHAPTERS.filter(c => c.needs.includes(id))
/** The chapters a film belongs to. */
export const taughtBy = (film: string) => CHAPTERS.filter(c => c.film === film)
export const STAND = { tested: 'Well tested', open: 'Partly open', untested: 'Not tested yet' }

const LOAD: Record<string, () => Promise<Part>> = {
  motion: () => import('./parts/motion').then(m => m.default), waves: () => import('./parts/crowds').then(m => m.default),
  fields: () => import('./parts/spacetime').then(m => m.light), spacetime: () => import('./parts/spacetime').then(m => m.spacetime),
  'quantum-begins': () => import('./parts/quantum').then(m => m.begin), 'quantum-rules': () => import('./parts/quantum').then(m => m.rules),
  'quantum-builds': () => import('./parts/builds').then(m => m.default), deepest: () => import('./parts/deepest').then(m => m.default), edge: () => import('./parts/edge').then(m => m.default),
}
/** The texts of all parts, in the order of the path. */
export const all = () => Promise.all(Object.values(LOAD).map(f => f()))
export const read = async (e: Entry) => (await LOAD[e.part]()).chapters.find(c => c.id === e.id)!
