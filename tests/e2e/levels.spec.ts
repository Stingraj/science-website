import AxeBuilder from '@axe-core/playwright'
import type { Page } from '@playwright/test'
import { expect, ready, test } from './help'
/* The course panel as a visitor uses it. That its answers agree with the laboratories is tested in course.spec.ts. */
const open = async (page: Page, lab: string, level = 0) => { await page.goto('about:blank'); await page.goto(`/?quality=low#/lab/${lab}?guide=1${level ? `&level=${level}` : ''}`); await expect(page.locator('.c5-level:not([hidden])')).toBeVisible({ timeout: 60_000 }) }
const done = (page: Page) => page.evaluate(() => (JSON.parse(localStorage.getItem('science.learned') ?? '[]') as string[]).filter(k => k.startsWith('course.')).sort())
const calc = async (page: Page, i = 0) => (await page.waitForFunction(i => (window as any).__course?.[`calc${i}`], i), page.evaluate(i => (window as any).__course[`calc${i}`] as { v: Record<string, number>; a: number; u: string }, i))
const level = (page: Page, name: string) => page.getByRole('navigation', { name: 'Levels of this course' }).getByRole('button', { name: new RegExp(`${name}(, done)?$`) }), now = (page: Page) => page.locator('.c5-level:not([hidden])')
const sweep = async (page: Page) => { await now(page).getByRole('button', { name: 'Let the laboratory take them' }).click(); await expect(now(page).getByRole('button', { name: 'Let the laboratory take them' })).toBeEnabled({ timeout: 60_000 }) }

