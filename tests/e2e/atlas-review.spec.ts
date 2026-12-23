import { expect, test, type Page } from '@playwright/test'
/* Faults that a reviewer found in the atlas, each played again. */
const film = (page: Page) => page.waitForFunction(() => (window as any).__film)

test('the planet in front of its star covers what the chart says', async ({ page }) => {
  await page.goto('/atlas/exoplanet/hat-p-67-b.html?quality=low&play=0'); await film(page)
  const r = await page.evaluate(async () => {
    const f = (window as any).__film, n = [...document.querySelectorAll('.t-script h3')].findIndex(h => h.textContent === 'How it was found'); await f.enter(n); f.prove(n, 3000); const { engine: e, lab } = (window as any).__lab, out: { star: number; planet: number; off: number; lum: number }[] = []
    const V = e.camera.position.constructor, seen: any[] = []; e.scene.traverse((o: any) => { let v = o; while (v) { if (!v.visible) return; v = v.parent } if (o.isMesh && o.geometry.type === 'SphereGeometry' && o.material.side !== 1) seen.push(o) }); const angle = (o: any) => { const p = o.getWorldPosition(new V()), s = o.getWorldScale(new V()).x * o.geometry.parameters.radius, d = p.distanceTo(e.camera.position); return { p, d, a: Math.tan(Math.asin(Math.min(1, s / d))) } }
    for (let i = 0; i < 240; i++) { lab.update(1 / 30); lab.frame(1 / 30); e.scene.updateMatrixWorld(true); const [a, b] = seen.map(angle).sort((x, y) => y.a - x.a), c = e.camera.position.clone().normalize().negate(), u = b.p.clone().sub(e.camera.position); const deep = u.dot(c), side = u.clone().addScaledVector(c, -deep).length() / deep; const v = lab.readouts(); out.push({ star: a.a, planet: b.a, off: side, lum: v.find((q: any) => q.key === 'lum').value }) }
    return out
  })
  const part = (z: number, k: number) => { if (z >= 1 + k) return 0; if (z <= 1 - k) return k * k; const a = Math.acos((k * k + z * z - 1) / (2 * k * z)), b = Math.acos((1 + z * z - k * k) / (2 * z)); return (k * k * a + b - 0.5 * Math.sqrt(Math.max(0, 4 * z * z - (1 + z * z - k * k) ** 2))) / Math.PI }
  let most = 0; for (const q of r) { const drawn = 100 * part(q.off / q.star, q.planet / q.star), said = 100 - q.lum; most = Math.max(most, drawn); expect(Math.abs(drawn - said)).toBeLessThan(0.12) } expect(most).toBeGreaterThan(0.5)
})

test('the camera never ends inside a ball', async ({ page }) => {
  test.setTimeout(240_000); const bad: string[] = []
  for (const at of ['exoplanet/kepler-37-b', 'exoplanet/kepler-444-b', 'exoplanet/hat-p-67-b', 'exoplanet/wd-1856-534-b', 'star/van-maanens-star', 'star/proxima-centauri', 'star/betelgeuse', 'asteroid/101955-bennu', 'asteroid/136199-eris', 'moon/phobos', 'moon/ganymede', 'comet/1p-halley', 'planet/mercury', 'planet/saturn']) {
    await page.goto(`/?quality=low#/atlas/${at}?play=0`); await film(page)
    bad.push(...(await page.evaluate(async at => {
      const f = (window as any).__film, out: string[] = []; for (let n = 0; n < f.shots; n++) {
        await f.enter(n); f.prove(n, 6000); const e = (window as any).__lab.engine, V = e.camera.position.constructor; e.scene.updateMatrixWorld(true)
        e.scene.traverse((o: any) => { let v = o; while (v) { if (!v.visible) return; v = v.parent } if (!o.isMesh || o.geometry.type !== 'SphereGeometry' || o.material.side === 1) return; const s = o.getWorldScale(new V()), r = Math.max(s.x, s.y, s.z) * o.geometry.parameters.radius, d = o.getWorldPosition(new V()).distanceTo(e.camera.position); if (r < 100 && d < r * 1.06) out.push(`${at}, shot ${n + 1}: ${(d / r).toFixed(3)}`) })
      } return out
    }, at)))
    await page.evaluate(() => { delete (window as any).__film })
  }
  expect(bad).toEqual([])
})

