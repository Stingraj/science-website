import { expect, got, ready, test } from './help'
import { readFileSync } from 'node:fs'
import type { Page } from '@playwright/test'
// The library is the source of truth: a topic added there is played here.
const topics = JSON.parse(readFileSync('src/topics/library.json', 'utf8')) as { id: string; lab: string; dept: string; title: string; shots: number }[]
const opened = (page: Page) => page.waitForFunction(() => (window as any).__film && (window as any).__lab?.state.busy === false, null, { timeout: 60_000 })
const shot = (page: Page) => page.evaluate(() => (window as any).__lab.state.i + 1)

/** Every shot is played through its own length of model time, and what the narrator claims is read from the instruments. */
for (const t of topics) test(`film: ${t.title}`, async ({ page }) => {
  test.setTimeout(240_000); await page.setViewportSize({ width: 640, height: 456 }); await page.goto(`/?quality=low#/topic/${t.id}?play=0`); await opened(page); expect(await page.evaluate(() => (window as any).__film.shots)).toBe(t.shots)
  for (let k = 0; k < t.shots; k++) {
    const r = await page.evaluate(async k => { const f = (window as any).__film; if (k) await f.next(k); let q = f.prove(k, 7000); if (q.holds === false) { await f.next(k); q = f.prove(k, 40000) /* a busy computer does not get through the whole shot in 7 seconds */ } const { say, holds, lost, show, chart } = q; return { say, holds, lost, show, chart } }, k), at = `shot ${k + 1}: ${r.say}`
    expect.soft(r.holds, `${at} (is it true?)`).not.toBe(false); expect.soft(r.lost, `${at} (places the camera looks at)`).toEqual([]); expect.soft(r.show, `${at} (readings that do not exist)`).toEqual([]); expect.soft(r.chart, `${at} (its graph)`).toBe(true); expect.soft(r.say, 'a number is missing').not.toMatch(/[{…]/)
  }
})

test('the library can be searched and narrowed', async ({ page }) => {
  await page.goto('/#/topics'); await expect(page.locator('main h1')).toContainText(String(topics.length)); const cards = page.locator('.t-card'); await expect(cards).toHaveCount(topics.length)
  await page.getByRole('searchbox', { name: 'Search the topics' }).fill('rainbow'); await expect(cards).toHaveCount(topics.filter(t => t.lab === 'rainbow').length); await page.getByRole('searchbox').fill('zzzz'); await expect(cards).toHaveCount(0); await page.getByRole('button', { name: 'show all topics' }).click(); await expect(cards).toHaveCount(topics.length)
  await page.getByRole('button', { name: 'Space & Astronomy' }).click(); const space = topics.filter(t => t.dept === 'space').length; await expect(cards).toHaveCount(space); await page.getByRole('button', { name: 'Start here' }).click(); expect(await cards.count()).toBeLessThan(space); await cards.first().click(); await expect(page).toHaveURL(/#\/topic\//); await opened(page)
})
test('a film plays, stops, jumps, and gives the camera away and back', async ({ page }) => {
  test.slow(); await page.goto('/#/topic/orbits-are-ellipses'); await opened(page); const moves = () => page.evaluate(() => (window as any).__lab.engine.camera.position.toArray().map((v: number) => +v.toFixed(3)).join())
  await expect(page.locator('.film-bar').getByRole('button', { name: 'Pause' })).toBeVisible(); const a = await moves(); await expect.poll(moves).not.toBe(a)
  await page.getByRole('button', { name: 'Pause' }).click(); await page.waitForTimeout(300); const b = await moves(); await page.waitForTimeout(500); expect(await moves()).toBe(b)
  await page.getByRole('button', { name: /^Shot 3 of 5/ }).click(); await expect.poll(() => shot(page)).toBe(3); await expect(page.getByRole('button', { name: /^Shot 3 of 5/ })).toHaveAttribute('aria-current', 'step')
  const box = (await page.locator('.film canvas').first().boundingBox())!; await page.mouse.move(box.x + 500, box.y + 250); await page.mouse.down(); await page.mouse.move(box.x + 640, box.y + 300, { steps: 6 }); await page.mouse.up(); await expect(page.getByText('You have the camera.')).toBeVisible(); await page.getByRole('button', { name: 'Carry on with the film' }).click(); await expect(page.getByText('You have the camera.')).toHaveCount(0)
})
test('stepping out of a film keeps the experiment, and the way back', async ({ page }) => {
  test.slow(); await page.goto('/#/topic/orbits-are-ellipses?play=0&shot=3'); await opened(page); const p = await page.evaluate(() => (window as any).__lab.state.p); await page.locator('.film-bar').getByRole('button', { name: 'More' }).click(); await page.getByRole('button', { name: 'Open the laboratory at this moment' }).click()
  await ready(page); await expect(page.getByText('Shot 3 of 5')).toBeVisible(); const q = await page.evaluate(() => (window as any).__lab.state.p); for (const k of ['v', 'd', 'm1', 'm2']) expect(q[k], k).toBeCloseTo(p[k], 4)
  await page.getByRole('link', { name: 'Back to the film' }).click(); await opened(page); expect(await shot(page)).toBe(3)
})
test('a film ends by handing over the controls, and the question answers back', async ({ page }) => {
  test.slow(); await page.goto('/#/topic/orbits-are-ellipses?play=0&shot=5'); await opened(page); await page.getByRole('button', { name: 'Finish' }).click(); await expect(page.getByRole('heading', { name: 'Your turn' })).toBeVisible(); expect(await page.locator('.film-yours').getByRole('slider').count()).toBeGreaterThan(0)
  const ask = page.locator('.ask'); await ask.getByRole('button').first().click(); await expect(ask.getByRole('status')).toContainText(/Yes\.|Not quite\./); await expect(ask.locator('button.right')).toHaveCount(1)
  await page.goto('/#/topics'); await expect(page.locator('.t-card', { hasText: 'Why orbits are ellipses' })).toContainText('watched')
})
test('captions and the shot list can be saved', async ({ page }) => {
  test.slow(); await page.goto('/#/topic/orbits-are-ellipses?play=0'); await opened(page); const more = page.locator('.film-bar').getByRole('button', { name: 'More' }); await more.click(); const v = await got(page, () => page.getByRole('button', { name: 'Save captions (VTT)' }).click()); expect(v.name).toMatch(/\.vtt$/); expect(v.data.toString()).toMatch(/^WEBVTT\n/); expect(v.data.toString().match(/-->/g)).toHaveLength(5); expect(v.data.toString()).not.toMatch(/[{}]/)
  await more.click(); const j = JSON.parse((await got(page, () => page.getByRole('button', { name: 'Save shot list with camera (JSON)' }).click())).data.toString()); expect(j).toMatchObject({ format: 'science-shots', topic: 'orbits-are-ellipses', lab: 'gravity' }); expect(j.shots).toHaveLength(5); expect(j.shots[4].end).toBeCloseTo(j.seconds, 1)
})
test('with reduced motion nothing starts by itself and the camera only cuts', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' }); await page.goto('/#/topic/orbits-are-ellipses'); await opened(page); await expect(page.locator('.film-bar').getByRole('button', { name: 'Play' })).toBeVisible(); const cam = () => page.evaluate(() => (window as any).__lab.engine.camera.position.toArray().map((v: number) => +v.toFixed(3)).join()); await page.waitForTimeout(500); const a = await cam(); await page.waitForTimeout(700); expect(await cam()).toBe(a)
})
const ties = JSON.parse(readFileSync('src/connections/library.json', 'utf8')) as { labs: string[] }[]
test('films are found by search, in their department and in their laboratory', async ({ page }) => {
  test.slow(); await page.goto('/#/learn'); await expect(page.locator('main h1')).toBeVisible(); await page.keyboard.press('Control+k'); await page.keyboard.type('hydrogen why atoms glow'); await page.keyboard.press('Escape'); await page.keyboard.press('Control+k'); await page.keyboard.type('atoms glow'); await page.keyboard.press('Enter'); await expect(page).toHaveURL(/topic\/atoms-glow/)
  await page.goto('/#/dept/physics'); await expect(page.locator('.dept-films .t-card')).toHaveCount(4); const n = topics.filter(t => t.dept === 'physics').length; await page.getByRole('link', { name: `All ${n} films` }).click(); await expect(page.locator('.t-card')).toHaveCount(n)
  await page.goto('/#/lab/rainbow?guide=1'); await ready(page); await expect(page.getByRole('heading', { name: 'Films shot here' })).toBeVisible(); await expect(page.locator('.guide-films a[href*="topic/"]')).toHaveCount(2); await expect(page.locator('.guide-films a[href*="connections/"]')).toHaveCount(ties.filter(c => c.labs.includes('rainbow')).length)
})
test('another page can hold and drive a film', async ({ page }) => {
  test.slow(); await page.goto('/embed-demo.html'); const r = await page.evaluate(async () => {
    const { embed } = await import(/* @vite-ignore */ '/science-embed.js' as string), box = document.createElement('div'); box.style.cssText = 'width:900px;height:560px'; document.body.prepend(box); const f = await embed(box, { film: 'orbits-are-ellipses', play: false }), heard: number[] = []; f.on('shot', (m: { number: number }) => heard.push(m.number)); const about = await f.describe()
    let s; for (let i = 0; i < 80; i++) { try { await f.shot(2); s = await f.get(); if (s.shot === 2 && s.readouts.length) break } catch { /* still loading */ } await new Promise(q => setTimeout(q, 250)) } let no = ''; try { await f.shot(9) } catch (e) { no = (e as Error).message } await f.play(); await new Promise(q => setTimeout(q, 300)); const on = (await f.get()).playing; await f.pause(); const off = (await f.get()).playing; f.remove(); return { topic: about.topic, n: about.shots.length, shot: s.shot, reads: s.readouts.length, no, on, off, heard }
  }); expect(r).toMatchObject({ topic: 'orbits-are-ellipses', n: 5, shot: 2, on: true, off: false }); expect(r.reads).toBeGreaterThan(0); expect(r.no).toContain('shots 1 to 5'); expect(r.heard).toContain(2)
})
test('a jump into the middle of a film ends at the same settings as watching it from the start', async ({ page }) => {
  test.slow(); const ready = () => page.waitForFunction(() => (window as any).__film && (window as any).__lab?.state.busy === false, null, { timeout: 60_000 }), zoom = () => page.evaluate(() => (window as any).__lab.lab.readouts().find((r: any) => r.key === 'zoom').value)
  await page.goto('/?quality=low#/topic/into-the-mandelbrot-set?play=0'); await ready(); await page.evaluate(async () => { const f = (window as any).__film; for (const k of [1, 2, 3]) { await f.next(k); f.prove(k) } }); const seen = await zoom()
  await page.goto('about:blank'); await page.goto('/?quality=low#/topic/into-the-mandelbrot-set?play=0&shot=4'); await ready(); expect(await zoom()).toBeCloseTo(seen, 3)
})
test('a pause shows the readings of that very moment', async ({ page }) => {
  test.slow(); await page.goto('/?quality=low#/topic/sorting-the-stars?play=0&shot=3'); await page.waitForFunction(() => (window as any).__film && (window as any).__lab?.state.busy === false, null, { timeout: 60_000 }); const bar = page.locator('.film-bar')
  for (const ms of [3000, 700, 900, 1100]) { await bar.getByRole('button', { name: 'Play', exact: true }).click(); await page.waitForTimeout(ms); await bar.getByRole('button', { name: 'Pause', exact: true }).click(); await page.waitForTimeout(150); const T = await page.evaluate(() => (window as any).__lab.lab.readouts().find((r: any) => r.key === 'T').value as number), shown = await page.locator('.film-side dl > div').filter({ hasText: 'temperature' }).locator('dd').innerText(); expect(Math.abs(parseFloat(shown.replace(/[^\d.]/g, '')) / T - 1), `${shown} against ${T}`).toBeLessThan(0.002) }
})
