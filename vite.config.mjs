import { defineConfig } from 'vitest/config';

export default defineConfig({
  base: process.env.PUBLIC_URL || '/',
  server: { port: 3000 },
  build: { outDir: 'build' },
  test: { environment: 'happy-dom' },
});
