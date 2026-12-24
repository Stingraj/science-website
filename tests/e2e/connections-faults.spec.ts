import { readFileSync } from 'node:fs'
import type { Page } from '@playwright/test'
import { expect, test } from './help'
/* What must not go wrong on the way between two laboratories: keys, the voice, lost files, slow laboratories. */
type Card = { id: string; labs: string[]; shots: number; from: number[] }
const films = JSON.parse(readFileSync('src/connections/library.json', 'utf8')) as Card[], film = (id: string) => films.find(f => f.id === id)!, star = film('atom-to-star')
const opened = (page: Page) => page.waitForFunction(() => (window as any).__film && (window as any).__lab?.state.busy === false, null, { timeout: 60_000 })
const open = async (page: Page, id: string, q = '?play=0') => { await page.goto(`/?quality=low#/connections/${id}${q}`); await opened(page) }
const shot = (page: Page) => page.evaluate(() => { const w = window as any; return w.__film ? w.__lab.state.i : -1 }), next = (page: Page) => page.getByRole('button', { name: 'Next shot' }), blur = (page: Page) => page.evaluate(() => (document.activeElement as HTMLElement)?.blur())
const lose = async (page: Page, what: string) => { const lost = { on: true }; await page.route(what, r => (lost.on ? r.fulfill({ status: 404, body: '' }) : r.continue())); return lost }

