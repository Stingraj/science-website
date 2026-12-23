import { expect, ready, state, test } from './help'
// Measured against the device, because phones widen innerWidth to fit whatever overflows.
const wide = async (page: any) => (await page.evaluate(() => document.documentElement.scrollWidth)) - page.viewportSize().width
for (const h of ['#/', '#/dept/research', '#/learn', '#/workspace', '#/compare', '#/about/credits', '#/about/connect', '#/about/plans']) test(`fits a phone: ${h}`, async ({ page }) => { test.slow(); await page.goto(`/${h}`); await expect(page.locator('main h1').first()).toBeAttached(); await page.waitForTimeout(600); expect(await wide(page)).toBeLessThanOrEqual(0) })
for (const l of ['solar', 'molecule', 'gravity', 'anatomy', 'graph', 'elements', 'data', 'notebook', 'circuits', 'genes', 'statistics', 'maths', 'reactions', 'genetics', 'geometry']) test(`fits a phone: ${l}`, async ({ page }) => { test.slow(); await page.goto(`/#/lab/${l}`); await ready(page); await page.waitForTimeout(500); expect(await wide(page)).toBeLessThanOrEqual(0) })
test('the narrowest phones fit too', async ({ page }) => { test.slow(); await page.setViewportSize({ width: 360, height: 740 }); for (const h of ['#/', '#/about/credits', '#/lab/gravity', '#/lab/data', '#/lab/circuits', '#/lab/elements', '#/lab/graph']) { await page.goto(`/${h}`); await page.waitForTimeout(1500); expect(await wide(page), h).toBeLessThanOrEqual(0) } })
test('a phone can change settings and turn the view by touch', async ({ page }) => {
  test.slow(); await page.goto('/#/lab/gravity'); await ready(page); await page.getByRole('tab', { name: 'Controls' }).tap(); await page.getByRole('button', { name: 'Figure eight' }).tap(); await expect.poll(async () => (await state(page)).p.setup).toBe('figure8')
  await page.getByRole('button', { name: 'Open menu' }).count(); await page.getByRole('tab', { name: 'Readings' }).tap(); await expect(page.locator('.reads').first()).toBeVisible()
})
test('the menu opens on a phone', async ({ page }) => { await page.goto('/#/learn'); await page.getByRole('button', { name: 'Open menu' }).tap(); await page.getByRole('link', { name: 'Space & Astronomy' }).first().tap(); await expect(page).toHaveURL(/dept\/space/) })
