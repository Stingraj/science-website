import { deflateRawSync } from 'node:zlib'
import { readFileSync } from 'node:fs'
import { expect, test, type Page } from '@playwright/test'

/* Faults that a review of the film player found. Each of these failed before it was repaired. */
const library = JSON.parse(readFileSync('src/topics/library.json', 'utf8')) as { dept: string }[]
const ready = (page: Page) => page.waitForFunction(() => (window as any).__film && (window as any).__lab?.state.busy === false, null, { timeout: 60_000 })
const open = async (page: Page, id: string, q = '') => { await page.goto(`/?quality=low#/topic/${id}${q}`); await ready(page) }
const film = (page: Page) => page.evaluate(() => { const s = (window as any).__lab.state; return { i: s.i, run: s.run, done: s.done, p: { ...s.p } } })

test('an embedded film obeys the first commands after it says it is ready', async ({ page }) => {
  test.slow(); await page.goto('/embed-demo.html'); const r = await page.evaluate(async () => {
    const { embed } = await import(/* @vite-ignore */ '/science-embed.js' as string), box = document.createElement('div'); box.style.cssText = 'width:900px;height:560px'; document.body.prepend(box); const f = await embed(box, { film: 'orbits-are-ellipses', play: false, caption: false })
    await f.shot(3); const a = await f.get(); await f.play(); await new Promise(q => setTimeout(q, 400)); const b = await f.get(), foot = f.frame.contentDocument.querySelectorAll('footer').length; f.frame.contentDocument.querySelector('.film-bar .menu summary, .film-bar .menu button')?.click(); return { shot: a.shot, still: a.playing, on: b.playing, foot }
  }); expect(r).toEqual({ shot: 3, still: false, on: true, foot: 0 })
})
test('opening the laboratory from an embedded film leaves the film in its place', async ({ page, context }) => {
  test.slow(); await page.goto('/?quality=low#/embed/topic/orbits-are-ellipses?play=0'); await ready(page); await page.locator('.film-bar').getByText('More').click(); const tab = context.waitForEvent('page', { timeout: 15_000 }); await page.getByRole('button', { name: 'Open the laboratory at this moment' }).click(); expect((await tab).url()).toContain('#/lab/'); expect(page.url()).toContain('#/embed/topic/')
})
test('the model runs in “Your turn”, also when the film was paused or motion is reduced', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' }); await open(page, 'orbits-are-ellipses'); await page.evaluate(() => (window as any).__film.finish()); const T = () => page.evaluate(() => (window as any).__lab.lab.time() as string); await page.waitForTimeout(6500); const a = await T(); await page.waitForTimeout(1200); expect(await T()).not.toBe(a)
})
test('after the end the space bar only stops and starts the model, and the arrow leaves the settings alone', async ({ page }) => {
  await open(page, 'orbits-are-ellipses', '?play=0'); await page.evaluate(() => (window as any).__film.finish()); await expect(page.getByRole('heading', { name: 'Your turn' })).toBeVisible()
  const slider = page.locator('.film-yours input[type=range]').first(); await slider.evaluate((el: HTMLInputElement) => { const set = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')!.set!; set.call(el, String((+el.min + +el.max) / 2)); el.dispatchEvent(new Event('input', { bubbles: true })) }); await page.waitForTimeout(200); const mine = (await film(page)).p
  await page.evaluate(() => (document.activeElement as HTMLElement)?.blur()); await page.keyboard.press('ArrowRight'); await page.waitForTimeout(200); expect((await film(page)).p).toEqual(mine)
  await page.keyboard.press(' '); expect((await film(page)).run).toBe(false); await page.keyboard.press(' '); expect((await film(page)).run).toBe(true); expect(await page.evaluate(() => (window as any).__lab.engine.director)).toBeNull()
})
test('the space bar pauses the film when the picture has the focus, and does not scroll the page', async ({ page }) => {
  await open(page, 'orbits-are-ellipses'); await page.locator('.film canvas').first().focus(); const y = await page.evaluate(() => scrollY); expect((await film(page)).run).toBe(true); await page.keyboard.press(' '); await page.waitForTimeout(300); expect((await film(page)).run).toBe(false); expect(await page.evaluate(() => scrollY)).toBe(y)
})
test('a recording starts once, at the first shot, and only while the film is there', async ({ page }) => {
  test.slow(); const errors: string[] = []; page.on('pageerror', e => errors.push(e.message))
  await page.addInitScript(() => { const w = window as any; w.__rec = []; const R = w.MediaRecorder; w.MediaRecorder = class extends R { constructor(...a: any[]) { super(...a); w.__rec.push([this, w.__lab?.state.i]) } } })
  await open(page, 'wires-sing', '?play=0&shot=2'); const click = () => page.evaluate(() => [...document.querySelectorAll<HTMLButtonElement>('.film-bar .menu-items button, .film-bar button')].find(b => /Record this film|Stop recording|Preparing/.test(b.textContent!))?.click())
  await page.locator('.film-bar').getByText('More').click(); await click(); await click(); await page.waitForFunction(() => (window as any).__rec.length > 0, null, { timeout: 40_000 }); await page.waitForTimeout(500); expect(await page.evaluate(() => (window as any).__rec.map((r: any) => r[1]))).toEqual([0])
  await page.evaluate(() => (window as any).__film.go(false)); await page.evaluate(() => { (window as any).__rec.length = 0 }); await page.goto('about:blank'); await open(page, 'wires-sing', '?play=0&shot=2'); await page.locator('.film-bar').getByText('More').click(); await click(); await page.evaluate(() => { location.hash = '#/topics' }); await page.waitForTimeout(2500); expect(errors).toEqual([])
})
test('saved captions hold the numbers each shot really showed, and none for shots not yet seen', async ({ page }) => {
  await open(page, 'network-learns', '?play=0'); await page.locator('.film-bar').getByText('More').click(); const wait = page.waitForEvent('download'); await page.getByRole('button', { name: 'Save captions (VTT)' }).click(); const f = await (await wait).createReadStream(), parts: Buffer[] = []; for await (const c of f) parts.push(c as Buffer); const text = Buffer.concat(parts).toString()
  const cues = text.trim().split(/\n\n/).slice(2), say = await page.evaluate(() => (window as any).__film.shots); expect(cues.length).toBe(say); expect(cues.slice(1).some(c => /…/.test(c))).toBe(true); expect(cues[3]).not.toMatch(/\b35\b/)
})
test('a paused film shows the picture that belongs to its readings', async ({ page }) => {
  test.slow(); await open(page, 'network-learns', '?play=0&shot=4'); await page.waitForTimeout(800); const d = await page.evaluate(() => { const { engine, lab } = (window as any).__lab, sum = () => { let s = 0; engine.scene.traverse((o: any) => { for (const u of Object.values(o.material?.uniforms ?? {}) as any[]) { const d = u?.value?.image?.data; if (d?.length > 1000) for (let i = 0; i < d.length; i++) s += Math.abs(d[i] - 0.5) * (1 + (i % 7)) } }); return s }; const before = sum(); lab.frame(0); return [before, sum()] }); expect(d[1]).toBeGreaterThan(0); expect(Math.abs(d[0] / d[1] - 1), d.join()).toBeLessThan(1e-3)
})
test('a phone that is turned gets the framing of its new shape', async ({ page }) => {
  await page.setViewportSize({ width: 844, height: 390 }); await open(page, 'why-seasons'); await page.waitForTimeout(1500); await page.setViewportSize({ width: 390, height: 844 }); await page.waitForTimeout(2500); expect(await page.evaluate(() => { const { r, b } = (window as any).__lab.engine.room; return [Math.round(r), Math.round(b)] })).toEqual([0, 0])
})
test('nothing of a film stays behind when its page is left early, or when it cannot start', async ({ page }) => {
  test.slow(); await page.goto('/?quality=low#/topic/what-melting-is?shot=4'); await page.waitForFunction(() => document.querySelector('.film-ahead') || (window as any).__film, null, { timeout: 60_000 }); await page.evaluate(() => { location.hash = '#/topics' }); await page.waitForTimeout(3500); expect(await page.evaluate(() => '__film' in window)).toBe(false)
  await page.route('**/data/nuclides*', r => r.abort()); await page.addInitScript(() => { const g = HTMLCanvasElement.prototype.getContext as any; (window as any).__gl = []; HTMLCanvasElement.prototype.getContext = function (this: HTMLCanvasElement, k: string, ...a: any[]) { const c = g.call(this, k, ...a); if (/webgl/.test(k) && c && !(window as any).__gl.includes(c)) (window as any).__gl.push(c); return c } as any })
  await page.goto('about:blank'); await page.goto('/?quality=low#/topic/uranium-to-lead'); await expect(page.locator('.stage-fail')).toBeVisible({ timeout: 30_000 }); await page.evaluate(() => { location.hash = '#/topics' }); await page.waitForTimeout(1500); expect(await page.evaluate(() => (window as any).__gl.filter((c: WebGL2RenderingContext) => !c.isContextLost() && (c.canvas as HTMLCanvasElement).classList.contains('stage-canvas')).length)).toBe(0)
})
test('the narrator is not cut off by the end of an earlier sentence', async ({ page }) => {
  await page.addInitScript(() => { const q: any[] = []; let paused = false; const syn = { get paused() { return paused }, speaking: false, pending: false, getVoices: () => [], speak(u: any) { q.push(u) }, cancel() { for (const u of q.splice(0)) setTimeout(() => u.onerror?.({ error: 'canceled' }), 60) }, pause() { paused = true }, resume() { paused = false }, addEventListener() {}, removeEventListener() {} }; Object.defineProperty(window, 'speechSynthesis', { value: syn, configurable: true }); (window as any).SpeechSynthesisUtterance = class { text: string; constructor(t: string) { this.text = t } } })
  await open(page, 'orbits-are-ellipses'); await page.locator('.film-voice').click(); const talking = () => page.evaluate(() => !!(window as any).__lab.state.talking); expect(await talking()).toBe(true); await page.getByRole('button', { name: 'Next shot' }).click(); await page.waitForFunction(() => (window as any).__lab.state.i === 1); await page.waitForTimeout(300); expect(await talking()).toBe(true)
  await page.getByRole('button', { name: 'Pause', exact: true }).click(); expect(await page.evaluate(() => speechSynthesis.paused)).toBe(true); await page.evaluate(() => { location.hash = '#/topics' }); await page.waitForTimeout(400); expect(await page.evaluate(() => speechSynthesis.paused)).toBe(false)
})
test('a changed speed does not make the camera jump', async ({ page }) => {
  await open(page, 'orbits-are-ellipses'); await page.waitForTimeout(6000); const j = await page.evaluate(async () => { const { engine } = (window as any).__lab, az = () => { const c = engine.camera.position, t = engine.controls.target; return (Math.atan2(c.x - t.x, c.z - t.z) * 180) / Math.PI }; await new Promise(requestAnimationFrame); const d = engine.director; d(0); const a = az(); (window as any).__lab.state.d.rate = 1.5; d(0); return Math.abs(az() - a) }); expect(j).toBeLessThan(0.02)
})
test('the list of topics follows its address', async ({ page }) => {
  await page.goto('/#/topics?in=physics'); await expect(page.locator('.t-card')).toHaveCount(library.filter(t => t.dept === 'physics').length); await page.evaluate(() => { location.hash = '#/topics' }); await expect(page.locator('.t-card')).toHaveCount(library.length)
})
test('a link with half a mode number does not hang the drum', async ({ page }) => {
  await page.goto('/?quality=low#/lab/drum'); await page.waitForFunction(() => (window as any).__lab?.lab, null, { timeout: 60_000 }); const s = deflateRawSync(JSON.stringify({ p: { kind: 'drum', how: 'one', m: 1, n: 2.5 }, n: 1 })).toString('base64url'); await page.goto('about:blank'); await page.goto(`/?quality=low#/lab/drum?s=${s}`); await page.waitForFunction(() => (window as any).__lab?.lab, null, { timeout: 15_000 }); expect(await page.evaluate(() => 1 + 1)).toBe(2)
})
test('a page left open while the site was updated loads itself again', async ({ page }) => {
  await page.goto('/'); await page.waitForFunction(() => document.querySelector('main')); await page.evaluate(() => { (window as any).__old = true; window.dispatchEvent(new Event('vite:preloadError', { cancelable: true })) }); await page.waitForFunction(() => !(window as any).__old && document.querySelector('main'), null, { timeout: 10_000 })
})
test('graphs and readings of the new laboratories hold at the ends of their controls', async ({ page }) => {
  test.slow(); const lab = async (id: string, set: Record<string, unknown>) => { await page.goto('about:blank'); await page.goto(`/?quality=low#/lab/${id}?s=${deflateRawSync(JSON.stringify({ p: set, n: 1 })).toString('base64url')}`); await page.waitForFunction(() => (window as any).__lab?.lab, null, { timeout: 60_000 }) }
  const read = () => page.evaluate(() => { const l = (window as any).__lab.lab; return { r: Object.fromEntries(l.readouts().map((q: any) => [q.key, q.value])) as Record<string, any>, bad: (l.charts ?? []).filter((c: any) => c.when?.() ?? true).filter((c: any) => c.series().some((s: any) => s.y.length && !Array.from(s.y as number[]).some(v => Number.isFinite(v) && v > 0))).map((c: any) => c.id) as string[] } })
  await lab('rainbow', { liq: 'glass', view: 'sky' }); expect((await read()).bad).toEqual([]); await lab('spin', { body: 'handle', spin: 0 }); expect(Object.values((await read()).r).some(v => typeof v === 'number' && Number.isNaN(v))).toBe(false)
  await lab('quake', { st: 95, wave: 'both', depth: 0 }); const q = (await read()).r; expect(q.P).toMatch(/^13 min 2\d s$/); expect(q.S).toMatch(/^24 min 3\d s$/); for (let st = 2; st <= 180; st += 1) { const t = await page.evaluate(v => { const l = (window as any).__lab; l.state.p.st = v; l.lab.param('st', v, l.state.p); return l.lab.readouts().map((z: any) => String(z.value)).join() }, st); expect(t).not.toContain('60 s') }
  await lab('cosmos', { mix: 'thin', age: 18.4 }); expect((await read()).r.age).toBeGreaterThan(18); await lab('cosmos', { mix: 'real', age: 18.4 }); expect((await read()).r.age).toBeLessThan(13.9)
})
