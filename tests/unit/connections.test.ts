import { existsSync, readFileSync, writeFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { LABS } from '@/catalog'
import { CONNECTIONS } from '@/connections'
import { agrees, numbersIn, read } from '@/connections/numbers'
import { SOURCES } from '@/connections/sources'
import { S as THEORY } from '@/theory/sources'
import { THEMES, length, script, wording, type Connection } from '@/connections/types'
import { TOPICS } from '@/topics'
import { crossing, lasts, legAt, legsOf, settings, until } from '@/topics/types'

const parts = import.meta.glob<{ default: Connection[] }>('../../src/connections/parts/*.ts', { eager: true }), order = THEMES.map(t => t[0] as string)
const all = Object.entries(parts).sort((a, b) => order.indexOf(a[0].split('/').at(-1)!.slice(0, -3)) - order.indexOf(b[0].split('/').at(-1)!.slice(0, -3))).flatMap(([f, m]) => m.default.map(c => ({ c, file: f.split('/').at(-1)!.slice(0, -3) }))), films = all.map(q => q.c)
/* The short list that the pages load first. Written with UPDATE=1. */
const list = films.map(c => ({ id: c.id, theme: c.theme, title: c.title, line: c.line, thread: c.thread, level: c.level, mins: +length(c).toFixed(1), shots: c.acts.reduce((a, q) => a + q.shots.length, 0), labs: c.acts.map(a => a.lab), from: legsOf(script(c)).map(l => l.from) }))
if (process.env.UPDATE) writeFileSync('src/connections/library.json', '[\n' + list.map(q => JSON.stringify(q)).join(',\n') + '\n]\n')

describe('connections', () => {
  it('stand in the short list exactly as written', () => { expect(process.env.UPDATE ? list : CONNECTIONS).toEqual(list) })
  it('have ids and titles of their own', () => { expect(new Set(films.map(c => c.id)).size).toBe(films.length); expect(new Set(films.map(c => c.title)).size).toBe(films.length); for (const c of films) expect(TOPICS.some(t => t.id === c.id), c.id).toBe(false) })
  it('each connect a set of laboratories that no other film connects', () => { const seen = new Map<string, string>(); for (const c of films) { const k = c.acts.map(a => a.lab).sort().join(); expect(seen.get(k), `${c.id} and ${seen.get(k)}`).toBeUndefined(); seen.set(k, c.id) } })
  it.each(all.map(q => [q.c.id, q] as const))('%s is complete', (_, { c, file }) => {
    expect(file).toBe(c.theme); const shots = c.acts.flatMap(a => a.shots), labs = c.acts.map(a => a.lab), bad: string[] = []
    if (!/^[a-z0-9-]+$/.test(c.id)) bad.push('id'); if (c.title.length > 48) bad.push('title too long'); if (c.line.length > 150) bad.push('line too long ' + c.line.length); if (c.thread.length > 190) bad.push('thread too long ' + c.thread.length)
    if (labs.length < 2 || labs.length > 5) bad.push('acts'); if (new Set(labs).size !== labs.length) bad.push('a laboratory twice'); for (const l of labs) if (LABS.find(q => q.id === l)?.kind !== 'stage') bad.push('cannot be filmed: ' + l)
    if (shots.length < 4 || shots.length > 9) bad.push('shots ' + shots.length)
    c.acts.forEach((a, i) => { if (i ? !a.over || a.over.length > 260 : a.over) bad.push('crossing into ' + a.lab); if (!a.here || a.here.length > 110) bad.push('here ' + a.lab) })
    for (const s of shots) { if (s.say.length > 345) bad.push('too long: ' + s.title); if (lasts(s) > 40) bad.push('lasts too long: ' + s.title); if (typeof s.holds !== 'function') bad.push('no claim: ' + s.title) }
    const words = c.deep.replace(/\$[^$]*\$/g, ' x ').split(/\s+/).length; if (words < 110) bad.push('longer text has only ' + words + ' words')
    if (c.ask.a.length < 3 || !c.ask.a[c.ask.right]) bad.push('question'); if (!c.src.length || c.src.some(k => !SOURCES[k])) bad.push('sources'); if (new Set(c.src).size !== c.src.length) bad.push('source twice'); if (!c.yours.keys.length) bad.push('your turn')
    for (const id of c.also ?? []) if (!TOPICS.some(t => t.id === id)) bad.push('no such film: ' + id)
    expect(bad).toEqual([])
  })
  it.each(films.map(c => [c.id, c] as const))('every number in %s has an origin', (_, c) => {
    const texts = wording(c), bad: string[] = [], used = new Set<string>()
    for (const t of texts) { const cover = c.sums.flatMap(([q]) => { const out: [number, number][] = []; for (let i = t.indexOf(q); i >= 0; i = t.indexOf(q, i + 1)) { out.push([i, i + q.length]); used.add(q) } return out }); for (const n of numbersIn(t)) if (!cover.some(([a, b]) => a <= n.at && n.at + n.text.length <= b)) bad.push(`no origin: “${t.slice(Math.max(0, n.at - 24), n.at + n.text.length + 16)}”`) }
    for (const [q, from] of c.sums) { if (!used.has(q)) bad.push(`not in the text: “${q}”`); if (typeof from === 'number') { if (!agrees(q, from)) bad.push(`“${q}” is not ${from}`) } else if (!c.src.includes(from)) bad.push(`source of “${q}” is not listed: ${from}`) }
    expect(bad).toEqual([])
  })
  it('use plain words', () => { const bad = films.flatMap(c => wording(c).flatMap(t => [/[→·—]/, /'\w/, /\b(delve|tapestry|testament|unlock|journey)\b/i, /\s{2}\S/].filter(r => r.test(t.replace(/\s+/g, ' '))).map(r => `${c.id}: ${r} ${t.slice(0, 60)}`))); expect(bad).toEqual([]) })
  it('have a picture of every laboratory', () => { expect(films.flatMap(c => c.acts.map((_, i) => `public/shots/connections/${c.id}.${i + 1}.webp`)).filter(f => !existsSync(f))).toEqual([]) })
  it('name no source that already exists in the theory', () => { const own = [...readFileSync('src/connections/sources.ts', 'utf8').matchAll(/^  (\w+): [dw]\(/gm)].map(m => m[1]); expect(own.length).toBeGreaterThan(50); expect(own.filter((k, i) => k in THEORY || own.indexOf(k) !== i)).toEqual([]) })
  it('keep time over the crossings', () => {
    const t = script(films[0]), L = legsOf(t); expect(L[0].from).toBe(0); expect(legAt(t, L[1].from - 1)).toBe(0); expect(legAt(t, L[1].from)).toBe(1)
    expect(until(t, L[1].from)).toBeCloseTo(t.shots.slice(0, L[1].from).reduce((a, s) => a + lasts(s), 0) + crossing(L[1]), 6); expect(until(t)).toBeCloseTo(length(films[0]) * 60, 6)
  })
  it('do not carry settings from one laboratory into the next', () => { const t = { ...script(films[0]), legs: [{ from: 0, lab: 'a', set: { x: 1 } }, { from: 1, lab: 'b', set: { y: 2 } }], shots: [{ title: '', say: '', set: { x: 5 } }, { title: '', say: '', set: { z: 3 } }] }; expect(settings(t, { q: 0 }, 1)).toEqual({ q: 0, y: 2, z: 3 }) })
})

describe('the check of the numbers', () => {
  it.each([['forty-five thousand', 45e3], ['twenty-one million', 21e6], ['ninety percent', 90], ['two and a half million', 2.5e6], ['a quarter of a million', 0.25e6], ['a hundred thousand', 1e5], ['a ten-thousandth', 1e-4], ['two dozen', 24], ['a dozen', 12], ['two thirds', 2 / 3], ['nine tenths', 0.9], ['5 kilometres', 5], ['one percent', 1], ['3.2 × 10⁵', 3.2e5], ['1,453', 1453], ['tens of thousands', 1e4]] as [string, number][])('reads “%s”', (t, v) => { const f = numbersIn(`There are ${t} of them.`); expect(f).toHaveLength(1); expect(f[0].value / v).toBeCloseTo(1, 9) })
  it.each(['iron-56', 'in 3 places', 'one of them', 'the two sides'])('leaves “%s” alone', t => expect(numbersIn(`Look at ${t} here.`)).toEqual([]))
  it.each([['about 100 metres', 110], ['a thousand times', 1100], ['more than ten thousand', 13513], ['several hundred', 700], ['hundreds of years', 640], ['almost nine', 8.75], ['less than a ten-thousandth', 6e-5], ['two thirds', 0.68], ['a million', 0.93e6], ['about a third', 0.32], ['two and a half million', 2.52e6]] as [string, number][])('lets “%s” stand for %f', (t, v) => expect(agrees(t, v)).toBe(true))
  it.each([['100 metres', 149], ['a thousand times', 1499], ['a thousand times', 510], ['several hundred', 99e3], ['hundreds of years', 1200], ['more than ten thousand', 9e3], ['almost nine', 9.4], ['two and a half million', 3e6], ['a quarter of a million', 1e6], ['two thirds', 0.75], ['3,600 is 60 times 60', 3600], ['a million steps a thousand', 1e6], ['no number at all', 1]] as [string, number][])('does not let “%s” stand for %f', (t, v) => expect(agrees(t, v)).toBe(false))
  it.each([['the shift is $z = 14.44$ here', '14.44'], ['with $r_2 \\approx 35$ centimetres', '35 centimetres'], ['that is $8.5\\cdot 10^{28}$ of them', '8.5 × 10²⁸'], ['$N_A \\approx 6 \\cdot 10^{23}$', '6 × 10²³'], ['to one part in $10^{16}$', '10¹⁶'], ['about $1/137$', '137']])('hears the value in “%s”', (t, v) => { expect(read(t)).toContain(v); expect(numbersIn(read(t)).length).toBeGreaterThan(0) })
})
