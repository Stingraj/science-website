/// <reference types="vitest/config" />
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { fileURLToPath } from 'node:url'

// Relative base: the build runs from any static host or sub-path (Vercel, GitHub Pages, an intranet folder).
export default defineConfig({
  base: './',
  plugins: [react()],
  resolve: { alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) } },
  worker: { format: 'es' },
  build: { target: 'es2022', chunkSizeWarningLimit: 1200, sourcemap: false },
  test: { include: ['tests/unit/**/*.test.ts'], environment: 'node', testTimeout: 60000 },
})
