import fs from 'node:fs'
import AxeBuilder from '@axe-core/playwright'
import { expect, test, type Page } from '@playwright/test'

const kinds = (JSON.parse(fs.readFileSync('public/data/atlas/index.json', 'utf8')) as { kinds: Record<string, [string, string, number?][]> }).kinds
/** Objects at the edges: smallest, largest, nearly empty rows, stretched and backward paths. The rest of the sample is spread evenly over each list. */
const EDGE: Record<string, string[]> = { planet: ['earth', 'saturn'], moon: ['moon', 'pasiphae', 'charon', 'phobos'], asteroid: ['134340-pluto', '2340-hathor', '136199-eris', '101955-bennu'], comet: ['1p-halley', '3d-biela', '167p-cineos', '147p-kushida-muramatsu'], exoplanet: ['trappist-1-e', 'hd-80606-b', 'hr-8799-b', 'psr-1257-12-b', 'kepler-37-b', 'hat-p-67-b'], star: ['polaris', 'betelgeuse', 'van-maanens-star', 'la-superba'], constellation: ['orion', 'octans'], mission: ['parker-solar-probe'], element: ['hydrogen', 'oganesson', 'gold'], nucleus: ['hydrogen-2', 'oganesson-294', 'uranium-238'], molecule: ['nucleosome'] }
const sample = (k: string, n = 8) => { const L = kinds[k], s = new Set(EDGE[k]); for (let i = 0; s.size < Math.min(n, L.length); i++) s.add(L[Math.floor(((i * 0.618034 + 0.31) % 1) * L.length)][0]); return [...s] }
const noise = (page: Page) => { const e: string[] = []; page.on('pageerror', x => e.push(x.message)); page.on('console', m => m.type() === 'error' && e.push(m.text())); return e }

