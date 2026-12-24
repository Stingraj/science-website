import fs from 'node:fs'
import { beforeAll, describe, expect, it, vi } from 'vitest'
import { KINDS } from '@/atlas'
import type { Get, PageText, Thing } from '@/atlas/types'
import * as print from '@/atlas/print'
import { search } from '@/atlas/ui/find'
import { FAME } from '@/atlas/ui/fame'
import { LABS } from '@/catalog'
import { constellation as signs } from './helpers/astro'

const dir = new URL('../../public/data/', import.meta.url).pathname
const get: Get = async f => { const b = fs.readFileSync(dir + f); return (f.endsWith('.json') ? JSON.parse(b.toString()) : f.endsWith('.bin') ? b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength) : b.toString()) as any }
const all = new Map<string, Thing[]>(), pages = new Map<string, PageText>(), key = (t: Thing) => `${t.kind}/${t.id}`
const words = (p: PageText) => [p.title, p.line, ...p.about, ...p.facts.flatMap(f => [f.label, f.value, f.note ?? '']), ...p.unknown, ...p.how, p.visit.text, ...p.near.map(n => n.why), ...p.film.shots.flatMap(s => [s.title, s.say]), p.film.yours.text]
const find = (k: string, id: string) => { const t = all.get(k)!.find(q => q.id === id); if (!t) throw new Error(`${k}/${id} is missing`); return { t, p: pages.get(key(t))! } }
const bad = (test: (t: Thing, p: PageText) => unknown) => { const out: string[] = []; for (const L of all.values()) for (const t of L) { const r = test(t, pages.get(key(t))!); if (r) out.push(`${key(t)}: ${r}`) } return out.slice(0, 12) }

beforeAll(async () => { for (const k of KINDS) { const t0 = performance.now(), L = await k.load(get); all.set(k.id, L); for (const t of L) pages.set(key(t), k.page(t, L)); if (process.env.TIMES) console.log(k.id, Math.round(performance.now() - t0), 'ms') } }, 240000)

