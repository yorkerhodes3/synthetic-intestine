import { defineConfig } from '@playwright/test';

const baseURL = 'http://127.0.0.1:4193';

export default defineConfig({
  testDir: 'tests',
  testMatch: '**/*.spec.js',
  workers: 1,
  use: {
    baseURL,
    channel: process.platform === 'win32' ? 'msedge' : 'chromium',
    viewport: { width: 1280, height: 800 },
    contextOptions: { reducedMotion: 'reduce' },
  },
  webServer: {
    command: 'vite preview --host 127.0.0.1 --port 4193 --strictPort',
    url: baseURL,
  },
});
