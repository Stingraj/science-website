import { expect, got, link, ready, state, test } from './help'

test('a run is recorded, described, reproduced, exported, deleted and brought back', async ({ page }) => {
  test.slow(); const setup = { setup: 'orbit', third: false, m1: 2, m2: 0.5, d: 1.2, v: 0.9, g: 1, scheme: 'leapfrog', dt: 0.001 }
  await page.goto(link('gravity', setup)); await ready(page); await page.waitForTimeout(1500)
  await page.getByRole('button', { name: 'Record run' }).click(); await page.getByRole('link', { name: 'Add an observation' }).click()
  await expect(page.locator('.run-view')).toBeVisible(); await page.getByLabel('Observation').fill('The lighter star moves faster.'); await page.getByLabel('Observation').blur()
  await page.getByLabel('Add a dated note').fill('Repeat with a third body'); await page.getByRole('button', { name: 'Add', exact: true }).click(); await expect(page.locator('.notes')).toContainText('Repeat with a third body')
  await page.reload(); await expect(page.getByLabel('Observation')).toHaveValue('The lighter star moves faster.'); await expect(page.locator('.run-view .plot').first()).toBeVisible()
  await page.getByRole('link', { name: 'Reproduce this run' }).click(); await ready(page); expect((await state(page)).p).toMatchObject(setup)
  await page.goBack(); await page.getByRole('button', { name: 'Share' }).click(); const file = await got(page, () => page.getByRole('button', { name: 'Copy they can edit' }).click()); await page.getByRole('button', { name: 'Close', exact: true }).click()
  const f = JSON.parse(file.data.toString()); expect(f.format).toBe('science-project'); expect(f.runs[0].params).toMatchObject(setup)
  await page.goto('/#/workspace'); await page.getByRole('button', { name: 'More' }).click(); await page.getByRole('button', { name: 'Delete' }).click(); await page.getByRole('button', { name: 'Delete project' }).click(); await expect(page.getByText('You have no projects yet')).toBeVisible()
  await page.locator('input[type=file]').setInputFiles({ name: file.name, mimeType: 'application/json', buffer: file.data }); await expect(page.locator('.run-list li')).toHaveCount(1); await expect(page.locator('.run-list')).toContainText('The lighter star moves faster.')
})

test('hypotheses, notes, references, history and folders', async ({ page }) => {
  await page.goto('/#/workspace'); await page.getByRole('button', { name: 'New project' }).click(); await page.getByLabel('Name').fill('Springs'); await page.getByLabel('Folder, if you like').fill('Year 9'); await page.getByRole('button', { name: 'Create project' }).click()
  await expect(page.getByRole('heading', { name: 'Springs' })).toBeAttached(); await page.getByLabel('The question behind this project').fill('Does mass change the period?'); await page.getByLabel('The question behind this project').blur()
  await page.getByRole('tab', { name: 'Hypotheses' }).click(); await page.getByLabel('New hypothesis').fill('Heavier means slower'); await page.getByRole('button', { name: 'Add hypothesis' }).click(); await page.getByLabel('Verdict').selectOption('supported'); await expect(page.locator('.ideas li.supported')).toHaveCount(1)
  await page.getByRole('tab', { name: 'Notes and references' }).click(); await page.getByRole('button', { name: 'Edit' }).click(); await page.getByLabel('Notes in Markdown').fill('# Plan\n\n$T = 2\\pi\\sqrt{m/k}$\n\n<img src=x onerror="window.hacked=1">'); await page.getByRole('button', { name: 'Done' }).click()
  await expect(page.locator('.md .katex')).toHaveCount(1); expect(await page.evaluate(() => (window as any).hacked)).toBeUndefined()
  await page.getByLabel('Author, title, year').fill('Hooke, De Potentia Restitutiva, 1678'); await page.getByRole('button', { name: 'Add reference' }).click(); await expect(page.locator('.ref-list li')).toHaveCount(1)
  await page.getByRole('tab', { name: 'History' }).click(); await expect(page.locator('.doc-list li')).not.toHaveCount(0); await page.locator('.doc-list li', { hasText: 'Added a reference' }).getByRole('button').click()
  await page.getByRole('tab', { name: 'Notes and references' }).click(); await expect(page.locator('.ref-list li')).toHaveCount(0)
  await page.goto('/#/workspace'); await expect(page.getByRole('heading', { name: 'Year 9' })).toBeVisible()
})

