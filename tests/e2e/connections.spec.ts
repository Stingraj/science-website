import { readFileSync } from 'node:fs'
import type { Page } from '@playwright/test'
import { expect, got, ready, test } from './help'
/* The films that walk through several laboratories. The library is the source of truth: a film added there is played here. */
type Card = { id: string; theme: string; title: string; labs: string[]; shots: number; from: number[] }
const films = JSON.parse(readFileSync('src/connections/library.json', 'utf8')) as Card[], one = films.find(f => f.id === 'apple-and-moon')!
const opened = (page: Page) => page.waitForFunction(() => (window as any).__film && (window as any).__lab?.state.busy === false, null, { timeout: 60_000 })
const open = async (page: Page, id: string, q = '?play=0') => { await page.goto(`/?quality=low#/connections/${id}${q}`); await opened(page) }
const at = (page: Page) => page.evaluate(() => { const s = (window as any).__lab.state; return { shot: s.i + 1, leg: s.leg, run: s.run } })
const more = (page: Page) => page.locator('.film-bar').getByText('More')

for (const f of films) test(`connection: ${f.title}`, async ({ page }) => {
  test.setTimeout(300_000); await page.setViewportSize({ width: 640, height: 456 }); await open(page, f.id); expect(await page.evaluate(() => (window as any).__film.shots)).toBe(f.shots)
  for (let k = 0; k < f.shots; k++) {
    const r = await page.evaluate(async k => { if (k) await (window as any).__film.next(k); let q = (window as any).__film.prove(k, 7000); if (q.holds === false) { await (window as any).__film.next(k); q = (window as any).__film.prove(k, 40000) } const { say, holds, lost, show, chart } = q; return { say, holds, lost, show, chart, leg: (window as any).__lab.state.leg } }, k), where = `shot ${k + 1}: ${r.say}`
    expect.soft(r.holds, `${where} (is it true?)`).toBe(true); expect.soft(r.lost, `${where} (places the camera looks at)`).toEqual([]); expect.soft(r.show, `${where} (readings that do not exist)`).toEqual([]); expect.soft(r.chart, `${where} (its graph)`).toBe(true); expect.soft(r.say, 'a number is missing').not.toMatch(/[{…]/); expect.soft(r.leg, `${where} (its laboratory)`).toBe(f.from.findLastIndex(n => n <= k))
  }
})

test('the connections can be searched, narrowed by shelf and by laboratory', async ({ page }) => {
  await page.goto('/#/connections'); await expect(page.locator('main h1')).toHaveText('Everything is connected'); const cards = page.locator('.c-shelf li'); await expect(cards).toHaveCount(films.length)
  await page.getByRole('button', { name: 'Big questions' }).click(); await expect(cards).toHaveCount(films.filter(f => f.theme === 'big').length); await page.getByRole('button', { name: 'All', exact: true }).click(); await page.getByRole('searchbox', { name: 'Search the connections' }).fill('zzzz'); await expect(cards).toHaveCount(0); await page.getByRole('button', { name: 'show all films' }).click(); await expect(cards).toHaveCount(films.length)
  await page.goto('/#/connections?lab=orbits'); await page.reload(); await expect(cards).toHaveCount(films.filter(f => f.labs.includes('orbits')).length)
})
test('a film walks into the next laboratory by itself, says where it goes, and frees the last one', async ({ page }) => {
  test.slow(); await open(page, one.id, `?play=0&shot=${one.from[1]}`); expect((await at(page)).leg).toBe(0); await page.evaluate(() => { (window as any).__old = (window as any).__lab.engine })
  await page.evaluate(() => (window as any).__film.go(true)); await expect(page.locator('.film-say h2')).toContainText('On to:', { timeout: 60_000 }); await expect(page.locator('.xing')).toBeVisible(); await expect.poll(async () => (await page.evaluate(() => (window as any).__film ? (window as any).__lab.state.leg : -1)), { timeout: 60_000 }).toBe(1); await opened(page); const now = await at(page); expect(now).toMatchObject({ leg: 1, shot: one.from[1] + 1, run: true }); await expect(page.locator('.xing')).toHaveCount(0); await expect(page.locator('.film canvas')).toHaveCount(1)
  expect(await page.evaluate(() => (window as any).__old.renderer.getContext().isContextLost() || !document.body.contains((window as any).__old.canvas))).toBe(true)
})
test('whoever presses during a crossing ends up where they pressed', async ({ page }) => {
  test.slow(); await open(page, one.id); const dots = page.locator('.film-bar ol button'), last = one.from[2] + 1
  await dots.nth(one.from[1]).click(); await expect(page.locator('.xing')).toBeVisible(); await dots.nth(last).click(); await expect.poll(() => page.evaluate(() => (window as any).__film ? (window as any).__lab.state.i : -1), { timeout: 60_000 }).toBe(last); expect((await at(page)).leg).toBe(2)
  await dots.nth(one.from[1]).click(); await expect(page.locator('.xing')).toBeVisible(); await dots.nth(0).click(); await expect.poll(() => page.evaluate(() => (window as any).__film ? (window as any).__lab.state.i : -1), { timeout: 60_000 }).toBe(0); expect((await at(page)).leg).toBe(0)
})
test('a pause during a crossing holds it there, and going on arrives in the next laboratory', async ({ page }) => {
  test.slow(); await open(page, one.id, `?play=0&shot=${one.from[1]}`); await page.evaluate(() => { (window as any).__film.go(true) }); await expect(page.locator('.film-say h2')).toContainText('On to:', { timeout: 60_000 }); await page.evaluate(() => (document.activeElement as HTMLElement)?.blur()); await page.locator('.film').focus(); await page.keyboard.press(' '); await page.waitForTimeout(9000); await expect(page.locator('.film-say h2')).toContainText('On to:'); await page.keyboard.press(' '); await opened(page); expect(await at(page)).toMatchObject({ leg: 1, shot: one.from[1] + 1, run: true })
})
test('leaving during a crossing leaves nothing behind', async ({ page }) => {
  test.slow(); await open(page, one.id); await page.locator('.film-bar ol button').nth(one.from[1]).click(); await expect(page.locator('.xing')).toBeVisible(); await page.evaluate(() => { location.hash = '#/connections' }); await expect(page.locator('main h1')).toHaveText('Everything is connected'); await page.waitForTimeout(2500); expect(await page.evaluate(() => [!!(window as any).__film, document.querySelectorAll('.stage canvas').length])).toEqual([false, 0])
})
test('from the film into its second laboratory and back to the same shot', async ({ page }) => {
  test.slow(); const k = one.from[1] + 2; await open(page, one.id, `?play=0&shot=${k}`); const p = await page.evaluate(() => ({ ...(window as any).__lab.state.p })); await more(page).click(); await page.getByRole('button', { name: 'Open the laboratory at this moment' }).click(); await ready(page); await expect(page).toHaveURL(new RegExp(`#/lab/${one.labs[1]}`)); expect(await page.evaluate(() => (window as any).__lab.state.p)).toMatchObject({ v: p.v, body: p.body })
  await page.getByRole('link', { name: 'Back to the film' }).click(); await opened(page); expect(await at(page)).toMatchObject({ shot: k, leg: 1 })
})
test('captions and the shot list cover all laboratories', async ({ page }) => {
  test.slow(); await open(page, one.id); await more(page).click(); const v = (await got(page, () => page.getByRole('button', { name: 'Save captions (VTT)' }).click())).data.toString(); expect(v.match(/-->/g)).toHaveLength(one.shots + one.labs.length - 1)
  const times = [...v.matchAll(/([\d:.]+) --> ([\d:.]+)/g)].flatMap(m => [m[1], m[2]].map(t => t.split(':').reduce((a, x) => a * 60 + +x, 0))); expect(times).toEqual([...times].sort((a, b) => a - b))
  await more(page).click(); const j = JSON.parse((await got(page, () => page.getByRole('button', { name: 'Save shot list with camera (JSON)' }).click())).data.toString()); expect(j.laboratories).toEqual(one.labs); expect(j.shots.map((s: any) => s.lab)).toEqual(Array.from({ length: one.shots }, (_, k) => one.labs[one.from.findLastIndex(n => n <= k)])); expect(j.shots.at(-1).end).toBeCloseTo(j.seconds, 1)
})
test('one recording runs through all laboratories', async ({ page }) => {
  test.slow(); await page.addInitScript(() => { const w = window as any; w.__rec = 0; const R = w.MediaRecorder; w.MediaRecorder = class extends R { constructor(...a: any[]) { super(...a); w.__rec++ } } }); await open(page, one.id, `?play=0&shot=3`); const wait = page.waitForEvent('download', { timeout: 120_000 }); await more(page).click(); await page.getByRole('button', { name: 'Record this film as video' }).click(); await page.waitForFunction(() => (window as any).__rec === 1, null, { timeout: 60_000 }); expect((await at(page)).shot).toBe(1)
  for (const k of [one.from[1], one.from[2], one.shots - 1]) { await page.evaluate(k => (window as any).__film.next(k), k); await page.waitForTimeout(700) } await page.evaluate(() => (window as any).__film.finish()); const f = await wait; expect(f.suggestedFilename()).toMatch(/\.(webm|mp4)$/); expect(readFileSync((await f.path())!).length).toBeGreaterThan(20_000); expect(await page.evaluate(() => (window as any).__rec)).toBe(1)
})
test('with reduced motion nothing starts by itself, and the way between laboratories stands still', async ({ page }) => {
  test.slow(); await page.emulateMedia({ reducedMotion: 'reduce' }); await page.goto(`/?quality=low#/connections/${one.id}`); await opened(page); await expect(page.locator('.film-bar').getByRole('button', { name: 'Play' })).toBeVisible(); expect((await at(page)).run).toBe(false); await page.locator('.film-bar ol button').nth(one.from[1]).click(); await expect(page.locator('.xing')).toBeVisible(); expect(await page.evaluate(() => [...document.querySelectorAll('.xing, .xing *')].flatMap(e => (e as HTMLElement).getAnimations()).filter(a => a.playState === 'running' && +(a.effect!.getTiming().duration ?? 0) > 10).length)).toBe(0)
})
test('another page can hold a film that walks through several laboratories', async ({ page }) => {
  test.slow(); await page.goto('/embed-demo.html'); const r = await page.evaluate(async ([id, k]) => {
    const { embed } = await import(/* @vite-ignore */ '/science-embed.js' as string), box = document.createElement('div'); box.style.cssText = 'width:900px;height:560px'; document.body.prepend(box); const f = await embed(box, { film: id, play: false }), about = await f.describe(); await f.shot(k); let s; for (let i = 0; i < 160; i++) { try { s = await f.get(); if (s.shot === k && s.readouts.length) break } catch { /* on the way */ } await new Promise(q => setTimeout(q, 250)) } f.remove(); return { n: about.shots.length, shot: s.shot, reads: s.readouts.length }
  }, [one.id, one.from[1] + 1] as [string, number]); expect(r).toMatchObject({ n: one.shots, shot: one.from[1] + 1 }); expect(r.reads).toBeGreaterThan(0)
})
test('a wrong address of a film says so', async ({ page }) => { await page.goto('/#/connections/no-such-film'); await expect(page.locator('main')).toContainText(/not|no /i) })
test('the ways on: from a laboratory, from a film about one subject, from the search', async ({ page }) => {
  test.slow(); await page.goto('/#/lab/orbits?guide=1'); await ready(page); await expect(page.locator(`a[href*="connections"]`).first()).toBeVisible(); await page.goto('/#/connections'); await page.keyboard.press('Control+k'); await page.keyboard.type('the apple and the moon'); await page.keyboard.press('Enter'); await expect(page).toHaveURL(new RegExp(`connections/${one.id}`))
})
test('a card shows one picture from every laboratory of the film', async ({ page }) => {
  await page.goto('/#/connections'); for (const n of [3, 4, 5]) { const f = films.find(q => q.labs.length === n)!, k = page.locator(`.c-card[href*="${f.id}"] .c-strip > span`).first().locator('xpath=..').locator('> span'); await expect(k).toHaveCount(n); for (const w of await k.evaluateAll(e => e.map(q => q.getBoundingClientRect().width))) expect(w).toBeGreaterThan(30) }
})
