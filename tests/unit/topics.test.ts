import { readFileSync, writeFileSync, existsSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { DEPARTMENTS, LABS } from '@/catalog'
import { lasts, minutes, settings, type Topic } from '@/topics/types'
import research from '@/topics/research'
import classic from '@/topics/physics'
import foundations from '@/topics/foundations'
import space from '@/topics/space'
import computing from '@/topics/computing'

const physics: Topic[] = [...classic, ...foundations], parts: Record<string, Topic[]> = { research, physics, space, computing }, all = Object.values(parts).flat(), FILE = 'src/topics/library.json'
const index = DEPARTMENTS.flatMap(d => parts[d.id].map(t => ({ id: t.id, lab: t.lab, dept: d.id, title: t.title, line: t.line, level: t.level, mins: +minutes(t).toFixed(1), shots: t.shots.length })))
// `UPDATE=1 npx vitest run tests/unit/topics.test.ts` rewrites the library index after a topic changes.
if (process.env.UPDATE) writeFileSync(FILE, '[\n' + index.map(q => JSON.stringify(q)).join(',\n') + '\n]\n')

describe('the topics', () => {
  it('match the library index', () => { expect(JSON.parse(readFileSync(FILE, 'utf8'))).toEqual(index) })
  it('number one hundred and forty-three, each with its own name', () => { expect(all.length).toBe(143); expect(new Set(all.map(t => t.id)).size).toBe(143); expect(new Set(all.map(t => t.title)).size).toBe(143) })
  it.each(all.map(t => [t.id, t] as const))('%s is complete', (_id, t) => {
    const l = LABS.find(q => q.id === t.lab); expect(l?.kind, 'filmed in a laboratory with a 3D view').toBe('stage'); expect(parts[l!.dept]).toContain(t)
    expect(t.shots.length).toBeGreaterThanOrEqual(4); expect(t.shots.length).toBeLessThanOrEqual(7); expect(t.line.length).toBeLessThan(150); expect(t.title.length).toBeLessThan(48)
    for (const s of t.shots) { expect(s.say.length, s.title).toBeLessThan(345); expect(lasts(s)).toBeLessThan(40); if (s.cam?.dist !== undefined) expect(s.cam.dist).toBeGreaterThan(0); expect(Math.abs(s.cam?.el ?? 0)).toBeLessThan(90) }
    expect(t.shots.some(s => s.cam && (s.cam.az !== undefined || s.cam.dist !== undefined || s.cam.at !== undefined)), 'the camera moves').toBe(true)
    expect(t.deep.split(/\s+/).length, 'words in the longer explanation').toBeGreaterThan(110); expect(t.ask.a.length).toBeGreaterThanOrEqual(3); expect(t.ask.right).toBeLessThan(t.ask.a.length); expect(new Set(t.ask.a).size).toBe(t.ask.a.length)
    expect(t.yours.keys.length).toBeGreaterThan(0); expect(t.src.length).toBeGreaterThan(0); for (const s of t.src) if (s.url) expect(s.url).toMatch(/^https:\/\//)
    for (const a of t.also ?? []) expect(all.some(q => q.id === a), `suggests ${a}`).toBe(true)
    expect(existsSync(`public/shots/topics/${t.id}.webp`), 'has a still').toBe(true)
  })
  it('adds up settings shot by shot', () => { const t = { set: { a: 1 }, shots: [{ title: '', say: '', ramp: { b: [0, 5] } }, { title: '', say: '', set: { a: 2 } }] } as unknown as Topic; expect(settings(t, { c: 9 }, 0)).toEqual({ c: 9, a: 1, b: 0 }); expect(settings(t, { c: 9 }, 1)).toEqual({ c: 9, a: 2, b: 5 }) })
})
