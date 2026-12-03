import { resolve } from 'node:path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { viteSingleFile } from 'vite-plugin-singlefile'

// `npm run build` gera o site normal em /dist (para hospedar).
// `npm run build:single` gera um único index.html com tudo embutido (preview).
export default defineConfig(({ mode }) => ({
  plugins: mode === 'single' ? [react(), viteSingleFile()] : [react()],
  base: './',
  build: {
    outDir: mode === 'single' ? 'dist-single' : 'dist',
    // duas páginas: o site e a política de privacidade
    rollupOptions:
      mode === 'single'
        ? undefined
        : { input: { main: resolve(__dirname, 'index.html'), privacidade: resolve(__dirname, 'privacidade.html') } },
  },
}))
