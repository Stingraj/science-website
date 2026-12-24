import type { Page } from '@playwright/test'
import { expect, link, ready, state, test } from './help'

/** Faults that a reviewer found by trying to break the site. Each one stays here so that it cannot come back unnoticed. */
const film = (page: Page) => page.waitForFunction(() => (window as any).__film, null, { timeout: 60_000 }), running = (page: Page) => page.evaluate(() => (window as any).__lab.engine.running as boolean)

test('everything works when the browser refuses to remember', async ({ page }) => {
  test.slow(); await page.addInitScript(() => { for (const k of ['localStorage', 'sessionStorage']) Object.defineProperty(window, k, { get() { throw new DOMException('The operation is insecure.', 'SecurityError') } }) })
  await page.goto('/?quality=low'); await expect(page.locator('h1')).toBeVisible(); await page.goto('/?quality=low#/lab/rink'); await ready(page); await page.goto('/?quality=low#/topic/orbits-are-ellipses?play=0'); await film(page)
  await page.goto('/theory/tunnelling.html?quality=low'); await film(page); await page.getByRole('button', { name: 'Go deeper: an example with numbers' }).click(); await expect(page.getByRole('heading', { name: 'With numbers' })).toBeVisible(); await page.locator('.ask button').first().click(); await expect(page.locator('.ask-why')).not.toBeEmpty()
})
test('whole-number settings stay whole, and a program stops at its last step', async ({ page }) => {
  test.slow(); await page.goto(link('well', { view: 'level', n: 1 })); await ready(page); const type = async (name: string, v: string) => { const f = page.getByRole('textbox', { name: `${name}, exact value` }); await f.fill(v); await f.press('Enter') }
  await type('Level', '2.5'); expect((await state(page)).p.n).toBe(3); await expect(page.locator('.stage-fail')).toHaveCount(0)
  await page.goto(link('gates', { prog: 'coin', at: 1 })); await ready(page); await type('Steps done', '5'); await expect.poll(async () => (await state(page)).p.at).toBe(1); await expect(page.getByText('1 of 1')).toBeVisible()
  await page.goto(link('gates', { prog: 'grover', at: 7, mark: 3 })); await ready(page); await page.getByLabel('Program', { exact: true }).last().selectOption('pair'); await expect.poll(async () => (await state(page)).p.at).toBe(2)
})
test('readings tell what the theory says', async ({ page }) => {
  test.slow(); const read = async (k: string) => (await state(page)).reads.find((r: any) => r.key === k)?.value
  await page.goto(link('curved', { view: 'light', b: 8 })); await ready(page); expect(await read('turn')).toBeCloseTo(17.76, 1)
  await page.goto(link('hat', { x: 1.2 })); await ready(page); await page.waitForTimeout(500); for (const k of ['h', 'mt', 'mw', 'me', 'mh']) expect(await read(k), k).toBe(0)
  await page.goto(link('particles', { view: 'table', anti: true, who: 'ph' })); await ready(page); await expect(page.getByText('Photon', { exact: true }).last()).toBeVisible(); await expect(page.getByText('Antiphoton')).toHaveCount(0)
  await page.goto(link('rink', { view: 'glide', v0: 1, mu: 0.2, F: 0 })); await ready(page); await page.evaluate(() => { const l = (window as any).__lab; l.engine.running = false; for (let i = 0; i < 300; i++) l.lab.update(1 / 60) }); expect(await read('v')).toBe(0)
})
for (const [w0, h0] of [[1280, 800], [390, 844]]) test(`laboratories open with their subject in view at ${w0} by ${h0}`, async ({ page }) => {
  test.setTimeout(240_000); await page.setViewportSize({ width: w0, height: h0 }); for (const [id, p, names] of [['bell', {}, ['Left station', 'Right station']], ['glow', { view: 'body' }, ['Hot body']], ['hat', {}, ['top quark', 'Value of the field']], ['photo', {}, ['Metal plate', 'Collector']], ['particles', { view: 'table' }, ['up quark', 'Higgs boson']], ['curved', { view: 'orbit' }, ['The mass', 'Planet']]] as [string, object, string[]][]) {
    await page.goto(link(id, p)); await ready(page); const at = await page.evaluate(names => { const { engine: e } = (window as any).__lab, w = e.canvas.clientWidth; e.camera.updateMatrixWorld(); return names.map(n => { let o: any = null; e.root.traverse((q: any) => { if (q.name === n) o ??= q }); if (!o) return `${n} is missing`; o.updateWorldMatrix(true, false); const v = o.position.clone().setFromMatrixPosition(o.matrixWorld).project(e.camera); return ((v.x + 1) / 2) * w }) }, names)
    const w = await page.evaluate(() => innerWidth), [a, b] = w < 1000 ? [0, w] : [300, w - 356]; for (const [i, x] of at.entries()) { expect(typeof x, `${id}: ${x}`).toBe('number'); expect(x as number, `${id}: ${names[i]}`).toBeGreaterThan(a); expect(x as number, `${id}: ${names[i]}`).toBeLessThan(b) }
  }
})
test('the keys stay with the film after its button is gone', async ({ page }) => {
  await page.goto('/theory/interference.html?quality=low'); await film(page); await page.getByRole('button', { name: /^Watch the film/ }).focus(); await page.keyboard.press('Enter'); await expect.poll(() => running(page)).toBe(true)
  expect(await page.evaluate(() => !!document.activeElement?.closest('.film'))).toBe(true); const y = await page.evaluate(() => scrollY); await page.keyboard.press('Space'); await expect.poll(() => running(page)).toBe(false); expect(await page.evaluate(() => scrollY)).toBe(y); await page.keyboard.press('Space'); await expect.poll(() => running(page)).toBe(true)
})
test('nothing sticks out or covers the caption between phone and desktop', async ({ page, isMobile }) => {
  test.skip(isMobile, 'this test sets its own sizes'); test.slow(); await page.goto('/theory/interference.html?quality=low'); await film(page)
  for (const w of [1440, 1280, 1239, 1204, 1180, 1100, 900, 820, 768, 730]) {
    await page.setViewportSize({ width: w, height: w < 1000 ? 1100 : 800 }); await page.waitForTimeout(200); const r = await page.evaluate(() => { const b = (s: string) => document.querySelector(s)!.getBoundingClientRect(), p = b('.film-play'), q = b('.film-say'); return { out: document.documentElement.scrollWidth - innerWidth, hit: p.left < q.right && p.right > q.left && p.top < q.bottom && p.bottom > q.top } }); expect(r, `at ${w} pixels`).toEqual({ out: 0, hit: false })
  }
})
test('larger text, asked for in the browser, fits on every page', async ({ playwright }) => {
  test.setTimeout(200_000); for (const z of [20, 24, 32]) {
    const b = await playwright.chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', `--blink-settings=defaultFontSize=${z}`] }), p = await b.newPage({ baseURL: 'http://127.0.0.1:4173/' })
    for (const url of ['/theory/interference.html?quality=low', '/theory.html', '/atlas.html', '/?quality=low', '/?quality=low#/lab/rink', '/#/dept/physics']) for (const w of [1280, 820, 390]) {
      await p.setViewportSize({ width: w, height: 844 }); await p.goto(url); await expect(p.locator('h1').first()).toBeVisible(); await p.waitForTimeout(400); const r = await p.evaluate(() => { const b = (s: string) => document.querySelector(s)?.getBoundingClientRect(), p = b('.film-play'), q = b('.film-say'); return { text: parseFloat(getComputedStyle(document.documentElement).fontSize), out: document.documentElement.scrollWidth - innerWidth, hit: !!p && !!q && p.left < q.right && p.right > q.left && p.top < q.bottom && p.bottom > q.top } })
      expect(r, `${url} at ${w} pixels, text ${z}`).toEqual({ text: z * 0.9375, out: 0, hit: false })
    } await b.close()
  }
})
test('the goal chosen on the map is kept on the way back and forgotten by the menu', async ({ page, isMobile }) => {
  await page.goto('/theory.html'); const goal = page.getByLabel('I want to understand'); await goal.selectOption('bell'); await expect(page).toHaveURL(/theory\.html\?to=bell$/); await page.locator('.th-way a').first().click(); await expect(page).not.toHaveURL(/to=bell/); await page.goBack(); await expect(goal).toHaveValue('bell')
  if (isMobile || await page.locator('.burger').isVisible()) await page.locator('.burger').click(); await page.locator('.site nav').getByRole('link', { name: 'Theory' }).click(); await expect(goal).toHaveValue('')
})
test('a laboratory opened from a chapter leads back to the chapter', async ({ page }) => {
  await page.goto('/theory/interference.html?quality=low'); await film(page); await page.locator('.film-bar').getByText('More').click(); await page.getByRole('button', { name: 'Open the laboratory at this moment' }).click(); await ready(page); await page.getByRole('link', { name: 'Back to the chapter' }).click(); await expect(page).toHaveURL(/\/theory\/interference\.html/)
})
