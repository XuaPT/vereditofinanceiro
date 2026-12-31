import { globSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

const __dirname = dirname(fileURLToPath(import.meta.url))

const verdictPages = Object.fromEntries(
  globSync(
    [
      'vereditos/**/index.html',
      'br/vereditos/**/index.html',
      'en/verdicts/**/index.html',
      'lista-srij/index.html',
      'privacidade/index.html',
      'termos/index.html',
      'guias/index.html',
      'guias/**/index.html',
      'ferramentas/index.html',
      'ferramentas/**/index.html',
      '*-e-legal/index.html',
    ],
    { cwd: __dirname },
  ).map((file) => [file.replace(/\/index\.html$/, '').replaceAll('/', '-'), resolve(__dirname, file)]),
)

// https://vite.dev/config/
export default defineConfig({
  base: '/',
  plugins: [react()],
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        br: resolve(__dirname, 'br/index.html'),
        en: resolve(__dirname, 'en/index.html'),
        ...verdictPages,
      },
    },
  },
})
