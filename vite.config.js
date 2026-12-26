import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Using relative base './' ensures assets load correctly on BOTH:
// 1. GitHub Pages project URLs (e.g., https://username.github.io/repo-name/)
// 2. Custom root domain (https://splgengineers.com/)
export default defineConfig({
  plugins: [react()],
  base: './',
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
  },
});
