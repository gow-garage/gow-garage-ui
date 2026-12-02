// Build em library mode: dist/gow-garage-ui.js (ESM) + dist/estilo.css + dist/index.d.ts
// O dist/ é VERSIONADO no Git (instalação via "npm i github:<owner>/gow-garage-ui#v1.0.0").
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { defineConfig } from 'vite'

const copiarExtras = () => ({
  name: 'copiar-tipos-e-css',
  generateBundle() {
    this.emitFile({ type: 'asset', fileName: 'index.d.ts', source: readFileSync(resolve(__dirname, 'src/index.d.ts'), 'utf8') })
    this.emitFile({ type: 'asset', fileName: 'estilo.css', source: readFileSync(resolve(__dirname, 'src/estilo.css'), 'utf8') })
  },
})

export default defineConfig({
  plugins: [copiarExtras()],
  build: {
    lib: {
      entry: resolve(__dirname, 'src/index.js'),
      formats: ['es'],
      fileName: () => 'gow-garage-ui.js',
    },
    // logos viram data URI dentro do JS (nada de arquivo extra para o app copiar)
    assetsInlineLimit: 100_000,
    minify: false, // os grupos podem ler o código no node_modules
    sourcemap: true,
    emptyOutDir: true,
  },
})
