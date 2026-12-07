import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base './' keeps asset paths relative, so the build works from any folder or host.
export default defineConfig({
  base: './',
  plugins: [react()],
  build: { assetsInlineLimit: 0, target: 'es2020' },
});
