import { expect, test as base, type Page } from '@playwright/test'
import fs from 'node:fs'
import { deflateSync, strToU8 } from 'fflate'

/** Same encoding as src/core/files.ts, repeated here so that a change to the link format is noticed. */
export const link = (lab: string, p: object, extra = '') => `/#/lab/${lab}?s=${Buffer.from(deflateSync(strToU8(JSON.stringify({ p, n: 1 })), { level: 9 })).toString('base64url')}${extra}`
const quiet = /GPU stall|software WebGL|GL Driver Message|swiftshader|ReadPixels/i
/** Every test fails if the page logs an error, throws, or asks for something that is not there. */
export const test = base.extend<{ watch: string[] }>({ watch: [async ({ page }, use) => {
  const bad: string[] = []; page.on('console', m => { if (m.type() === 'error' && !quiet.test(m.text())) bad.push(m.text()) }); page.on('pageerror', e => bad.push(`thrown: ${e.message}`)); page.on('response', r => { if (r.status() >= 400) bad.push(`${r.status()} ${r.url()}`) })
  await use(bad); expect(bad, 'errors in the browser').toEqual([])
}, { auto: true }] })
export { expect }
export const ready = async (page: Page) => { await expect(page.locator('.lab-bar h1, .page-body').first()).toBeVisible({ timeout: 60_000 }); await expect(page.locator('.stage > .loading')).toHaveCount(0, { timeout: 60_000 }); await expect(page.getByRole('button', { name: 'Record run' })).toBeEnabled({ timeout: 60_000 }) }
export const got = async (page: Page, act: () => Promise<unknown>) => { const [d] = await Promise.all([page.waitForEvent('download', { timeout: 80_000 }), act()]); const f = await d.path(); return { name: d.suggestedFilename(), data: fs.readFileSync(f) } }
export const state = (page: Page) => page.evaluate(() => { const l = (window as any).__lab; return { p: { ...l.state.p }, reads: l.lab.readouts?.() ?? [], playing: l.state.playing } })
