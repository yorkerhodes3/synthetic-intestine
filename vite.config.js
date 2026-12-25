import { readFileSync } from 'node:fs';
import { defineConfig } from 'vite';

export default defineConfig({
  base: './',
  publicDir: false,
  build: {
    license: { fileName: 'notices.txt' },
    rollupOptions: {
      output: { manualChunks: { graphics: ['three'] } },
    },
  },
  plugins: [{
    name: 'local-font-notices',
    generateBundle() {
      const fonts = ['@fontsource-variable/ibm-plex-sans', '@fontsource/ibm-plex-mono'];
      const source = fonts.map(font => readFileSync(new URL(import.meta.resolve(`${font}/LICENSE`)), 'utf8')).join('\n\n');
      this.emitFile({ type: 'asset', fileName: 'font-notices.txt', source });
    },
  }],
});