test('the example opens, compares and becomes a report', async ({ page, browser }) => {
  await page.goto('/#/workspace'); await page.getByRole('button', { name: 'Open the example project' }).click(); await expect(page.locator('.run-list li')).toHaveCount(6)
  const rep = await got(page, () => page.getByRole('button', { name: 'Write report' }).click()), html = rep.data.toString(); expect(rep.name).toMatch(/report\.html$/); expect(html).not.toContain('<script'); expect((html.match(/<svg viewBox/g) ?? []).length).toBeGreaterThan(6)
  const q = await (await browser.newContext()).newPage(); await q.setContent(html); await expect(q.getByText('Contradicted by these runs.')).toBeVisible(); await expect(q.locator('section.run')).toHaveCount(6); await expect(q.locator('section.run img')).toHaveCount(6)
  for (const n of ['Golf ball, 45°, no air', 'Golf ball, 45°, with air']) await page.getByLabel(`Select ${n} for comparison`).check()
  await page.getByRole('link', { name: 'Compare 2 runs' }).click(); const t = page.locator('table.cmp'); await expect(t.locator('tbody').first()).toContainText('Air resistance'); await expect(t.locator('tbody').first().locator('tr')).toHaveCount(2); await expect(t).toContainText('367'); await expect(page.locator('.cmp-plots .plot')).toHaveCount(3)
})

test('a read-only copy cannot be changed, a duplicate can, and runs can be merged', async ({ page }) => {
  await page.goto('/#/workspace'); await page.getByRole('button', { name: 'Open the example project' }).click(); await expect(page.locator('.run-list li')).toHaveCount(6)
  await page.getByRole('button', { name: 'Share' }).click(); const ro = await got(page, () => page.getByRole('button', { name: 'Read-only copy' }).click())
  await page.locator('input[type=file][aria-label="Add runs from project files"]').setInputFiles({ name: 'group.json', mimeType: 'application/json', buffer: ro.data }); await expect(page.getByText('Added 6 runs from 1 file')).toBeVisible(); await page.getByRole('button', { name: 'Close', exact: true }).click(); await expect(page.locator('.run-list li')).toHaveCount(12)
  await page.goto('/#/workspace'); await page.locator('input[type=file]').setInputFiles({ name: 'x.json', mimeType: 'application/json', buffer: ro.data }); await expect(page.getByText('Read-only copy.')).toBeVisible(); await expect(page.getByLabel('Project name')).toBeDisabled()
  await page.locator('.run-list a').first().click(); await expect(page.locator('.run-view')).toBeVisible(); await expect(page.getByLabel('Observation')).toBeDisabled(); await expect(page.locator('.run-view').getByRole('button', { name: 'Delete' })).toHaveCount(0)
  await page.getByRole('button', { name: 'Make a copy you can edit' }).click(); await expect(page.getByLabel('Project name')).toBeEnabled()
})

test('a damaged or foreign file is refused with a reason', async ({ page }) => {
  await page.goto('/#/workspace'); const put = (t: string) => page.locator('input[type=file]').setInputFiles({ name: 'x.json', mimeType: 'application/json', buffer: Buffer.from(t) })
  await put('{"a":1}'); await expect(page.getByText('This is not a SCIENCE project file')).toBeVisible(); await put('not json'); await expect(page.getByText('This file is not valid JSON')).toBeVisible()
  await put(JSON.stringify({ format: 'science-project', version: 1, project: { name: '<img src=x onerror=window.hacked=1>', references: [{ text: 'x', url: 'javascript:alert(1)' }], notes: '<script>window.hacked=1</script>' }, runs: [{ id: 'a', lab: '../../x', title: 'odd', params: { __proto__: { polluted: 1 } }, thumb: 'https://example.com/track.png' }] }))
  await expect(page.locator('.run-list li')).toHaveCount(1); await expect(page.locator('.run-list img')).toHaveCount(0); await page.getByRole('tab', { name: 'Notes and references' }).click(); await expect(page.locator('.ref-list a')).toHaveCount(0); expect(await page.evaluate(() => [(window as any).hacked, ({} as any).polluted])).toEqual([undefined, undefined])
})
