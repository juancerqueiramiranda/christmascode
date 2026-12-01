import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { viteSingleFile } from 'vite-plugin-singlefile'

// SINGLE=1 gera um único index.html com tudo embutido (pré-visualização)
const single = process.env.SINGLE === '1'

export default defineConfig({
  plugins: [react(), ...(single ? [viteSingleFile()] : [])],
  base: process.env.VITE_BASE || '/',
  build: single ? { assetsInlineLimit: 100_000_000, chunkSizeWarningLimit: 4000 } : { chunkSizeWarningLimit: 900 },
})
