import { existsSync, readFileSync, writeFileSync } from 'node:fs'
import katex from 'katex'
import { describe, expect, it } from 'vitest'
import motion from '@/theory/parts/motion'
import crowds from '@/theory/parts/crowds'
import { light, spacetime } from '@/theory/parts/spacetime'
import { begin, rules } from '@/theory/parts/quantum'
import builds from '@/theory/parts/builds'
import deepest from '@/theory/parts/deepest'
import edge from '@/theory/parts/edge'
import type { Chapter, Part } from '@/theory/types'
import { fill, say } from '@/theory/say'
import { KNOWN } from './helpers/theory-known'

const parts: Part[] = [motion, crowds, light, spacetime, begin, rules, builds, deepest, edge], all = parts.flatMap(p => p.chapters), at = new Map(all.map((c, i) => [c.id, i])), FILE = 'src/theory/library.json', films = new Map((JSON.parse(readFileSync('src/topics/library.json', 'utf8')) as { id: string; shots: number }[]).map(f => [f.id, f]))
// `UPDATE=1 npx vitest run tests/unit/theory.test.ts` rewrites the index after a chapter changes.
const index = parts.map(p => ({ id: p.id, title: p.title, line: p.line, chapters: p.chapters.map(c => ({ id: c.id, title: c.title, line: c.line, needs: c.needs, film: c.film, stand: c.stand, words: c.words })) }))
if (process.env.UPDATE) writeFileSync(FILE, `[\n${index.map(p => `{"id":${JSON.stringify(p.id)},"title":${JSON.stringify(p.title)},"line":${JSON.stringify(p.line)},"chapters":[\n${p.chapters.map(c => JSON.stringify(c)).join(',\n')}\n]}`).join(',\n')}\n]\n`)
const plain = (s: string) => s.replace(/\$\$?[^$]*\$\$?/g, ' x ').replace(/[*#_]/g, ''), words = (s: string) => plain(s).split(/\s+/).filter(Boolean).length
const below = (c: Chapter) => { const S = new Set<string>(), go = (q: Chapter) => q.needs.forEach(k => { if (!S.has(k)) { S.add(k); go(all[at.get(k)!]) } }); go(c); return S }

describe('the path of theory', () => {
  it('has an index that matches its chapters', () => expect(JSON.parse(readFileSync(FILE, 'utf8'))).toEqual(index))
  it('has 72 chapters in nine parts, each with its own name and address', () => { expect(parts).toHaveLength(9); expect(all).toHaveLength(72); for (const f of ['id', 'title', 'line'] as const) expect(new Set(all.map(c => c[f])).size).toBe(72); for (const c of all) expect(c.id).toMatch(/^[a-z0-9-]+$/); expect(new Set(parts.map(p => p.id)).size).toBe(9) })
  it('never asks for something that comes later', () => { for (const c of all) for (const k of c.needs) { expect(at.has(k), `${c.id} needs ${k}`).toBe(true); expect(at.get(k)!, `${c.id} needs ${k}`).toBeLessThan(at.get(c.id)!) } })
  it('has a single beginning, and every chapter but the last leads on', () => { expect(all.filter(c => !c.needs.length).map(c => c.id)).toEqual(['measuring']); const used = new Set(all.flatMap(c => c.needs)); expect(all.filter(c => !used.has(c.id)).map(c => c.id)).toEqual(expect.arrayContaining(['open'])) })
  it('explains a word only once, and before it is used in the easy text', () => {
    const def = new Map<string, Chapter>(); for (const c of all) for (const [w, d] of c.words) { expect(def.has(w), `${w} is explained twice`).toBe(false); def.set(w, c); expect(d.length, w).toBeGreaterThan(14); expect(d, w).toMatch(/\.$/) }
    const early: string[] = [], everyday = ['wave', 'gravity', 'measurement', 'action', 'vacuum'] /* also words of every day: a wave in the sea, a vacuum cleaner, action at a distance */; for (const [w, d] of def) { if (everyday.includes(w)) continue; const r = new RegExp(`(?<![\\w-])${w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}s?(?![\\w-])`, 'i'); for (const c of all) if (at.get(c.id)! < at.get(d.id)! && r.test(plain(c.see))) early.push(`${c.id} says "${w}", explained in ${d.id}`) }
    expect(early).toEqual([])
  })
  it('gives every worked example a value known from elsewhere', () => expect(Object.keys(KNOWN).sort()).toEqual(all.map(c => c.id).sort()))
})
describe.each(all.map(c => [c.id, c] as const))('%s', (_id, c) => {
  it('is complete, in three depths', () => {
    expect(c.title.length).toBeLessThan(48); expect(c.line.length).toBeLessThan(150); const n = words(c.see); expect(n).toBeGreaterThan(105); expect(n).toBeLessThan(330); expect(words(c.maths)).toBeGreaterThan(55); expect(c.num.say.length).toBeGreaterThan(20)
    expect(c.how.length).toBeGreaterThan(40); expect(c.limits.length).toBeGreaterThan(30); expect(c.ask.a.length).toBeGreaterThanOrEqual(3); expect(new Set(c.ask.a).size).toBe(c.ask.a.length); expect(c.ask.right).toBeLessThan(c.ask.a.length); expect(c.src.length).toBeGreaterThan(0)
    for (const s of c.src) expect(s?.url, c.id).toMatch(/^https:\/\//); for (const k of below(c)) expect(at.has(k)).toBe(true)
  })
  it('has a film, opened at a shot that exists', () => { const f = films.get(c.film); expect(f, c.film).toBeTruthy(); expect(c.at ?? 0).toBeLessThan(f!.shots); expect(existsSync(`public/shots/topics/${c.film}.webp`)).toBe(true) })
  it('has formulas that can be set', () => { for (const t of [c.see, c.num.say, fill(c.num.work, c.num.v()), c.maths, c.how, c.limits, c.ask.why, `$$${c.num.eq}$$`]) { const M = [...t.matchAll(/\$\$([\s\S]+?)\$\$/g), ...t.replace(/\$\$[\s\S]+?\$\$/g, '').matchAll(/\$([^$\n]+?)\$/g)]; for (const m of M) expect(() => katex.renderToString(m[1], { throwOnError: true, strict: false }), m[1]).not.toThrow(); expect(t.replace(/\$\$[\s\S]+?\$\$/g, '').replace(/(?<![\\\w])\$[^$\n]+?\$(?!\d)/g, ''), 'every formula is recognised by the page').not.toContain('$') } })
  it('works its example out correctly', () => {
    expect([...c.num.work.replace(/\$\$[\s\S]+?\$\$/g, m => m.replace(/\$/g, '¤')).matchAll(/\$[^$\n]+\$|¤¤[^¤]+¤¤/g)].filter(m => /\{[a-z]\w*:\d\}/i.test(m[0])).map(m => m[0]), 'no computed number inside a formula').toEqual([])
    const v = c.num.v(), want = KNOWN[c.id]; expect(Object.keys(want).sort(), 'every value is checked').toEqual(Object.keys(v).sort()); for (const [k, [x, tol]] of Object.entries(want)) if (x === 0) expect(v[k]).toBe(0); else expect(Math.abs(v[k] / x - 1), `${c.id}.${k} is ${v[k]}, known: ${x}`).toBeLessThanOrEqual(tol)
    const used = new Set([...c.num.work.matchAll(/\{([a-z]\w*):\d\}/gi)].map(m => m[1])); expect([...used].sort()).toEqual(Object.keys(v).sort()); expect(fill(c.num.work, v)).not.toMatch(/[{]\w+:|unknown|NaN/)
  })
  it('keeps to plain typography', () => { const t = [c.title, c.line, c.see, c.num.say, c.num.work, c.maths, c.how, c.limits, c.ask.q, c.ask.why, ...c.ask.a, ...c.words.flat()].join('\n').replace(/\$\$?[^$]*\$\$?/g, 'x'); expect(t).not.toMatch(/\w'\w|→|·(?! 0)(?<!\d ·)/); expect(t).not.toMatch(/ {2,}\S/); expect(t).not.toMatch(/\bvery very\b/) })
})
describe('numbers in sentences', () => { it('are short, and use powers of ten only where they must', () => { expect(say(8.200001, 3)).toBe('8.2'); expect(say(299792458, 4)).toBe('$2.998\\times10^{8}$'); expect(say(1107.03, 4)).toBe('1,107'); expect(say(0, 1)).toBe('0'); expect(say(1e30, 2)).toBe('$10^{30}$'); expect(say(0.0125, 2)).toBe('0.013'); expect(say(-3.14159, 3)).toBe('−3.14') }) })
