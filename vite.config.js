import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// SITE_BASE lets the same source deploy to a GitHub Pages project path
// (e.g. SITE_BASE=/mahoor-food-prototype/) while local dev stays at root.
export default defineConfig({
  base: process.env.SITE_BASE || '/',
  plugins: [react()],
  server: {
    host: '127.0.0.1'
  }
});
