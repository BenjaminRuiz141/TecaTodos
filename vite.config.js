import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import istanbul from 'vite-plugin-istanbul';

export default defineConfig({
  plugins: [
    react(),
    process.env.CYPRESS_COVERAGE === 'true' &&
      istanbul({
        include: 'src/*',
        exclude: ['node_modules', 'src/mocks/browser.js', 'src/**/*.test.*'],
        extension: ['.js', '.jsx'],
        requireEnv: false,
        cypress: true,
      }),
  ].filter(Boolean),
  server: {
    host: '127.0.0.1',
    port: 5173,
  },
});
