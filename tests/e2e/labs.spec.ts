import { expect, ready, state, test } from './help'
import { readFileSync } from 'node:fs'
// The catalogue is the source of truth: a laboratory added there is tested here.
const labs = readFileSync('src/catalog.ts', 'utf8').split('\n').map(l => ({ m: l.match(/^\s*L\('\w+', '[^']*', '(\w+)'/), page: /'page'\)/.test(l) })).filter(l => l.m).map(l => ({ id: l.m![1], page: l.page }))
test('the catalogue holds 84 laboratories', () => { expect(labs.length).toBe(84); expect(new Set(labs.map(l => l.id)).size).toBe(84); expect(labs.filter(l => l.page).length).toBe(11) })
for (const l of labs) test(`${l.id} opens, draws and records`, async ({ page }) => {
  test.slow(); await page.goto(`/#/lab/${l.id}`); await ready(page)
  await expect(page.locator('.stage-fail')).toHaveCount(0)
  if (!l.page) {
    // Something other than background must be on the canvas.
    const ink = await page.evaluate(async () => { const { engine, lab } = (window as any).__lab; for (let i = 0; i < 20; i++) lab.update?.(1 / 30); lab.frame?.(1 / 30); const b = await createImageBitmap(await engine.screenshot({ width: 320, labels: false })), c = new OffscreenCanvas(b.width, b.height), g = c.getContext('2d')!; g.drawImage(b, 0, 0); const d = g.getImageData(0, 0, b.width, b.height).data; const seen = new Set<number>(); for (let i = 0; i < d.length; i += 4) seen.add((d[i] >> 4) * 256 + (d[i + 1] >> 4) * 16 + (d[i + 2] >> 4)); return seen.size })
    expect(ink, 'distinct colours in the picture').toBeGreaterThan(6)
    const s = await state(page); for (const r of s.reads) if (typeof r.value === 'number') expect(Number.isNaN(r.value), `${r.key} is not a number`).toBe(false)
    await page.getByRole('tab', { name: 'Method' }).click(); await expect(page.locator('.method')).toContainText('Known limitations'); await expect(page.locator('.method')).toContainText('Assumptions')
  } else { await expect(page.locator('.page-body')).not.toBeEmpty(); await page.getByRole('button', { name: 'Method' }).click(); await expect(page.locator('dialog .method')).toContainText('Known limitations'); await page.getByRole('button', { name: 'Close', exact: true }).click() }
  await page.getByRole('button', { name: 'Record run' }).click(); await expect(page.getByText('Run recorded')).toBeVisible()
})
