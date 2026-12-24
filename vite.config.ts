/// <reference types="vitest/config" />
import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import { fileURLToPath } from 'node:url'

// Written into the built page as a meta tag, so it holds on any static host. The Python worker inherits it.
// jsDelivr is only contacted when the Python packages are not served from this site (see npm run pyodide:vendor).
const CDN = 'https://cdn.jsdelivr.net/pyodide/'
const policy = ["default-src 'self'", "script-src 'self' 'wasm-unsafe-eval' blob:", "worker-src 'self' blob:", `connect-src 'self' blob: data: ${CDN}`, "img-src 'self' blob: data:", "media-src 'self' blob:", "font-src 'self' data:", "style-src 'self' 'unsafe-inline'", "object-src 'none'", "base-uri 'self'", "form-action 'none'"].join('; ')
const csp: Plugin = { name: 'content-security-policy', apply: 'build', transformIndexHtml: () => [{ tag: 'meta', attrs: { 'http-equiv': 'Content-Security-Policy', content: policy }, injectTo: 'head-prepend' }] }

// Relative base: the build runs from any static host or sub-path (Vercel, GitHub Pages, an intranet folder).
export default defineConfig({
  base: './',
  plugins: [react(), csp],
  resolve: { alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) } },
  worker: { format: 'es' },
  build: { target: 'es2022', chunkSizeWarningLimit: 1200, sourcemap: false },
  test: { include: ['tests/unit/**/*.test.ts'], environment: 'node', testTimeout: 60000 },
})
