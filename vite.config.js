import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Root custom domain https://splgengineers.com/ uses base '/'
// so nested SEO routes (/product/<slug>/, /blog/<slug>/, /category/<slug>/)
// always resolve /assets/*, /images/*, and /favicon.png reliably.
export default defineConfig({
  plugins: [react()],
  base: '/',
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
  },
});
