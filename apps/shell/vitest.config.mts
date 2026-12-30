import { resolve } from 'node:path';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  root: import.meta.dirname,
  test: {
    watch: false,
    fsModuleCachePath: resolve(
      import.meta.dirname,
      '../../node_modules/.vitest-cache-shell'
    ),
    environment: 'jsdom',
    setupFiles: ['./src/test-setup.ts'],
    include: ['src/**/*.spec.{ts,tsx}'],
  },
});
