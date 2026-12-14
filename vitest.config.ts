import { defineConfig } from 'vitest/config';

export default defineConfig({
  define: { __SITE_URL__: JSON.stringify('https://test.example') },
  test: {
    include: ['src/**/*.test.ts', 'server/**/*.test.ts', 'netlify/**/*.test.ts'],
    environment: 'node',
  },
});
