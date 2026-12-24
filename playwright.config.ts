import { defineConfig, devices } from '@playwright/test'
// Tests run against the production build, so the content security policy and the code splitting are what visitors get.
const gl = { args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }
export default defineConfig({
  testDir: 'tests/e2e', fullyParallel: true, workers: process.env.CI ? 2 : 4, retries: 0, timeout: 90_000, expect: { timeout: 20_000 }, reporter: [['list'], ['json', { outputFile: 'test-results/results.json' }]],
  use: { baseURL: process.env.BASE_URL ?? 'http://127.0.0.1:4173/', viewport: { width: 1360, height: 820 }, launchOptions: gl, acceptDownloads: true, trace: 'off', permissions: ['clipboard-read', 'clipboard-write'] },
  webServer: process.env.BASE_URL ? undefined : { command: 'npx vite preview --port 4173 --host 127.0.0.1 --strictPort', url: 'http://127.0.0.1:4173/', reuseExistingServer: true },
  projects: [{ name: 'desktop', testIgnore: /phone/ }, { name: 'phone', testMatch: /phone/, use: { ...devices['Pixel 7'], launchOptions: gl } }],
})
