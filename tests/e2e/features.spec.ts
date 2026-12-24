import { expect, got, link, ready, state, test } from './help'
import { NodeIO, type Document } from '@gltf-transform/core'
import { unzipSync } from 'fflate'
import { CHALLENGES } from '../../src/content'

const glb = (b: Buffer): Promise<Document> => new NodeIO().readBinary(new Uint8Array(b))
const png = (b: Buffer) => { expect(b.subarray(1, 4).toString()).toBe('PNG'); return [b.readUInt32BE(16), b.readUInt32BE(20)] }

test.describe('leaving with files', () => {
  test('picture, data, model and print file', async ({ page }) => {
    test.slow(); await page.goto('/#/lab/gravity'); await ready(page); await page.waitForTimeout(1500)
    const menu = async (m: string, i: string) => { await page.getByRole('button', { name: m, exact: true }).click(); return got(page, () => page.getByRole('button', { name: i, exact: true }).click()) }
    expect(png((await menu('Capture', 'Image, 3840 px wide (PNG)')).data)[0]).toBe(3840)
    const csv = (await menu('Export', 'Graph data (CSV)')).data.toString().trim().split('\n'); expect(csv.length).toBeGreaterThan(10); expect(csv[1].split(',').every(v => v === '' || Number.isFinite(+v))).toBe(true)
    const run = JSON.parse((await menu('Export', 'Run with method (JSON)')).data.toString()); expect(run.format).toBe('science-run'); expect(run.method.limitations.length).toBeGreaterThan(0)
    expect((await glb((await menu('Export', '3D model (GLB)')).data)).getRoot().listMeshes().length).toBeGreaterThan(0)
    const stl = (await menu('Export', '3D model for printing (STL)')).data; expect(stl.length).toBe(84 + 50 * stl.readUInt32LE(80))
  })
  test('animated model', async ({ page }) => {
    test.slow(); await page.goto('/#/lab/gravity'); await ready(page); await page.getByRole('button', { name: 'Export', exact: true }).click(); const f = await got(page, () => page.getByRole('button', { name: 'Animated 3D scene, 6 s (GLB)' }).click())
    const d = await glb(f.data), a = d.getRoot().listAnimations(); expect(a).toHaveLength(1); const s = a[0].listSamplers()[0], t = s.getInput()!; expect(t.getCount()).toBe(180); expect(t.getMax([])[0]).toBeCloseTo(179 / 30, 3)
    const pos = a[0].listChannels().find(c => c.getTargetPath() === 'translation')!.getSampler()!.getOutput()!, p0 = pos.getElement(0, []), p1 = pos.getElement(90, []); expect(Math.hypot(...p0.map((v, i) => v - p1[i]))).toBeGreaterThan(0.01)
  })
  test('image sequence', async ({ page }) => {
    test.setTimeout(240_000); await page.goto('/#/lab/pendulum'); await ready(page); await page.getByRole('button', { name: 'Capture', exact: true }).click()
    const [d] = await Promise.all([page.waitForEvent('download', { timeout: 230_000 }), page.getByRole('button', { name: /Image sequence/ }).click()]), z = unzipSync(new Uint8Array(await (await import('node:fs/promises')).readFile(await d.path()))), names = Object.keys(z).filter(n => n.endsWith('.png'))
    expect(names).toHaveLength(150); expect(png(Buffer.from(z[names[0]]))[0]).toBe(1920); expect(Buffer.from(z[names[0]]).equals(Buffer.from(z[names[80]]))).toBe(false); expect(Object.keys(z)).toContain('README.json')
  })
  test('video of the view', async ({ page }) => {
    await page.goto('/#/lab/pendulum'); await ready(page); await page.getByRole('button', { name: 'Capture', exact: true }).click(); await page.getByRole('button', { name: 'Record video of the view' }).click(); await page.waitForTimeout(2500); await page.getByRole('button', { name: 'Recording', exact: true }).click()
    const f = await got(page, () => page.getByRole('button', { name: 'Stop and save video' }).click()); expect(f.data.length).toBeGreaterThan(5000); expect(f.name).toMatch(/\.(webm|mp4)$/)
  })
})