describe('atlas: every page', () => {
  it('has more than 10 000 real objects, each with an address of its own', () => {
    const n = [...all.values()].reduce((a, L) => a + L.length, 0); expect(n).toBeGreaterThan(10000); expect(pages.size).toBe(n)
    expect(bad(t => !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(t.id) && 'address')).toEqual([])
    expect(Object.fromEntries([...all].map(([k, L]) => [k, L.length]))).toEqual({ planet: 8, moon: 460, asteroid: 5314, comet: 506, exoplanet: 5288, star: 427, constellation: 88, mission: 15, element: 118, nucleus: 3338, molecule: 12 })
  })
  it('contains no gap, no leftover of code and no broken sentence', () => {
    expect(bad((_t, p) => words(p).find(w => /undefined|NaN|\bnull\b|\bn\/a\b|Infinity|∞|\[object|\$\{|`/.test(w)))).toEqual([])
    expect(bad((_t, p) => [...p.about, p.line, ...p.film.shots.map(s => s.say)].find(w => !/^[A-Z0-9α-ω“(]/.test(w) || !/[.!?”]$/.test(w.trim()) || / {2}|\.\.|,,| ,| \.|,\.|:\.|\( /.test(w)))).toEqual([])
    expect(bad((_t, p) => p.facts.find(f => !f.value.trim() || !f.label.trim())?.label)).toEqual([])
    expect(bad((_t, p) => p.about.length < 3 && 'too short')).toEqual([])
  })
  it('uses plain wording: no "1 times", no doubled word, no straight apostrophe', () => {
    expect(bad((_t, p) => words(p).find(w => /(?<![\d.])1 times\b|\b(\w{2,}) \1\b(?! )|\bone (years|days|hours|minutes|moons|times)\b|(?<![\d.])1 (years|days|hours|minutes|seconds|kilometres)\b|\w'\w/i.test(w.replace(/\d[\d\u202f .]*1 (years|days)/g, ''))))).toEqual([])
  })
  it('points only at pages that exist', () => {
    expect(bad((t, p) => { for (const n of p.near) { if (!n.list.length) return `empty: ${n.why}`; for (const [k, id, name] of n.list) { const q = pages.get(`${k}/${id}`); if (!q) return `${k}/${id}`; if (q.title !== name && all.get(k)!.find(z => z.id === id)!.name !== name) return `name ${name}`; if (`${k}/${id}` === key(t)) return 'itself' } } return false })).toEqual([])
    const labs = new Set(LABS.map(l => l.id)); expect(bad((_t, p) => !labs.has(p.visit.lab) && p.visit.lab)).toEqual([])
  })
  it('names its sources and how the numbers were made', () => { expect(bad((_t, p) => (!p.src.length || !p.how.length || p.src.some(s => !/^https:\/\//.test(s.url ?? ''))) && 'source')).toEqual([]) })
  it('has a film of three to seven shots, and each reading it speaks of is one the scene knows', () => {
    const KNOW: Record<string, string[]> = { orbit: ['r', 'v', 'sun', 'd', 'turn', 'wide', 'lum', 'deep', 'pull'], star: ['mag', 'gone', 'sun', 'R'], nucleus: ['p', 'n', 'hill', 'per', 'time', 'left'], element: ['e', 'wide'] }
    expect(bad((_t, p) => (p.film.shots.length < 3 || p.film.shots.length > 7) && `${p.film.shots.length} shots`)).toEqual([])
    expect(bad((_t, p) => { const L = KNOW[p.film.lab]; return L && p.film.shots.flatMap(s => [...(s.show ?? []), ...[...s.say.matchAll(/\{(\w+)/g)].map(m => m[1])]).find(k => !L.includes(k)) })).toEqual([])
    expect(bad((_t, p) => p.film.shots.find(s => s.title.length > 60 || s.say.length > 330)?.title)).toEqual([])
  })
  it('gives every place among its kind as the data have it', () => {
    for (const k of KINDS) for (const [name, m] of Object.entries(k.measures)) { const L = all.get(k.id)!, v = L.map(t => m.of(t.row)).filter((x): x is number => typeof x === 'number' && Number.isFinite(x) && (!m.log || x > 0)); if (!v.length) continue; const best = L.filter(t => m.of(t.row) === Math.max(...v)); if (best.length > 1) continue; const said = [...pages].filter(([q]) => q.startsWith(k.id + '/')).filter(([, p]) => p.about.some(a => a.includes(`the ${m.top} of all ${v.length < 1e4 ? v.length : ''}`))).map(([q]) => q); expect(said.length, `${k.id} ${name}: ${said}`).toBeLessThanOrEqual(1); if (said.length) expect(said[0]).toBe(key(best[0])) }
  })
})

describe('atlas: worked out again by hand', () => {
  const says = (k: string, id: string, ...t: (string | RegExp)[]) => { const { p } = find(k, id), s = words(p).join('\n'); for (const q of t) expect(s).toMatch(q instanceof RegExp ? q : new RegExp(q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'))) }
  it('planets, moons and small bodies', () => {
    says('planet', 'earth', 'which gives us the seasons'); says('planet', 'jupiter', /11 times the width of Earth/); says('planet', 'venus', 'turns backwards')
    says('moon', 'moon', '27.3 days', 'known since before history'); says('moon', 'triton', 'backwards'); says('moon', 'ganymede', 'the largest of all'); says('moon', 'titan', 'orange haze')
    says('asteroid', '1-ceres', /939/); says('asteroid', '134340-pluto', '249 years'); says('asteroid', '99942-apophis', /2029/)
    says('comet', '1p-halley', /7[56](\.\d)? years/)
  })
  it('stars', () => {
    says('star', 'sirius', '8.6 light-years', /about 1\.7 times the width of the Sun/, 'Canis Major'); says('star', 'proxima-centauri', '4.23 light-years', 'red dwarf'); says('star', 'betelgeuse', 'a supergiant', 'Orion'); says('constellation', 'orion', 'Rigel', 'a hunter', 'January')
    const r = find('star', 'vega').t.row; expect(r.look.R).toBeGreaterThan(2); expect(r.look.R).toBeLessThan(3); expect(find('star', 'arcturus').t.row.look.R / 25.4).toBeCloseTo(1, 0)
    // The Sun from 10 parsecs has its absolute magnitude, 4.83; from Sirius (2.64 pc) it is 4.83 + 5 log10(0.264) = 1.94.
    says('star', 'sirius', 'star of magnitude 1.9')
  })
  it('constellations stand highest in the evening in the right month', () => { for (const [id, month] of Object.entries(signs)) expect(pages.get(`constellation/${id}`)!.about.join(' '), id).toContain(`in the evening in ${month}`) })
  it('atomic nuclei', () => {
    says('nucleus', 'iron-56', '91.8% of the iron', '8.79 MeV'); says('nucleus', 'nickel-62', 'the most tightly bound of all 3338 nuclei here'); says('nucleus', 'carbon-14', '5700 years', 'becomes nitrogen-14', '0.156 MeV'); says('nucleus', 'uranium-238', '4.46 billion years', 'becomes thorium-234', '4.27 MeV'); says('nucleus', 'lead-208', 'both magic numbers')
    // One gram of radium-226 defined the curie: 3.66e10 decays a second with today's half-life of 1600 years.
    says('nucleus', 'radium-226', /3\.[67] × 10¹⁰ nuclei decay every second/); says('nucleus', 'hydrogen-2', '2.225 MeV'); says('nucleus', 'oganesson-294', 'heaviest nucleus ever made')
    expect(find('nucleus', 'helium-4').t.row.B).toBeCloseTo(28.296, 2); expect(find('nucleus', 'iron-56').t.row.mass).toBeCloseTo(55.93494, 4)
  })
  it('elements', () => {
    says('element', 'iron', 'four shells: 2, 8, 14 and 2', '1538 °C', 'four kinds of atoms'); says('element', 'mercury', 'it is liquid'); says('element', 'tin', '232 °C'); says('element', 'sulfur', '115 °C'); says('element', 'selenium', '221 °C'); says('element', 'bromine', 'it is liquid'); says('element', 'osmium', /densest/); says('element', 'tungsten', '3414 °C'); says('element', 'gold', 'one kind of atom, gold-197', '1064 °C'); says('element', 'helium', 'never freezes')
    for (const t of all.get('element')!) expect((t.row.sh as number[]).reduce((a, b) => a + b, 0), t.name).toBe(t.row.z)
    const liquid = all.get('element')!.filter(t => pages.get(key(t))!.about.some(a => a.startsWith('In a normal room it is liquid'))).map(t => t.name); expect(liquid.sort()).toEqual(['Bromine', 'Mercury'])
  })
  it('repaired facts about nuclei', () => {
    const not = (k: string, id: string, q: RegExp) => expect(words(find(k, id).p).join('\n'), id).not.toMatch(q)
    says('nucleus', 'tellurium-128', /longest/i); for (const id of ['lead-204', 'tungsten-186']) says('nucleus', id, /stable|never been seen to decay/i); says('nucleus', 'californium-254', /split/i); says('nucleus', 'beryllium-6', /two protons/i); says('nucleus', 'xenon-136', /two (electrons|neutrons)|double/i); says('nucleus', 'curium-247', /helium|alpha/i)
    not('nucleus', 'uranium-238', /half of it splits/i)
  })
  it('repaired facts about planets of other stars', () => {
    const not = (id: string, q: RegExp) => expect(words(find('exoplanet', id).p).join('\n'), id).not.toMatch(q)
    says('exoplanet', 'toi-3540-b', 'a digit must have slipped'); not('toi-3540-b', /A world like Earth/); says('exoplanet', 'hd-164922-b', 'Its width has not been measured', 'an estimate from its mass'); not('hd-164922-b', /g\/cm³/); expect(find('exoplanet', 'hd-164922-b').t.size).toBeNull(); expect(find('exoplanet', 'hd-219134-b').t.size).toBeGreaterThan(1e7)
    says('exoplanet', 'toi-849-b', 'far too dense for a ball of gas'); says('exoplanet', 'wasp-43-b', 'squeezes its own gas'); says('exoplanet', 'kepler-1661-b', 'pair of stars'); says('exoplanet', 'psr-b1620-26-b', 'white dwarf', 'pair of stars'); says('exoplanet', 'dh-tau-b', 'the star DH Tau,'); not('dh-tau-b', /drift/); says('exoplanet', 'ogle-2016-blg-1928', 'may drift through space'); says('exoplanet', 'wd-1856-534-b', 'more than half of the light'); not('kepler-1654-b', /g\/cm³/); says('exoplanet', 'kmt-2021-blg-2478-b', 'the true one may be larger')
    for (const t of all.get('exoplanet')!) { const p = pages.get(key(t))!, s = words(p).join(' '); if (/Neither its year nor/.test(s)) continue; if (t.row.guess) expect(s, t.id).not.toMatch(/with a measured radius/); if (t.row.Ts !== null) expect(t.row.Ts > 2000 || t.row.Ms < 0.08, t.id).toBe(true) }
  })
  it('repaired facts about the sky', () => {
    const not = (k: string, id: string, q: RegExp) => expect(words(find(k, id).p).join('\n'), id).not.toMatch(q)
    not('star', 'bubup', /Wolf-Rayet/); says('star', 'mira', 'eleven months', '3000 K'); not('star', 'mira', /too faint for the naked eye, although/); says('star', 'capella', 'pair of yellow giants'); for (const id of ['guniibuu', 'monch', 'citala']) not('star', id, /is a giant/); for (const id of ['solaris', 'pincoya']) expect(find('star', id).t.size).toBeNull(); says('star', 'alnilam', '66 000 times')
    says('constellation', 'pegasus', 'borrowed from Andromeda'); says('constellation', 'pyxis', 'borrowed from Puppis'); not('constellation', 'orion', /borrowed/)
    expect(find('asteroid', '136199-eris').t.row.d).toBe(2326); says('asteroid', '134340-pluto', 'the largest of all', 'Eris is a little smaller but heavier'); says('asteroid', '136108-haumea', 'like an egg', '2322 × 1704 × 1026'); expect(find('asteroid', '4179-toutatis').t.row.d).toBeCloseTo(2.45, 2); expect(find('asteroid', '2063-bacchus').t.row.d).toBeCloseTo(0.665, 3); says('asteroid', '42355-typhon', 'comes nearer than that planet'); not('asteroid', '42355-typhon', /circles beyond Neptune/)
    for (const t of all.get('asteroid')!) if (words(pages.get(key(t))!).join(' ').includes('Its speed hardly changes')) expect(t.row.e, t.id).toBeLessThan(0.05)
    for (const id of ['26p-grigg-skjellerup', '21p-giacobini-zinner']) says('comet', id, 'What its core looks like from close by'); says('comet', '1p-halley', 'first sharp pictures'); says('comet', '3d-biela', 'break in two'); says('comet', '354p-linear', 'the orbit of an asteroid'); not('comet', '29p-schwassmann-wachmann', /races/)
    says('moon', 'pan', 'found in 1990'); says('moon', 'hippocamp', 'found in 2013'); says('moon', 'sycorax', 'against the direction in which the planets circle the Sun'); not('moon', 'styx', /do not quite fit/); says('moon', 'methone', 'Its size is not in the table'); not('moon', 'methone', /faint point/)
    says('mission', 'dawn', 'for the asteroid Vesta and the dwarf planet Ceres'); says('mission', 'parker-solar-probe', 'for the Sun, swinging past Venus'); not('mission', 'rosetta', /so far/); says('mission', 'voyager-1', 'the last part as JPL forecasts it'); says('planet', 'uranus', 'more than 90° means that it turns backwards')
  })
  it('missions and molecules', () => { says('mission', 'voyager-2', 'August 1989', '4620 km above the clouds'); says('mission', 'cassini', 'arrived at Saturn in July 2004'); says('mission', 'parker-solar-probe', 'seven times', 'the fastest of all 15'); says('molecule', 'haemoglobin', 'four chains with 574 amino acids'); says('molecule', 'nucleosome', /10 chains|ten chains/) })
})

describe('atlas: list for the map of sizes', () => {
  it('is up to date (run with UPDATE=1 to write it)', () => {
    const list = JSON.stringify({ about: 'Every object of the atlas: address, name, size as the logarithm (base ten) of its diameter in metres, and other names people search for. No size where the data have none.', kinds: Object.fromEntries([...all].map(([k, L]) => [k, L.map(t => { const q = t.size ? Math.round(Math.log10(t.size) * 1000) / 1000 : null; return t.aka ? [t.id, t.name, q, t.aka] : q === null ? [t.id, t.name] : [t.id, t.name, q] })])) }), f = dir + 'atlas/index.json'
    if (process.env.UPDATE) fs.writeFileSync(f, list); expect(fs.existsSync(f) && fs.readFileSync(f, 'utf8') === list, 'npm run atlas').toBe(true)
  })

  it('names every kind for menus and search (UPDATE=1 writes the list)', () => {
    const f = new URL('../../src/atlas/names.ts', import.meta.url).pathname, old = fs.readFileSync(f, 'utf8'), q = (s: string) => `'${s.replace(/'/g, "\\'")}'`, text = `${old.slice(0, old.indexOf(' = [\n'))} = [\n${KINDS.map(k => `  { id: ${q(k.id)}, one: ${q(k.one)}, many: ${q(k.many)}, dept: ${q(k.dept)}, color: ${q(k.color)}, n: ${all.get(k.id)!.length}, line: ${q(k.line)} },`).join('\n')}\n]\nexport const TOTAL = ATLAS.reduce((a, k) => a + k.n, 0)\n`
    if (process.env.UPDATE) fs.writeFileSync(f, text); expect(old === text || !!process.env.UPDATE, 'UPDATE=1 npx vitest run tests/unit/atlas.test.ts').toBe(true)
  })
})

describe('the way from the atlas into the laboratories', () => {
  it('sets only controls and values that exist', async () => {
    vi.stubGlobal('localStorage', { getItem: () => null, setItem() {}, removeItem() {} })
    const sets = new Map<string, Set<string>>(); for (const p of pages.values()) for (const [k, v] of Object.entries(p.visit.set ?? {})) { const L = `${p.visit.lab}|${k}`; (sets.get(L) ?? sets.set(L, new Set()).get(L)!).add(JSON.stringify(v)) } const out: string[] = []
    for (const [L, V] of sets) { const [id, k] = L.split('|'), x = (await LABS.find(l => l.id === id)!.load()).default, d = x.params?.find((q: any) => q.key === k); if (x.initial && k in x.initial) { if ([...V].some(j => typeof JSON.parse(j) !== typeof x.initial[k])) out.push(`${L} has another type`); continue } if (!d) { out.push(`${id} has no control ${k}`); continue } for (const j of V) { const v = JSON.parse(j); if (d.type === 'select' && !d.options.some((o: any) => o[0] === v)) out.push(`${L} has no choice ${j}`); if (d.type === 'range' && !(v >= d.min && v <= d.max)) out.push(`${L}: ${j} is outside ${d.min} to ${d.max}`); if (d.type === 'toggle' && typeof v !== 'boolean') out.push(`${L}: ${j}`) } }
    expect(out).toEqual([])
  })
})

describe('the printed pages', () => {
  const shell = '<!doctype html><html><head>\n<title>SCIENCE</title><meta name="description" content="x" /></head><body><div id="root"></div><noscript>x</noscript></body></html>'
  it('hold the whole text, safely written, for every object', () => {
    const plain = (h: string) => h.replace(/<[^>]*>/g, ' ').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&amp;/g, '&'), kinds = new Map(KINDS.map(k => [k.id, k]))
    expect(bad((t, p) => { const h = print.thing(kinds.get(t.kind)!, t, p), x = plain(h); for (const s of [p.title, p.line, ...p.about, ...p.unknown, ...p.how, ...p.facts.map(f => f.value)]) if (!x.includes(s)) return `lost: ${s.slice(0, 60)}`; return /undefined|NaN|\[object/.test(h) ? 'broken value' : '' })).toEqual([])
  })
  it('are put into the shell with their own title, address and base', () => {
    const h = print.dress(shell, { base: '../../', title: 'A & B', about: 'word '.repeat(90), body: '<main data-paper>$& $1</main>', at: 'atlas/x/a.html', site: 'https://example.org' })
    expect(h).toContain('<base href="../../" />'); expect(h.indexOf('<base')).toBeLessThan(h.indexOf('<title')); expect(h).toContain('<title>A &amp; B</title>'); expect(h).toContain('href="https://example.org/atlas/x/a.html"'); expect(h).toContain('$& $1</main>'); expect(/description" content="([^"]*)"/.exec(h)![1].length).toBeLessThanOrEqual(302); expect(() => print.dress('<html></html>', { base: './', title: '', about: '', body: '', at: '' })).toThrow()
  })
})

describe('search', () => {
  beforeAll(() => { vi.stubGlobal('fetch', async (u: string) => { const b = fs.readFileSync(dir + u.replace('./data/', '')); return { ok: true, json: async () => JSON.parse(b.toString()) } }) })
  it('finds what people type', async () => {
    const first = async (q: string) => { const h = (await search(q)).hits[0]; return h && `${h.kind}/${h.id}` }
    expect(await first('bootes')).toBe('constellation/bootes'); expect(await first('BOÖTES')).toBe('constellation/bootes'); expect(await first('halley')).toBe('comet/1p-halley'); expect(await first('67p')).toMatch(/^comet\/67p/); expect(await first('uranium 238')).toBe('nucleus/uranium-238'); expect(await first('io')).toBe('moon/io'); expect(await first('gold')).toBe('element/gold'); expect(await first('trappist 1e')).toBe('exoplanet/trappist-1-e'); expect(await first('voyager')).toBe('mission/voyager-1'); expect(await first('sirius')).toBe('star/sirius'); for (const [q, id] of Object.entries({ moon: 'moon/moon', 'the moon': 'moon/moon', iron: 'element/iron', uranium: 'element/uranium', helium: 'element/helium', Fe: 'element/iron', Au: 'element/gold', u238: 'nucleus/uranium-238', 'U-238': 'nucleus/uranium-238', c14: 'nucleus/carbon-14', aluminum: 'element/aluminium', hemoglobin: 'molecule/haemoglobin', deuterium: 'nucleus/hydrogen-2', tritium: 'nucleus/hydrogen-3', 'alpha centauri': 'star/rigil-kentaurus', 'big dipper': 'constellation/ursa-major', 'north star': 'star/polaris', 'southern cross': 'constellation/crux', mercury: 'planet/mercury', europa: 'moon/europa', encke: 'comet/2p-encke', hunter: 'constellation/orion', titan: 'moon/titan', dna: 'molecule/b-dna' })) expect(await first(q), q).toBe(id)
    expect((await search('qqqqzz')).n).toBe(0); expect((await search('  ')).n).toBe(0)
  })
})

it('every place named on the pages of the atlas exists', () => {
  for (const f of ['pages/Atlas.tsx', 'pages/Home.tsx']) { const s = fs.readFileSync(new URL(`../../src/${f}`, import.meta.url), 'utf8'), L = [...s.matchAll(/['/]((?:planet|moon|asteroid|comet|exoplanet|star|constellation|mission|element|nucleus|molecule)\/[a-z0-9-]+)'/g)].map(m => m[1]); expect(L.length).toBeGreaterThan(2); expect(L.filter(q => !pages.has(q)), f).toEqual([]) }
  for (const [k, L] of Object.entries(FAME)) for (const id of L) expect(pages.has(`${k}/${id}`), `${k}/${id}`).toBe(true)
})
