import { expect, ready, test } from './help'
// The example notebooks are promises: each must run from top to bottom without an error.
test('all example notebooks run cleanly', async ({ page }) => {
  test.setTimeout(400_000); await page.goto('/#/lab/notebook'); await ready(page); const examples = page.getByRole('button', { name: 'Examples', exact: true }); await examples.click(); const names = await page.locator('.menu-items button').allTextContents(); await page.keyboard.press('Escape'); expect(names.length).toBeGreaterThanOrEqual(4)
  for (const n of names) {
    await examples.click(); await page.locator('.menu-items').getByRole('button', { name: n, exact: true }).click(); const code = page.locator('.cell.code'), count = await code.count(); await page.getByRole('button', { name: 'Run all' }).click()
    await expect(async () => { const done = await code.locator('.cell-side small').allTextContents(); expect(done.filter(Boolean)).toHaveLength(count) }, n).toPass({ timeout: 150_000 }); await expect(page.locator('.cell.busy')).toHaveCount(0); expect(await page.locator('.out .err').allTextContents(), n).toEqual([]); console.log(n, count, 'cells;', (await page.locator('.out').last().innerText()).slice(-160).replace(/\s+/g, ' '))
  }
})