test('all five levels of a laboratory can be done, and the progress stays', async ({ page }) => {
  test.setTimeout(150_000); await open(page, 'pendulum')
  const next = now(page).getByRole('button', { name: 'Next step' }), won = now(page).locator('.check.done')
  await now(page).getByRole('button', { name: 'Set this up' }).click(); await next.click(); await page.evaluate(() => (window as any).__bench.forward(14)); await expect(won).toBeVisible(); await next.click(); await now(page).getByRole('button', { name: 'Set this up' }).click(); await next.click(); await expect(next).toBeDisabled()
  await now(page).getByRole('button', { name: 'Set this up' }).click(); await expect(won).toHaveCount(0); expect(await done(page)).toEqual([]); await page.getByRole('textbox', { name: 'First angle, exact value' }).fill('160'); await page.keyboard.press('Enter'); await expect(won).toBeVisible(); await expect.poll(() => done(page)).toEqual(['course.pendulum.1'])
  await level(page, 'Measure').click(); await expect(now(page).getByText('Take at least 3 readings')).toBeVisible()
  const set = now(page).getByRole('button', { name: 'Set this up' }); if (await set.count()) await set.click()
  await now(page).getByRole('button', { name: '1', exact: true }).click(); await now(page).getByRole('button', { name: 'Note this reading' }).click(); await expect(now(page).locator('tbody tr')).toHaveCount(1)
  await now(page).getByRole('button', { name: /^Remove the reading/ }).click(); await expect(now(page).locator('tbody tr')).toHaveCount(0)
  await sweep(page); await expect(now(page).locator('tbody tr')).toHaveCount(4)
  await now(page).getByRole('button', { name: 'four times as long' }).click(); await expect(now(page).getByRole('status')).toContainText('Look at your readings again'); expect(await done(page)).not.toContain('course.pendulum.2')
  await now(page).getByRole('button', { name: 'twice as long' }).click(); await expect(now(page).getByRole('status')).toContainText('Yes.'); expect(await done(page)).toContain('course.pendulum.2')
  await page.getByRole('button', { name: 'Go on: Calculate' }).click()
  await expect(now(page).getByLabel('Your answer').first()).toBeVisible(); const n = Math.max(1, await now(page).getByRole('button', { name: /^Problem \d$/ }).count())
  for (let i = 0; i < n; i++) { if (n > 1) await now(page).getByRole('button', { name: `Problem ${i + 1}` }).click(); const box = now(page).getByLabel('Your answer').nth(i), q = await calc(page, i); await expect(box).toBeVisible(); await box.fill(String(q.a * 3.7 + 11)); await box.press('Enter'); await expect(now(page).getByRole('status').first()).toHaveClass(/no/); await box.fill(q.a.toPrecision(3)); await box.press('Enter'); await expect(now(page).getByRole('status').first()).toContainText('Right.') }
  expect(await done(page)).toContain('course.pendulum.3'); await page.getByRole('button', { name: 'Go on: Derive' }).click()
  for (let i = 0; i < 12 && !(await done(page)).includes('course.pendulum.4'); i++) { const lines = await now(page).locator('.c5-lines li').count(); for (const b of await now(page).locator('.c5-pick button').all()) { if (await b.isDisabled()) continue; await b.click(); if ((await now(page).locator('.c5-lines li').count()) > lines) break; await expect(now(page).getByRole('status')).toContainText('Not this one.') } }
  expect(await done(page)).toContain('course.pendulum.4'); await page.getByRole('button', { name: 'Go on: Research' }).click()
  await expect(now(page).getByRole('button', { name: 'Let the laboratory take them' })).toHaveCount(0); await now(page).getByRole('radio').first().check(); await expect(now(page).getByRole('button', { name: /^Take \d more readings$/ })).toBeDisabled(); await sweep(page)
  await now(page).getByRole('button', { name: 'Compare with my expectation' }).click(); await expect(now(page).getByText('What is still open')).toBeVisible(); await expect(now(page).getByRole('radio').first()).toBeDisabled()
  await now(page).getByRole('button', { name: 'Keep this as a project' }).click(); await now(page).getByRole('link', { name: 'Open the project' }).click({ timeout: 30_000 })
  await expect(page.getByRole('heading', { level: 1 })).toContainText('?'); await page.getByRole('tab', { name: /^Runs 1$/ }).click(); await expect(page.getByText('Pendulum', { exact: false }).first()).toBeVisible()
  expect(await done(page)).toEqual(['course.pendulum.1', 'course.pendulum.2', 'course.pendulum.3', 'course.pendulum.4', 'course.pendulum.5'])
  await page.goto('/#/learn'); await page.reload(); const row = page.locator('.guides li', { has: page.getByRole('link', { name: 'Pendulums and Chaos' }) }); await expect(row.getByRole('img', { name: '5 of 5 levels done' })).toBeVisible(); await expect(page.locator('.ladder')).toContainText('Done in 1 of 84')
})
test('a wrong answer is explained, and the laboratory shows the right one', async ({ page }) => {
  await open(page, 'reactions', 3); const box = now(page).getByLabel('Your answer').first(), q = await calc(page); await box.fill(String(q.v.m)); await now(page).getByRole('button', { name: 'Check' }).first().click(); await expect(now(page).getByRole('status').first()).toContainText('Oxygen from the air joins in')
  await box.fill(`${q.a.toFixed(1)} kg`); await box.press('Enter'); await expect(now(page).getByRole('status').first()).toHaveClass(/no/); await now(page).getByRole('button', { name: 'Compare in the laboratory' }).first().click(); const seen = now(page).locator('.c5-now b').first(); await expect(seen).toBeVisible(); expect(Math.abs(parseFloat((await seen.innerText()).replace(/\s/g, '')) / q.a - 1)).toBeLessThan(0.01)
  await now(page).getByRole('button', { name: 'Show the solution' }).first().click(); await expect(now(page).getByRole('heading', { name: 'Solution' })).toBeVisible(); await box.fill(q.a.toFixed(1).replace('.', ',')); await box.press('Enter'); await expect(now(page).getByRole('status').first()).toContainText('try it with new numbers'); expect(await done(page)).toEqual([])
  await now(page).getByRole('button', { name: 'New numbers' }).first().click(); await expect(box).toHaveValue(''); expect((await calc(page)).v).not.toEqual(q.v)
})
test('a page laboratory notices when somebody changes a setting by hand', async ({ page }) => {
  await open(page, 'reactions', 2); const note = now(page).getByRole('button', { name: 'Note this reading' }); await expect(note).toBeDisabled(); const chip = now(page).getByRole('button', { name: '8', exact: true }); await chip.click(); await expect(chip).toHaveAttribute('aria-pressed', 'true'); await note.click(); await expect(now(page).locator('tbody tr')).toContainText('21.95')
  await page.getByLabel('Grams of CH4').fill('9'); await expect(chip).toHaveAttribute('aria-pressed', 'false'); await expect(note).toBeDisabled()
})
/** Page laboratories wait a little for each reading. Here they wait longer, so that somebody can do something meanwhile. */
const slowly = (page: Page) => page.addInitScript(() => { const T = window.setTimeout; window.setTimeout = ((f: TimerHandler, ms = 0, ...a: unknown[]) => T(f, ms >= 300 && ms <= 400 ? ms * 6 : ms, ...a)) as typeof window.setTimeout })
test('only one level lets the laboratory measure at a time', async ({ page }) => {
  await slowly(page); await open(page, 'reactions', 2); await now(page).getByRole('button', { name: 'Let the laboratory take them' }).click(); await level(page, 'Research').click(); await now(page).getByRole('radio').first().check(); const take = now(page).getByRole('button', { name: 'Let the laboratory take them' }); await expect(take).toBeDisabled(); await expect(now(page).getByText('busy with another level')).toBeVisible(); await expect(take).toBeEnabled({ timeout: 60_000 }); await expect(now(page).locator('tbody tr')).toHaveCount(0)
  await level(page, 'Measure').click(); await expect(now(page).locator('tbody tr')).toHaveCount(6)
})
test('a setting changed while the laboratory measures stops it', async ({ page }) => {
  await slowly(page); await open(page, 'reactions', 2); await now(page).getByRole('button', { name: 'Let the laboratory take them' }).click(); await expect(now(page).locator('tbody tr')).toHaveCount(1, { timeout: 30_000 }); await page.getByLabel('Grams of CH4').fill('9'); await expect(now(page).getByRole('status').filter({ hasText: 'so it stopped' })).toBeVisible({ timeout: 30_000 }); const n = await now(page).locator('tbody tr').count(); expect(n).toBeGreaterThan(0); expect(n).toBeLessThan(6)
  await sweep(page); await expect(now(page).locator('tbody tr')).toHaveCount(6); await expect(now(page).getByText('so it stopped')).toHaveCount(0)
})
test('putting the course away does not lose the readings', async ({ page }) => {
  await open(page, 'reactions', 2); await sweep(page); const button = page.getByRole('button', { name: 'Course', exact: true }); await button.click(); await expect(page.locator('.c5')).toBeHidden(); await button.click(); await expect(now(page).locator('tbody tr')).toHaveCount(6)
  await open(page, 'matrix', 2); await sweep(page); const n = await now(page).locator('tbody tr').count(); expect(n).toBeGreaterThan(2); await page.getByRole('button', { name: 'Hide readings' }).click(); await expect(page.locator('.c5')).toBeHidden(); await page.getByRole('button', { name: 'Show readings' }).click(); await expect(now(page).locator('tbody tr')).toHaveCount(n)
})
test('a comparison is not shown beside other numbers', async ({ page }) => {
  await open(page, 'reactions', 3); const box = now(page).getByLabel('Your answer').first(); await box.fill('1'); await box.press('Enter'); await now(page).getByRole('button', { name: 'Compare in the laboratory' }).first().click(); await now(page).getByRole('button', { name: 'New numbers' }).first().click(); await page.waitForTimeout(1500); await expect(now(page).locator('.c5-now')).toHaveCount(0)
})
test('a double click keeps one project', async ({ page }) => {
  await open(page, 'elements', 5); await now(page).getByRole('radio').first().check(); await sweep(page); await now(page).getByRole('button', { name: 'Compare with my expectation' }).click(); await now(page).getByRole('button', { name: 'Keep this as a project' }).dblclick(); await expect(now(page).getByRole('link', { name: 'Open the project' })).toBeVisible({ timeout: 30_000 })
  await page.waitForTimeout(500); expect(await page.evaluate(() => new Promise<number>((ok, no) => { indexedDB.databases().then(async D => { let n = 0; for (const d of D) await new Promise<void>(next => { const q = indexedDB.open(d.name!); q.onsuccess = () => { const db = q.result; if (!db.objectStoreNames.contains('projects')) { db.close(); return next() } const r = db.transaction('projects').objectStore('projects').count(); r.onsuccess = () => { n += r.result; db.close(); next() }; r.onerror = () => next() } }); ok(n) }, no) }))).toBe(1)
})
test('nothing can be noted while the next protein is still being loaded', async ({ page }) => {
  await open(page, 'protein', 2); const chips = now(page).locator('.c5-chips button'), note = now(page).getByRole('button', { name: 'Note this reading' }); await chips.first().click(); await expect(note).toBeEnabled({ timeout: 30_000 }); await note.click(); const old = await now(page).locator('tbody tr').first().innerText()
  await page.route(/\.(pdb|cif|ent)/, async r => { await new Promise(w => setTimeout(w, 2500)); await r.continue() }); await chips.nth(1).click(); await expect(note).toBeDisabled(); await expect(now(page).locator('.c5-now')).toContainText('one moment'); await expect(note).toBeEnabled({ timeout: 30_000 }); await note.click(); const rows = now(page).locator('tbody tr'); await expect(rows).toHaveCount(2); const two = await rows.allInnerTexts(); expect(new Set(two.map(t => t.split('\t').slice(1).join())).size).toBe(2); expect(two).toContain(old)
})
test('on a tablet the laboratory and its course fill the screen exactly', async ({ page }) => {
  for (const [width, height] of [[720, 1000], [800, 900], [1000, 700]]) { await page.setViewportSize({ width, height }); await open(page, 'matrix', 2); await expect.poll(() => page.evaluate(() => [document.documentElement.scrollWidth - innerWidth, document.documentElement.scrollHeight - innerHeight]), `${width} by ${height}`).toEqual([0, 0]) }
})
for (const [lab, l, file] of [['protein', 2, /2lyz\.pdb/], ['anatomy', 5, /anatomy-.*\.glb/], ['missions', 2, /models\/.*\.glb/]] as [string, number, RegExp][]) test(`a failed download is not taken for a reading: ${lab}`, async ({ page, watch }) => {
  await open(page, lab, l); if (l === 5) await now(page).getByRole('radio').first().check(); await page.route(file, r => r.abort()); await now(page).getByRole('button', { name: 'Let the laboratory take them' }).click(); await expect(now(page).getByText('could not be taken')).toBeVisible({ timeout: 60_000 }); await expect(now(page).getByRole('button', { name: 'Let the laboratory take them' })).toBeEnabled({ timeout: 60_000 })
  const n = await now(page).locator('tbody tr').count(); await page.unroute(file); await sweep(page); expect(await now(page).locator('tbody tr').count()).toBeGreaterThan(n); await expect(now(page).getByText('could not be taken')).toHaveCount(0); expect(watch.filter(w => !/ERR_FAILED/.test(w))).toEqual([]); watch.length = 0
})
test('a second study can be kept as well', async ({ page }) => {
  await open(page, 'elements', 5); await now(page).getByRole('radio').first().check(); for (const n of [1, 2]) { await sweep(page); await now(page).getByRole('button', { name: 'Compare with my expectation' }).click(); await now(page).getByRole('button', { name: 'Keep this as a project' }).click(); await expect(now(page).getByRole('link', { name: 'Open the project' })).toBeVisible({ timeout: 30_000 }); expect(n).toBeLessThan(3) }
})
test('a bone chosen by hand can be measured', async ({ page }) => {
  await open(page, 'anatomy', 2); const set = now(page).getByRole('button', { name: 'Set this up' }); if (await set.count()) await set.click(); await now(page).locator('.c5-chips button').first().click(); const note = now(page).getByRole('button', { name: 'Note this reading' }); await expect(note).toBeEnabled({ timeout: 60_000 }); await note.click(); await expect(now(page).locator('tbody tr')).toHaveCount(1)
})
test('Python takes the readings of the notebook and of the symbolic studio', async ({ page }) => {
  test.setTimeout(150_000); await open(page, 'notebook', 2); await sweep(page); await expect(now(page).locator('tbody tr')).toHaveCount(4); expect(Math.abs(parseFloat(await now(page).locator('tbody tr').last().locator('td').nth(1).innerText()) - Math.PI)).toBeLessThan(0.01)
  await open(page, 'maths', 2); await now(page).getByRole('button', { name: '3', exact: true }).click(); await expect(now(page).getByText('no reading yet')).toBeVisible(); await page.getByRole('button', { name: 'Work it out' }).click(); await expect(now(page).locator('.c5-now b')).toContainText('0.25', { timeout: 60_000 }); await now(page).getByRole('button', { name: 'Note this reading' }).click(); await expect(now(page).locator('tbody tr')).toHaveCount(1)
})
test('a derivation can be done with the keyboard alone', async ({ page }) => {
  await open(page, 'geometry', 4); const first = now(page).locator('.c5-pick button').first(); await first.focus()
  for (let i = 0; i < 40 && !(await done(page)).includes('course.geometry.4'); i++) { const lines = await now(page).locator('.c5-lines li').count(); await page.keyboard.press('Enter'); const after = await now(page).locator('.c5-lines li').count(); if (after > lines) { if ((await done(page)).includes('course.geometry.4')) break; await expect.poll(() => page.evaluate(() => document.activeElement?.closest('.c5-pick') !== null)).toBe(true) } await page.keyboard.press('Tab') }
  expect(await done(page)).toContain('course.geometry.4')
})
for (const lab of ['pendulum', 'elements']) test(`the course can be read by everyone: ${lab}`, async ({ page }) => {
  test.setTimeout(120_000); for (const l of [1, 2, 3, 4, 5]) { await open(page, lab, l); if (l === 5) await now(page).getByRole('radio').first().check(); if (l === 2 || l === 5) await sweep(page); await page.waitForTimeout(300); const r = await new AxeBuilder({ page }).include('.c5').withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']).analyze(); expect(r.violations.map(v => `${v.id}: ${v.nodes.slice(0, 3).map(n => `${n.target.join(' ')} ${n.failureSummary?.split('\n')[1] ?? ''}`).join(' | ')}`), `level ${l}`).toEqual([]) }
})
test('every laboratory offers its course', async ({ page }) => {
  await page.goto('/#/learn'); await expect(page.locator('.guides li a')).toHaveCount(84); await expect(page.locator('.ladder li')).toHaveCount(5); const L = await page.locator('.guides li a').evaluateAll(a => a.map(x => x.getAttribute('href')!)); expect(new Set(L).size).toBe(84)
  await page.goto('/#/dept/computing'); await page.getByRole('link', { name: /^Course in five levels/ }).first().click(); await ready(page); await expect(page.locator('.c5-aim')).toBeVisible()
})