test('links stay inside the page after a visit to the atlas, and the quality is kept', async ({ page }) => {
  await page.goto('/?quality=low&play=0#/about'); await page.evaluate(() => { (window as any).stay = 1 }); const nav = page.getByRole('navigation', { name: 'Main' })
  await nav.getByRole('link', { name: 'Atlas' }).click(); await expect(page).toHaveURL(/\/atlas\.html\?quality=low$/); await page.goBack(); await expect(page).toHaveURL(/#\/about$/); await nav.getByRole('link', { name: 'Topics' }).click(); await expect(page).toHaveURL(/\?quality=low&play=0#\/topics$/)
  await nav.getByRole('link', { name: 'Atlas' }).click(); await page.locator('a[href$="atlas/moon.html"]').first().click(); await expect(page).toHaveURL(/\/atlas\/moon\.html\?quality=low$/); await nav.getByRole('link', { name: 'Topics' }).click(); await expect(page).toHaveURL(/\/\?quality=low#\/topics$/)
  expect(await page.evaluate(() => (window as any).stay)).toBe(1); await expect(page.locator('main#main')).toBeFocused()
})

test('the map opens a dot in a new tab with the middle button or Ctrl, and leaves the right button alone', async ({ page, context }) => {
  await page.goto('/atlas.html?at=moon/titan&quality=low'); const map = page.getByRole('application'), said = page.locator('#map-said'); await expect(said).not.toContainText('0.3 fm'); await page.waitForTimeout(1500); await map.evaluate(m => m.scrollIntoView({ block: 'center' })); await page.waitForTimeout(200); const box = (await map.boundingBox())!; let y = 10; for (; y < box.height - 60; y += 5) { await page.mouse.move(box.x + box.width / 2, box.y + y); if (await page.locator('.map-tip').filter({ hasText: 'Titan' }).count()) break } expect(y).toBeLessThan(box.height - 60)
  y += 6; const tab = context.waitForEvent('page'); await page.mouse.click(box.x + box.width / 2, box.y + y, { button: 'middle' }); await expect(await tab).toHaveURL(/\/atlas\/moon\/titan\.html/); await expect(page).toHaveURL(/atlas\.html/)
  const next = context.waitForEvent('page'); await page.keyboard.down('Control'); await page.mouse.click(box.x + box.width / 2, box.y + y); await page.keyboard.up('Control'); await expect(await next).toHaveURL(/titan/); await expect(page).toHaveURL(/atlas\.html/)
  /* the spoken line follows what happens */ await map.focus(); await page.keyboard.press('ArrowDown'); await expect(said).toContainText('wide'); await page.keyboard.press('ArrowRight'); await expect(said).toContainText('From '); await page.keyboard.press('Home'); await expect(said).toContainText('From 0.3 fm')
  /* a tooltip stays inside the map */ for (const [x, h] of [[4, 0.3], [box.width - 4, 0.3], [box.width / 2, 0.02]]) for (let dy = 0; dy < 120; dy += 8) { await page.mouse.move(box.x + x, box.y + box.height * h + dy); const t = page.locator('.map-tip'); if (!(await t.count())) continue; const b = (await t.boundingBox())!; expect(b.x).toBeGreaterThanOrEqual(box.x - 1); expect(b.x + b.width).toBeLessThanOrEqual(box.x + box.width + 1); expect(b.y).toBeGreaterThanOrEqual(box.y - 1) }
  await page.mouse.click(box.x + box.width / 2, box.y + y, { button: 'right' }); await page.waitForTimeout(500); await expect(page).toHaveURL(/atlas\.html/)
})

test('leaving in time stops “Take me anywhere”', async ({ page }) => {
  await page.goto('/atlas/planet/earth.html?quality=low&play=0'); await film(page); await page.route('**/data/**', async r => { await new Promise(f => setTimeout(f, 1500)); await r.continue().catch(() => {}) }); await page.evaluate(() => { Math.random = () => 0.85 }); await page.getByRole('button', { name: 'Take me anywhere' }).click(); await page.getByRole('navigation', { name: 'Main' }).getByRole('link', { name: 'Topics' }).click(); await expect(page).toHaveURL(/#\/topics$/); await page.waitForTimeout(3000); await expect(page).toHaveURL(/#\/topics$/)
})
test('when “Take me anywhere” fails, the page says so', async ({ page }) => {
  await page.goto('/atlas/planet/earth.html?quality=low&play=0'); await film(page); await page.route('**/data/**', r => r.abort()); await page.evaluate(() => { Math.random = () => 0.85 }); await page.getByRole('button', { name: 'Take me anywhere' }).click(); await expect(page.locator('.toast')).toContainText('could not be loaded. Try again')
})

test('a list is as it was when you come back', async ({ page }) => {
  await page.goto('/atlas/moon.html?quality=low'); await expect(page.locator('.rows li')).toHaveCount(120); await page.getByLabel('Sort by').selectOption({ label: 'One round' }); await page.getByRole('button', { name: 'Show more' }).click(); await expect(page.locator('.rows li')).toHaveCount(460); const row = page.locator('.rows li').nth(300), name = await row.locator('b').innerText(); await row.scrollIntoViewIfNeeded(); await page.waitForTimeout(200); const y = await page.evaluate(() => scrollY); expect(y).toBeGreaterThan(1500)
  await row.locator('a').click(); await expect(page.locator('h1')).toHaveText(name); expect(await page.evaluate(() => scrollY)).toBeLessThan(5); await page.goBack(); await expect(page.locator('.rows li')).toHaveCount(460); await expect(page.getByLabel('Sort by')).toHaveValue('period'); await expect.poll(() => page.evaluate(() => scrollY)).toBeGreaterThan(y - 40); expect(await page.evaluate(() => scrollY)).toBeLessThan(y + 40)
  await page.goto('/atlas/moon.html?by=constructor'); await expect(page.locator('.rows li')).toHaveCount(120); await page.goto('/atlas/exoplanet.html?by=light'); await expect(page.locator('.rows li span').first()).toContainText('times Earth’s')
})

test('the body in the middle has a name, and crowded paths have none', async ({ page }) => {
  await page.goto('/atlas/moon/pasiphae.html?quality=low&play=0'); await film(page); await page.evaluate(async () => { const f = (window as any).__film; await f.enter(0); f.prove(0, 3000) }); await page.waitForTimeout(400)
  const names = await page.locator('.stage-labels .tag:visible').allInnerTexts(); expect(names).toContain('Jupiter'); expect(names).toContain('Pasiphae'); expect(names).not.toContain('Io')
})