for (const k of Object.keys(kinds)) {
  const S = sample(k), parts = Math.ceil(S.length / 4)
  for (let q = 0; q < parts; q++) test(`flights: ${k}, part ${q + 1}`, async ({ page }) => {
    test.setTimeout(240_000); const err = noise(page)
    for (const id of S.slice(q * 4, q * 4 + 4)) {
      await page.goto(`/?quality=low#/atlas/${k}/${id}?play=0`); await page.waitForFunction(() => (window as any).__film); const shots = await page.evaluate(() => (window as any).__film.shots as number); expect(shots, id).toBeGreaterThanOrEqual(3)
      for (let n = 0; n < shots; n++) {
        const r = await page.evaluate(async n => { const f = (window as any).__film; await f.enter(n); const { say, holds, lost, show, chart, cam } = f.prove(n, 5000); return { say, holds, lost, show, chart, fine: JSON.stringify(cam ?? []).includes('null') === false } }, n), at = `${k}/${id}, shot ${n + 1}: ${r.say}`
        expect(r.holds, at).not.toBe(false); expect(r.lost, at).toEqual([]); expect(r.show, at).toEqual([]); expect(r.chart, at).toBe(true); expect(r.fine, at).toBe(true); expect(r.say, at).not.toMatch(/NaN|undefined|\{/)
      }
      await page.evaluate(() => { delete (window as any).__film })
    }
    expect(err).toEqual([])
  })
}

test('an object has an address of its own, and links lead on without a reload', async ({ page }) => {
  const err = noise(page); await page.goto('/atlas/moon/io.html?quality=low&play=0'); await expect(page).toHaveTitle('Io, moon | SCIENCE'); await expect(page.locator('h1')).toHaveText('Io'); await expect(page.locator('main[data-paper]')).toHaveCount(0); await page.waitForFunction(() => (window as any).__film)
  await page.evaluate(() => { (window as any).stay = 1 }); await page.locator('.t-step a').last().click(); await expect(page).toHaveURL(/\/atlas\/moon\/[a-z0-9-]+\.html\?quality=low$/); await expect(page.locator('h1')).not.toHaveText('Io'); const next = await page.locator('h1').innerText(); await page.waitForFunction(() => (window as any).__film)
  await page.goBack(); await expect(page.locator('h1')).toHaveText('Io'); await page.goForward(); await expect(page.locator('h1')).toHaveText(next); await expect(page).toHaveTitle(`${next}, moon | SCIENCE`)
  await page.getByRole('navigation', { name: 'Main' }).getByRole('link', { name: 'Topics' }).click(); await expect(page).toHaveURL('/?quality=low#/topics'); await expect(page.locator('h1')).toBeVisible(); await page.getByRole('navigation', { name: 'Main' }).getByRole('link', { name: 'Atlas' }).click(); await expect(page).toHaveURL('/atlas.html?quality=low'); await expect(page.locator('h1')).toContainText('real things')
  expect(await page.evaluate(() => (window as any).stay)).toBe(1); await page.reload(); await expect(page.locator('h1')).toContainText('real things'); expect(err).toEqual([])
})
test('a page can be read without JavaScript, and its links work', async ({ browser }) => {
  const c = await browser.newContext({ javaScriptEnabled: false }), p = await c.newPage(); await p.goto('/atlas/exoplanet/trappist-1-e.html'); await expect(p.locator('h1')).toHaveText('TRAPPIST-1 e'); await expect(p.getByText('Not known, or not in the data used here')).toBeVisible(); await expect(p.getByText('Length of a year')).toBeVisible()
  await p.getByRole('link', { name: 'TRAPPIST-1 f', exact: true }).first().click(); await expect(p).toHaveURL(/trappist-1-f\.html$/); await p.getByRole('link', { name: 'Planets of other stars' }).click(); await expect(p.locator('h1')).toHaveText('Planets of other stars'); await p.getByRole('link', { name: 'Atlas' }).click(); await expect(p.locator('dt')).toHaveCount(Object.keys(kinds).length); await c.close()
})
test('the flight of an object leads into a laboratory, and a shared laboratory address is whole', async ({ page }) => {
  await page.goto('/atlas/constellation/octans.html?quality=low&play=0'); await page.waitForFunction(() => (window as any).__film); await expect(page.locator('.t-near a[href^="#/lab/sky"]')).toBeVisible(); await page.evaluate(() => (window as any).__film.finish()); await page.locator('.film').getByRole('button', { name: 'Open the sky laboratory' }).click(); await expect(page).toHaveURL(/#\/lab\/sky\?s=/); await page.waitForFunction(() => (window as any).__lab?.state?.p.con === 'Oct' || (window as any).__lab?.state?.current?.p.con === 'Oct')
  expect(new URL(page.url()).pathname).toBe('/')
})
test('the map of sizes: search, buttons, pointer and keyboard', async ({ page }) => {
  const err = noise(page); await page.goto('/atlas.html'); const map = page.getByRole('application'); await expect(map).toBeVisible(); const said = page.locator('#map-said'); await expect(said).toContainText('From 0.3 fm')
  await page.getByRole('searchbox', { name: 'Search the atlas' }).fill('bootes'); await expect(page.locator('.hit-list a').first()).toHaveText(/Boötes/); await page.getByRole('searchbox', { name: 'Search the atlas' }).fill('qqqqzz'); await expect(page.getByText('Nothing here is called')).toBeVisible(); await page.getByRole('searchbox', { name: 'Search the atlas' }).fill('')
  await page.getByRole('group', { name: 'Show on the map' }).getByRole('button', { name: 'Planets of the Solar System' }).click(); await expect(said).toContainText(/From [\d ]+ km to/); await map.focus(); await page.keyboard.press('ArrowDown'); await expect(said).toContainText('wide'); const first = await said.innerText(); await page.keyboard.press('ArrowDown'); await expect(said).not.toHaveText(first)
  const name = (await said.innerText()).split(',')[0]; await page.keyboard.press('Enter'); await expect(page.locator('h1')).toHaveText(name); await page.goBack(); await expect(map).toBeVisible()
  await page.goto('/atlas.html?at=moon/titan'); await expect(said).not.toContainText('0.3 fm'); await page.waitForTimeout(1500); const box = (await map.boundingBox())!; let hit = false; for (let y = 10; y < box.height - 60 && !hit; y += 6) { await page.mouse.move(box.x + box.width / 2, box.y + y); hit = (await page.locator('.map-tip').filter({ hasText: 'Titan' }).count()) > 0 } expect(hit).toBe(true); expect(err).toEqual([])
})
test('a list can be searched, sorted and saved', async ({ page }) => {
  await page.goto('/atlas/exoplanet.html'); await expect(page.locator('.rows li')).toHaveCount(120); await page.getByLabel('Sort by').selectOption({ label: 'Mass' }); const t = async () => (await page.locator('.rows li span').first().innerText()).replace(/\s/g, ''); const big = await t(); await page.getByRole('button', { name: /lightest|smallest/i }).click(); expect(await t()).not.toBe(big); await page.getByLabel('Find by name').fill('trappist'); await expect(page.locator('.rows li')).toHaveCount(7)
  const d = page.waitForEvent('download'); await page.getByRole('button', { name: 'Save the table' }).click(); const f = await d; expect(f.suggestedFilename()).toBe('exoplanet.csv'); const text = fs.readFileSync((await f.path())!, 'utf8').trim().split(/\r?\n/); expect(text).toHaveLength(8); expect(text[0]).toContain('name')
  await page.getByLabel('Find by name').fill('zzzz'); await page.getByRole('button', { name: 'Show the whole list' }).click(); await expect(page.locator('.rows li')).toHaveCount(120); await page.getByRole('button', { name: 'Show more' }).click(); await expect(page.locator('.rows li')).toHaveCount(600)
})
test('unknown addresses are explained, and the search box finds objects', async ({ page }) => {
  await page.goto('/#/atlas/moon/death-star'); await expect(page.getByRole('heading', { name: 'There is no page for this moon' })).toBeVisible(); await page.goto('/#/atlas/unicorn'); await expect(page.locator('h1')).toBeVisible()
  await page.goto('/#/topics'); await page.keyboard.press('Control+k'); await page.getByRole('combobox').fill('halley'); await expect(page.getByRole('option').filter({ hasText: '1P/Halley' })).toBeVisible(); await page.getByRole('option').filter({ hasText: '1P/Halley' }).click(); await expect(page).toHaveURL(/\/atlas\/comet\/1p-halley\.html$/); await expect(page.locator('h1')).toHaveText('1P/Halley')
})
test('a failed data file is explained and can be tried again', async ({ page }) => {
  let block = true; await page.route('**/data/atlas/moon.json', r => (block ? r.abort() : r.continue())); await page.goto('/atlas/moon.html'); await expect(page.getByRole('alert')).toBeVisible(); block = false; await page.getByRole('button', { name: 'Try again' }).click(); await expect(page.locator('.rows li').first()).toBeVisible()
})
for (const at of ['atlas.html', 'atlas/comet.html', 'atlas/element/gold.html?quality=low&play=0']) test(`accessible: ${at}`, async ({ page }) => {
  await page.goto(`/${at}`); await expect(page.locator('main#main h1')).toHaveText(/real things|Comets|Gold/); await page.waitForTimeout(1200); const r = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']).analyze(); expect(r.violations.map(v => `${v.id}: ${v.nodes.slice(0, 3).map(n => n.html.slice(0, 120)).join(' | ')}`)).toEqual([])
})