test('a shared link reproduces the setup, and a damaged one says so', async ({ page }) => {
  const p = { ball: 'cannon', v: 88, a: 33, h: 12, world: 'mars', drag: true, wind: 4, keep: false }; await page.goto(link('projectile', p)); await ready(page); expect((await state(page)).p).toMatchObject(p)
  await page.getByRole('button', { name: 'Share' }).click(); const u = await page.evaluate(() => navigator.clipboard.readText()); await page.goto('/#/'); await page.goto(u); await ready(page); expect((await state(page)).p).toMatchObject(p)
  await page.goto('/#/lab/projectile?s=broken'); await ready(page); await expect(page.locator('.toast.error')).toContainText('could not be read')
})
test('settings outside the allowed range are corrected', async ({ page }) => { await page.goto(link('projectile', { v: 1e9, world: 'narnia', a: 'x' })); await ready(page); const { p } = await state(page); expect(p.v).toBe(300); expect(p.world).toBe('earth'); expect(p.a).toBeGreaterThanOrEqual(0) })

test('time can be stopped, stepped and started again', async ({ page }) => {
  await page.goto('/#/lab/pendulum'); await ready(page); const clock = page.locator('.transport .clock'); await page.getByRole('button', { name: 'Pause' }).click(); await page.waitForTimeout(400); const a = await clock.textContent(); await page.waitForTimeout(900); expect(await clock.textContent()).toBe(a)
  await page.getByRole('button', { name: 'Play' }).click(); await expect(clock).not.toHaveText(a!)
})

