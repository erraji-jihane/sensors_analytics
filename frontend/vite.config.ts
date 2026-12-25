import react from '@vitejs/plugin-react';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  plugins: [react()],
  // Keep the old REACT_APP_ names working, so existing settings (Vercel, .env) still apply.
  envPrefix: ['VITE_', 'REACT_APP_'],
  server: { port: 3000 },
  // Same output folder as before: vercel.json serves frontend/build.
  build: { outDir: 'build' },
  test: {
    environment: 'jsdom',
    setupFiles: './src/setupTests.ts',
  },
});