test('the arrow keys count from the shot the film is on its way to', async ({ page }) => {
  test.slow(); await open(page, star.id, `?play=0&shot=${star.from[1]}`); await page.evaluate(() => (window as any).__film.go(true)); await next(page).click(); await expect(page.locator('.xing')).toBeVisible(); await blur(page); await page.keyboard.press('ArrowRight'); expect(await page.evaluate(() => (window as any).__lab.state.goal)).toBeGreaterThanOrEqual(star.from[1]); await expect.poll(() => shot(page), { timeout: 60_000 }).toBeGreaterThanOrEqual(star.from[1])
  await page.evaluate(() => (window as any).__film.go(false)); await page.locator('.film-bar ol button').nth(star.from[1] - 1).click(); await expect(page.locator('.xing')).toBeVisible(); await blur(page); await page.keyboard.press('ArrowLeft'); await expect.poll(() => shot(page), { timeout: 60_000 }).toBe(star.from[1] - 2)
})
test('the voice can be switched on during a crossing', async ({ page }) => {
  test.slow(); await page.addInitScript(() => { const said: string[] = []; (window as any).__said = said; Object.defineProperty(window, 'speechSynthesis', { value: { speak: (u: any) => said.push(u.text), cancel() {}, pause() {}, resume() {}, paused: false } }); (window as any).SpeechSynthesisUtterance = class { constructor(public text: string) {} } })
  await open(page, star.id, `?play=0&shot=${star.from[1]}`); await next(page).click(); await expect(page.locator('.xing')).toBeVisible(); await page.getByRole('button', { name: 'Voice off' }).click(); await expect(page.getByRole('button', { name: 'Voice on' })).toBeVisible(); await expect(page.locator('.film-say h2')).toContainText('On to:'); expect(await page.evaluate(() => (window as any).__said.length)).toBeGreaterThan(0)
})
test('a laboratory left while it was loading does not hold up the next one', async ({ page }) => {
  test.slow(); const f = film('yesterday'), k = f.labs.indexOf('cosmos'), g = f.labs.indexOf('gas'); expect(Math.min(k, g)).toBeGreaterThanOrEqual(0); await page.goto(`/?quality=medium#/connections/${f.id}?play=0&shot=${f.from[k] + 1}`); await expect(page.locator('.film .stage')).toContainText(/Building a universe/, { timeout: 40_000 })
  const t0 = Date.now(); await page.locator('.film-bar ol button').nth(f.from[g]).click(); await expect.poll(() => shot(page), { timeout: 30_000, intervals: [100] }).toBe(f.from[g]); expect(Date.now() - t0).toBeLessThan(5000)
})
test('after a lost data file the film goes on in the next laboratory', async ({ page, watch }) => {
  test.slow(); await lose(page, '**/data/nuclides.json'); await open(page, star.id, `?play=0&shot=${star.from[1]}`); await next(page).click(); await expect(page.locator('.stage-fail')).toBeVisible({ timeout: 30_000 }); await page.getByRole('button', { name: 'Go on to the next laboratory' }).click(); await expect.poll(() => shot(page), { timeout: 40_000 }).toBe(star.from[2]); watch.length = 0 /* the lost file is meant to be missed */
})
test('a lost program file brings a message and a way on, not a new start', async ({ page, watch }) => {
  test.slow(); await lose(page, '**/assets/nuclei-*.js'); let loads = 0; page.on('load', () => loads++); await open(page, star.id, `?play=0&shot=${star.from[1]}`); const n = loads; await page.waitForTimeout(1500); expect(loads).toBe(n)
  await next(page).click(); await expect(page.locator('.stage-fail')).toContainText('could not be loaded', { timeout: 30_000 }); expect(loads).toBe(n); await page.getByRole('button', { name: 'Go on to the next laboratory' }).click(); await expect.poll(() => shot(page), { timeout: 40_000 }).toBe(star.from[2]); expect(loads).toBe(n); watch.length = 0 /* the lost file is meant to be missed */
})
test('trying again works in the laboratory the film was opened in', async ({ page, watch }) => {
  test.slow(); const f = film('order-from-chance'), k = f.labs.indexOf('nuclei'), lost = await lose(page, '**/data/nuclides.json'); expect(k).toBeGreaterThanOrEqual(0); await page.goto(`/?quality=low#/connections/${f.id}?play=0&shot=${f.from[k] + 1}`); await expect(page.locator('.stage-fail')).toBeVisible({ timeout: 40_000 }); lost.on = false; await page.getByRole('button', { name: 'Try again' }).click(); await expect.poll(() => shot(page), { timeout: 40_000 }).toBe(f.from[k]); watch.length = 0 /* the lost file is meant to be missed */
})
test('a recording that meets a lost laboratory saves what it has', async ({ page, watch }) => {
  test.slow(); await lose(page, '**/data/nuclides.json'); await open(page, star.id); await page.locator('.film-bar').getByText('More').click(); await page.getByRole('button', { name: 'Record this film as video' }).click(); await page.waitForFunction(() => (window as any).__film && (window as any).__lab.state.rec, null, { timeout: 60_000 }); await page.waitForTimeout(1500); const file = page.waitForEvent('download', { timeout: 60_000 })
  await page.evaluate(k => { void (window as any).__film.next(k) }, star.from[1]); const got = await file; expect(readFileSync((await got.path())!).length).toBeGreaterThan(5000); await expect(page.locator('.stage-fail')).toBeVisible(); watch.length = 0 /* the lost file is meant to be missed */
})
test('the picture makes room for the instruments in every laboratory', async ({ page }) => {
  test.slow(); await page.setViewportSize({ width: 1000, height: 700 }); const room = () => page.evaluate(() => Math.round((window as any).__lab.engine.room.r)); await open(page, star.id, `?play=0&shot=${star.from[1] + 1}`); await page.waitForTimeout(1500); const direct = await room(); expect(direct).toBeGreaterThan(200)
  await page.locator('.film-bar ol button').nth(0).click(); await expect.poll(() => shot(page), { timeout: 40_000 }).toBe(0); await page.waitForTimeout(1200); await page.locator('.film-bar ol button').nth(star.from[1]).click(); await expect.poll(() => shot(page), { timeout: 40_000 }).toBe(star.from[1]); await page.waitForTimeout(1500); expect(Math.abs((await room()) - direct)).toBeLessThan(3)
})
test('a missing model is reported', async ({ page, watch }) => {
  test.slow(); const f = film('sound-to-signal'), k = f.labs.indexOf('anatomy'); expect(k).toBeGreaterThanOrEqual(0); await lose(page, '**/models/anatomy-skeletal.glb'); await page.goto(`/?quality=low#/connections/${f.id}?play=0&shot=${f.from[k] + 1}`); await expect(page.locator('.toast, .toasts, [role=alert]').first()).toBeVisible({ timeout: 40_000 }); watch.length = 0 /* the lost file is meant to be missed */
})
test('the keyboard stays on the button through a crossing', async ({ page }) => {
  test.slow(); await open(page, star.id, `?play=0&shot=${star.from[1]}`); await next(page).focus(); await page.keyboard.press('Enter'); await expect.poll(() => shot(page), { timeout: 60_000 }).toBe(star.from[1]); expect(await page.evaluate(() => document.activeElement?.getAttribute('aria-label'))).toBe('Next shot'); await page.keyboard.press('Enter'); await expect.poll(() => shot(page), { timeout: 60_000 }).toBe(star.from[1] + 1)
})
test('a quick second crossing compares the right two sizes', async ({ page }) => {
  test.slow(); await open(page, star.id); const dots = page.locator('.film-bar ol button'); await dots.nth(star.from[1]).click(); await expect.poll(() => shot(page), { timeout: 60_000, intervals: [20] }).toBe(star.from[1]); await dots.nth(star.from[2]).click(); await expect(page.locator('.xing').last()).toContainText('10²³', { timeout: 5000 })
})
test('the map counts all films of a laboratory, whatever else is chosen', async ({ page }) => {
  await page.goto('/#/connections?lab=nuclei'); const n = films.filter(f => f.labs.includes('nuclei')).length, words = page.locator('.c-map figcaption'); await expect(words).toContainText(`${n} films pass`); await page.getByRole('button', { name: 'Our planet' }).click(); await expect(words).toContainText(`${n} films pass`)
})
