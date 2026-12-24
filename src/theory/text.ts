import { address } from '@/router'
import { CHAPTERS, type Entry } from './index'

export { fill, say } from './say'
const safe = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), PLAIN = new Set(['unit', 'mass', 'force', 'energy', 'wave', 'heat', 'field', 'atom', 'speed', 'measurement'])
/** Links the first use of a word to the chapter that introduced it. Words everybody uses and the words this chapter explains itself stay plain, and no text gets more than seven links. */
export function gloss(t: string, here: Entry): string {
  const L = CHAPTERS.filter(c => c.n < here.n).flatMap(c => c.words.map(([w, d]) => ({ w, d, c }))).filter(q => !PLAIN.has(q.w) && !here.words.some(([w]) => w.includes(q.w)) /* the uncertainty relation is not the uncertainty of a ruler */).sort((a, b) => b.w.length - a.w.length), hold: string[] = [], keep = (s: string) => `\u0003${hold.push(s) - 1}\u0004`
  let s = t.replace(/\$\$[\s\S]+?\$\$|\$[^$\n]+\$|\[[^\]]*\]\([^)]*\)/g, keep), left = 7
  for (const [w] of [...here.words].sort((a, b) => b[0].length - a[0].length)) s = s.replace(new RegExp(`(?<![\\w-])${safe(w)}(s|es)?(?![\\w-])`, 'gi'), keep)
  for (const q of L) { if (!left) break; const r = new RegExp(`(?<![\\w-])${safe(q.w)}(s|es)?(?![\\w-])`, 'i'), m = r.exec(s); if (!m) continue; left--; s = s.slice(0, m.index) + keep(`[${m[0]}](${address(`/theory/${q.c.id}`)} "${q.d.replace(/"/g, '”')}")`) + s.slice(m.index + m[0].length) }
  return s.replace(/\u0003(\d+)\u0004/g, (_, i) => hold[+i])
}