test('homepage: the journey through scale answers keys and clicks', async ({ page }) => {
  test.slow(); await page.emulateMedia({ reducedMotion: 'reduce' }); await page.goto('/'); await expect(page.getByRole('heading', { level: 1 })).toContainText('Explore everything'); const ruler = page.locator('.hero-scale').getByRole('slider'); await ruler.focus(); const before = await ruler.getAttribute('aria-valuetext'); for (let i = 0; i < 6; i++) await page.keyboard.press('ArrowRight'); await expect.poll(() => ruler.getAttribute('aria-valuetext')).not.toBe(before)
  await expect(page.locator('.gates a')).toHaveCount(4); await expect(page.locator('.far li')).toHaveCount(7); for (const i of await page.locator('main img').all()) { await i.scrollIntoViewIfNeeded(); await expect.poll(() => i.evaluate(e => (e as HTMLImageElement).naturalWidth), { message: (await i.getAttribute('src')) ?? '' }).toBeGreaterThan(0) }
})
test('every link on the site leads somewhere', async ({ page }) => {
  test.slow(); const seen = new Set<string>(), queue = ['#/', '#/dept/research', '#/dept/physics', '#/dept/space', '#/dept/computing', '#/learn', '#/workspace', '#/compare', '#/about', '#/about/status', '#/about/credits', '#/about/plans', '#/about/connect']
  const ids = new Set((await import('node:fs')).readFileSync('src/catalog.ts', 'utf8').match(/L\('\w+', '[^']*', '(\w+)'/g)!.map(m => m.match(/'(\w+)'$/)![1]))
  for (const h of queue) { await page.goto(`/${h}`); await expect(page.locator('main h1').first()).toBeAttached(); await expect(page.locator('main')).not.toContainText('no page at this address'); for (const a of await page.locator('a[href^="#/"]').evaluateAll(q => q.map(e => e.getAttribute('href')!))) seen.add(a) }
  for (const h of seen) { const [, k, id] = h.split('?')[0].split('/'); if (k === 'lab') expect(ids.has(id), h).toBe(true); else expect(['', 'dept', 'topics', 'topic', 'learn', 'workspace', 'compare', 'about']).toContain(k ?? '') }
})
test('find opens with the keyboard and goes to a laboratory', async ({ page }) => { await page.goto('/#/learn'); await expect(page.locator('main h1')).toBeVisible(); await page.keyboard.press('Control+k'); await page.keyboard.type('black hole'); await page.keyboard.press('Enter'); await expect(page).toHaveURL(/lab\/blackhole/) })

test('another page can hold and drive a laboratory', async ({ page }) => {
  test.slow(); await page.goto('/embed-demo.html'); await expect(page.locator('#reads div').first()).toBeVisible({ timeout: 60_000 })
  const r = await page.evaluate(async () => { const lab = (window as any).lab, about = await lab.describe(); await lab.pause(); await lab.reset(); await lab.set({ m1: 3 }); const a = await lab.get(), b = await lab.step({ frames: 30 }), pic = await lab.image({ width: 800 }), mod = await lab.model({ format: 'glb' }), anim = await lab.animation({ frames: 20, fps: 30 }), s = await lab.series(); let refused = ''; try { await lab.preset('nothing') } catch (e) { refused = (e as Error).message } return { lab: about.lab, n: about.params.length, m1: a.params.m1, t: [a.time, b.time], pic: pic.size, mod: mod.size, anim: anim.size, s: s.length, refused } })
  expect(r).toMatchObject({ lab: 'gravity', m1: 3 }); expect(r.t[0]).not.toBe(r.t[1]); expect(r.pic).toBeGreaterThan(2000); expect(r.mod).toBeGreaterThan(1000); expect(r.anim).toBeGreaterThan(1000); expect(r.s).toBeGreaterThan(0); expect(r.refused).toContain('no starting point')
})
test('an embedded laboratory ignores windows that are not its parent', async ({ page }) => {
  await page.goto('/#/embed/lab/gravity?play=0'); await expect(page.locator('canvas')).toBeVisible(); await page.waitForFunction(() => (window as any).__lab); const m = await page.evaluate(async () => { const v = (window as any).__lab.state.p.m1; window.postMessage({ science: 1, id: 1, do: 'set', params: { m1: 7 } }, '*'); await new Promise(r => setTimeout(r, 400)); return [v, (window as any).__lab.state.p.m1] }); expect(m[0]).toBe(m[1])
})

test('spreadsheets: import, clean without touching the original, export', async ({ page }) => {
  await page.goto('/#/lab/data'); await ready(page); await page.locator('input[type=file]').first().setInputFiles({ name: 'speeds.csv', mimeType: 'text/csv', buffer: Buffer.from('car,speed,distance\na,10,5\nb,20,21\nc,30,44\nd,,60\ne,50,125\n') }); const body = page.locator('.page-body'); await expect(body).toContainText('speeds'); await page.getByRole('tab', { name: 'Table' }).click()
  await expect(page.getByLabel('Data table').locator('tbody tr')).toHaveCount(5); await page.getByRole('button', { name: 'Apply' }).click(); await expect(page.getByLabel('Data table').locator('tbody tr')).toHaveCount(4)
  await page.getByLabel('Do this').selectOption('derive'); await page.getByLabel('Name', { exact: true }).fill('ratio'); await page.getByLabel('Formula').fill('distance / speed'); await page.getByRole('button', { name: 'Apply' }).click()
  await page.getByRole('button', { name: 'Export', exact: true }).click(); const out = (await got(page, () => page.getByRole('button', { name: 'Cleaned table (CSV)' }).click())).data.toString().trim().split(/\r?\n/); expect(out[0]).toBe('car,speed,distance,ratio'); expect(out).toHaveLength(5); expect(+out[1].split(',')[3]).toBeCloseTo(0.5)
  await page.getByRole('button', { name: /^Undo/ }).first().click(); await expect(page.getByLabel('Data table').locator('tbody tr')).toHaveCount(5)
})
test('a molecule file opens, and a wrong one is refused', async ({ page }) => {
  await page.goto('/#/lab/molecule'); await ready(page); const mol = '\n  test\n\n  3  2  0  0  0  0  0  0  0  0999 V2000\n    0.0000    0.0000    0.1173 O   0  0\n    0.0000    0.7572   -0.4692 H   0  0\n    0.0000   -0.7572   -0.4692 H   0  0\n  1  2  1  0\n  1  3  1  0\nM  END\n'
  const f = page.locator('input[type=file]').first(); await f.setInputFiles({ name: 'water.mol', mimeType: 'chemical/x-mdl-molfile', buffer: Buffer.from(mol) }); await expect(page.locator('.dock.right')).toContainText('H₂O'); await expect(page.locator('.dock.right')).toContainText('18.0', { timeout: 40_000 }); await f.setInputFiles({ name: 'bad.mol', mimeType: 'text/plain', buffer: Buffer.from('nonsense') }); await expect(page.locator('.toast.error')).toBeVisible()
})
test('Python runs, draws, is stopped by its time limit, and cannot reach the network', async ({ page, watch }) => {
  test.setTimeout(240_000); await page.goto('/#/lab/notebook'); await ready(page); const put = async (code: string) => { const s = link('notebook', { title: 'Test', cells: [{ id: 'a', type: 'code', src: code }] }); await page.goto('/#/'); await page.goto(s); await ready(page); await page.getByRole('button', { name: 'Run all' }).click(); await expect(page.locator('.cell-side small')).toHaveText(/run/, { timeout: 150_000 }); return page.locator('.out') }
  await expect(await put('import numpy as np\nprint(int(np.arange(101).sum()))')).toContainText('5050'); await expect((await put('import matplotlib.pyplot as plt\nplt.plot([1,4,9]); plt.show()')).locator('img')).toHaveCount(1)
  await page.goto('/#/'); await page.goto(link('notebook', { title: 'Loop', cells: [{ id: 'a', type: 'code', src: 'while True: pass' }] })); await ready(page); await page.locator('.nb select').selectOption('10'); await page.getByRole('button', { name: 'Run all' }).click(); await expect(page.locator('.out')).toContainText('Stopped after 10 seconds', { timeout: 60_000 })
  await expect(await put('from js import fetch\nr = await fetch("https://example.com/")\nprint("reached", r.status)')).not.toContainText('reached'); watch.length = 0
})
test('a missing Python package is explained in words that help', async ({ page }) => { test.slow(); await page.goto(link('notebook', { title: 'x', cells: [{ id: 'a', type: 'code', src: 'import torch' }] })); await ready(page); await page.getByRole('button', { name: 'Run all' }).click(); const out = page.locator('.out').first(); await expect(out).toContainText('torch is not available here', { timeout: 60_000 }); await expect(out).not.toContainText('micropip') })
test('no WebGL: a clear message instead of a blank page', async ({ page }) => { await page.addInitScript(() => { const g = HTMLCanvasElement.prototype.getContext; HTMLCanvasElement.prototype.getContext = function (this: HTMLCanvasElement, t: any, ...a: any[]) { return /webgl/.test(t) ? null : (g as any).call(this, t, ...a) } as any }); await page.goto('/#/lab/gravity'); await expect(page.locator('.stage-fail')).toContainText('WebGL') })

// A challenge nobody can finish is a bug. Each entry is one way to reach the goal; the page itself must announce it.
const win: Record<string, object> = {
  round: { setup: 'orbit', third: false, m1: 1, m2: 0.3, d: 1.5, v: 1 }, moonshot: { ball: 'golf', world: 'moon', v: 40.25, a: 45, h: 0 }, window: { from: 'earth', to: 'mars', launch: 6699, days: 205 }, cones: { mode: 'orbital', n: 4, l: 3, m: 0 }, sweet: { smiles: 'OCC1OC(O)C(O)C(O)C1O' }, mirror: { seq: 'GAATTCGAATTC' }, giant: { size: 800 },
  agree: { T: 1.2, h: 0, n: '64', start: 'cold' }, ghost: { scene: 'wall', V: 0.4, E: 0.35, a: 0.25, s: 5 }, flat: { a: 1, d: 0, g: 1, b: 2, e: 0, h: 2, c: 3, f: 0, i: 3 }, clock: { z1: 6, z2: 72 }, spiral: { data: 'spiral', noise: 0.05, n: 400, layers: 3, units: 16, act: 'tanh', lr: 0.01, l2: 0 }, bridge: { kind: 'pratt', span: 60, h: 7, panels: 10, mat: 'steel', A: 40, load: 40, pos: 0.5, break: true },
}
test('every challenge has a known solution', () => { expect(Object.keys(win).sort()).toEqual(CHALLENGES.map(c => c.id).sort()) })
for (const c of CHALLENGES) test(`challenge: ${c.title}`, async ({ page }) => {
  test.slow(); await page.goto(link(c.lab, win[c.id], `&challenge=${c.id}`)); await ready(page); const speed = page.locator('.transport select'); if (['spiral', 'ghost'].includes(c.id) && await speed.count()) await speed.selectOption({ index: (await speed.locator('option').count()) - 1 })
  await expect(page.locator('.trail')).toContainText(/Solved|Done|reached/i, { timeout: 200_000 })
})
test('real missions fly their recorded paths', async ({ page }) => {
  test.slow(); await page.goto('/#/lab/voyages?preset=voyager-2-bends-around-neptune'); await ready(page); const R = async () => Object.fromEntries((await state(page)).reads.map((r: any) => [r.key, r.value])); let r = await R()
  expect(r.min).toBeGreaterThan(4500); expect(r.min).toBeLessThan(4800); expect(r.src).toBe('reconstructed from tracking'); expect(r.gain).toBeCloseTo(2.1, 0); await expect(page.locator('.dock.right')).toContainText('Speed the planet took')
  // Choosing an encounter from the list changes the view.
  const list = page.locator('.lib'); await list.getByRole('button', { name: /Passes Uranus/ }).click(); await expect.poll(async () => (await R()).min).toBeGreaterThan(80_000); await list.getByRole('button', { name: /The whole journey/ }).click(); await expect.poll(async () => (await R()).r).toBeGreaterThan(0.5)
  // The last part of the path lies in the future and has to say so.
  await page.evaluate(() => { const { lab } = (window as any).__lab; for (let i = 0; i < 4000; i++) lab.update(1 / 30) }); r = await R(); expect(r.src).toBe('a forecast by JPL'); expect(r.free).toBe('yes'); expect(r.r).toBeGreaterThan(140)
})
test('the Solar System shows a spacecraft only while its path is known', async ({ page }) => {
  test.slow(); const names = async (date: string) => { await page.goto('/#/'); await page.goto(link('solar', { focus: 'sun', date, rate: '0.0000116' })); await ready(page); await page.getByRole('button', { name: 'Export', exact: true }).click(); return (await got(page, () => page.getByRole('button', { name: /Heliocentric positions/ }).click())).data.toString() }
  const a = await names('1960-01-01'); expect(a).toContain('Halley'); expect(a).not.toMatch(/Voyager|Pioneer|Parker/); const b = await names('1986-02-09'); expect(b).toMatch(/Voyager 1[\s\S]*Voyager 2|Voyager 2[\s\S]*Voyager 1/); expect(b).not.toContain('Parker')
  // Halley was closest to the Sun, 0.59 au, on 9 February 1986.
  expect(+/^1P\/Halley,.*,([\d.]+)$/m.exec(b)![1]).toBeCloseTo(0.587, 2)
})
