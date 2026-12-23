import fs from 'node:fs'
import AxeBuilder from '@axe-core/playwright'
import type { Page } from '@playwright/test'
import { expect, test } from './help'

interface C { id: string; title: string; needs: string[]; film: string; stand: string; words: [string, string][] }
const parts = JSON.parse(fs.readFileSync('src/theory/library.json', 'utf8')) as { id: string; title: string; chapters: C[] }[], all = parts.flatMap(p => p.chapters)
const film = (page: Page) => page.waitForFunction(() => (window as any).__film, null, { timeout: 60_000 }), depth = (page: Page, name: string) => page.getByRole('group', { name: 'How deep do you want to go?' }).getByRole('button', { name })

/** Every chapter is opened at its own address, at full depth, with its film standing at the right place. */
for (let q = 0; q < all.length; q += 6) test(`chapters ${q + 1} to ${q + 6}`, async ({ page }) => {
  test.setTimeout(200_000); await page.addInitScript(() => localStorage.setItem('science.depth', '3'))
  for (const c of all.slice(q, q + 6)) {
    await page.goto(`/theory/${c.id}.html?quality=low`); await expect(page.locator('main:not([data-paper]) h1'), c.id).toHaveText(c.title); await expect(page).toHaveTitle(`${c.title} | SCIENCE`); await film(page)
    for (const h of ['With numbers', 'The mathematics', 'Check yourself', 'Its place on the path', 'Read more']) await expect(page.getByRole('heading', { name: h, exact: true }), `${c.id}: ${h}`).toBeVisible()
    const r = await page.evaluate(() => ({ bad: document.querySelectorAll('.katex-error').length, text: (document.querySelector('.c-body') as HTMLElement).innerText, wide: document.documentElement.scrollWidth - innerWidth, playing: (window as any).__lab.engine.running, links: [...document.querySelectorAll('.c-body a[href*="/theory/"]')].map(a => (a as HTMLAnchorElement).href) }))
    expect(r.bad, c.id).toBe(0); expect(r.text, c.id).not.toMatch(/NaN|undefined|\{\w+:\d\}|\$|\\[a-z]{3}/); expect(r.wide, c.id).toBeLessThanOrEqual(0); expect(r.playing, `${c.id}: the film waits`).toBe(false)
    for (const l of r.links) expect(all.some(x => l.includes(`/theory/${x.id}.html`)), `${c.id} links to ${l}`).toBe(true)
  }
})
test('depths add up, are remembered, and take the reader along', async ({ page }) => {
  await page.goto('/theory/tunnelling.html?quality=low'); await film(page); await expect(depth(page, 'The idea')).toHaveAttribute('aria-pressed', 'true'); await expect(page.getByRole('heading', { name: 'With numbers' })).toHaveCount(0)
  await page.getByRole('button', { name: 'Go deeper: an example with numbers' }).click(); const h = page.getByRole('heading', { name: 'With numbers' }); await expect(h).toBeFocused(); await expect(h).toBeInViewport(); await depth(page, 'Mathematics').click(); await expect(page.getByRole('heading', { name: 'The mathematics' })).toBeInViewport(); await expect(h).toHaveCount(1)
  await page.locator('.t-step a').last().click(); await expect(page.locator('h1')).toHaveText(all[all.findIndex(c => c.id === 'tunnelling') + 1].title); await expect(page.getByRole('heading', { name: 'The mathematics' })).toBeAttached(); expect(await page.evaluate(() => scrollY)).toBe(0)
  await depth(page, 'The idea').click(); await expect(page.getByRole('heading', { name: 'The mathematics' })).toHaveCount(0); await page.reload(); await expect(depth(page, 'With numbers')).toHaveAttribute('aria-pressed', 'false')
})
test('the film waits, plays when asked, and stops when it is out of sight', async ({ page }) => {
  await page.goto('/theory/interference.html?quality=low'); await film(page); const on = () => page.evaluate(() => (window as any).__lab.engine.running as boolean); expect(await on()).toBe(false)
  await page.locator('.c-see').click({ position: { x: 5, y: 5 } }); await page.evaluate(() => scrollTo(0, 0)); await page.keyboard.press('Space'); await page.waitForTimeout(600); expect(await on(), 'the space bar scrolls').toBe(false); expect(await page.evaluate(() => scrollY)).toBeGreaterThan(100)
  await page.evaluate(() => scrollTo(0, 0)); await page.getByRole('button', { name: /^Watch the film/ }).click(); await expect.poll(on).toBe(true); await expect(page.locator('.film-play')).toHaveCount(0); await page.evaluate(() => scrollTo(0, document.body.scrollHeight)); await expect.poll(on).toBe(false)
})
test('an answer is explained, and the right one marks the chapter as understood', async ({ page }) => {
  await page.goto('/theory/measuring.html?quality=low'); const q = page.locator('.ask'); await expect(q).toBeVisible(); const n = await q.locator('button').count(); let right = -1
  for (let i = 0; i < n; i++) { await q.locator('button').nth(i).click(); const t = await q.locator('.ask-why').innerText(); expect(t.length).toBeGreaterThan(30); if (t.startsWith('Yes.')) { right = i; break } expect(t).toMatch(/^Not quite\./) } expect(right).toBeGreaterThanOrEqual(0); await expect(q).toContainText('now counts as understood')
  await page.goto('/theory.html'); await expect(page.getByText(`1 of ${all.length} chapters understood`)).toBeVisible(); await expect(page.getByRole('link', { name: `Go on: ${all[1].title}` })).toBeVisible(); await expect(page.locator('.th-map a.done')).toHaveCount(1)
})
test('the map shows what a chapter rests on, by pointer, keyboard and choice', async ({ page }) => {
  await page.goto('/theory.html'); await expect(page.locator('.th-map a')).toHaveCount(all.length); await expect(page.locator('.th-map path')).toHaveCount(all.reduce((s, c) => s + c.needs.length, 0)); expect(await page.locator('.th-map path').evaluateAll(L => L.every(p => /^M[\d.]+ [\d.]+C/.test(p.getAttribute('d')!)))).toBe(true)
  const base = (id: string) => { const S = new Set<string>(), go = (q: string) => all.find(c => c.id === q)!.needs.forEach(k => { if (!S.has(k)) { S.add(k); go(k) } }); go(id); return S.size }
  await page.locator('.th-map a[data-c=black-holes]').hover(); await expect(page.locator('.th-map a.aim-base')).toHaveCount(base('black-holes')); await expect(page.locator('.th-say')).toContainText(`rests on ${base('black-holes')} other chapters`); await page.locator('.th-map a[data-c=photons]').focus(); await expect(page.locator('.th-map a.aim-at')).toHaveText('Light in pieces')
  await page.mouse.move(5, 5); await page.getByLabel('I want to understand').selectOption('bell'); await expect(page.locator('.th-way li')).toHaveCount(base('bell') + 1); await expect(page.locator('.th-way li').first()).toHaveText(all[0].title); await page.locator('.th-way li a').last().click(); await expect(page).toHaveURL(/\/theory\/bell\.html$/); await page.goBack(); await expect(page.locator('.th-map')).toBeVisible()
  await page.goto('/theory.html?to=higgs'); await expect(page.getByLabel('I want to understand')).toHaveValue('higgs'); await page.goto('/theory.html?to=nonsense'); await expect(page.locator('.th-way li')).toHaveCount(0)
})
test('every word can be looked up', async ({ page }) => {
  const words = all.flatMap(c => c.words); await page.goto('/theory.html'); await expect(page.locator('.th-words dt')).toHaveCount(words.length); await page.getByRole('searchbox', { name: 'Search the words' }).fill('entrop'); await expect(page.locator('.th-words dt').first()).toContainText('entropy'); await page.getByRole('searchbox', { name: 'Search the words' }).fill('zzzz'); await expect(page.getByText('No word here contains')).toBeVisible()
})
test('chapters can be read without JavaScript, and their links work', async ({ browser }) => {
  const c = await browser.newContext({ javaScriptEnabled: false }), p = await c.newPage(); await p.goto('/theory/uncertainty.html'); await expect(p.locator('h1')).toHaveText('What cannot be known together'); expect(await p.locator('math').count()).toBeGreaterThan(5); await expect(p.getByRole('heading', { name: 'The mathematics' })).toBeVisible(); expect(await p.locator('main').innerText()).not.toMatch(/\$|\{\w+:\d\}/)
  await p.locator('main p').last().getByRole('link').last().click(); await expect(p).toHaveURL(/theory\/tunnelling\.html$/); await p.getByRole('link', { name: 'Theory', exact: true }).click(); await expect(p.locator('main ol li')).toHaveCount(all.length); await c.close()
})
test('chapters are linked from films and laboratories, found by the search box, and unknown ones are explained', async ({ page }) => {
  await page.goto('/#/topic/thin-wall-sloshing?play=0'); await page.getByRole('link', { name: 'Through the wall' }).click(); await expect(page).toHaveURL(/\/theory\/tunnelling\.html$/); await page.goto('/?quality=low#/lab/bell?guide=1'); await expect(page.locator('.guide-films a[href*="/theory/"]').first()).toBeVisible({ timeout: 60_000 })
  await page.goto('/#/topics'); await expect(page.locator('main h1')).toBeVisible(); await page.keyboard.press('Control+k'); await page.getByRole('combobox').fill('entangled'); const o = page.getByRole('option').filter({ hasText: 'Theory' }); await expect(o.first()).toBeVisible(); await o.first().click(); await expect(page).toHaveURL(/\/theory\/[a-z-]+\.html$/)
  await page.goto('/#/theory/phlogiston'); await expect(page.locator('h1')).toHaveText('There is no page here')
})
for (const [name, url] of [['the map', '/theory.html'], ['a chapter at full depth', '/theory/schrodinger.html?quality=low'], ['an untested chapter', '/theory/hawking.html?quality=low']] as const) test(`${name} has no accessibility faults a machine can find`, async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem('science.depth', '3')); await page.goto(url); await expect(page.locator('main:not([data-paper]) h1')).toBeVisible(); if (url.includes('/theory/')) await film(page); await page.waitForTimeout(700); const r = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']).analyze(); expect(r.violations.map(v => `${v.id}: ${v.nodes.slice(0, 3).map(n => n.target).join(' ')}`)).toEqual([])
})
