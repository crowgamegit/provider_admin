import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import envCompatible from 'vite-plugin-env-compatible';
// eslint-disable-next-line import/no-unresolved
import tailwindcss from '@tailwindcss/vite';

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    envCompatible(),
    tailwindcss(),
  ],

  define: {
    'process.env': process.env,
  },

  server: {
    port: 5000,
    host: true,
    open: true,
  },
});
