// vite.config.js
import { defineConfig } from 'vite';
import react            from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],

  build: {
    // Raise the chunk size warning threshold — jsPDF is ~600 KB and that is expected
    chunkSizeWarningLimit: 800,

    rollupOptions: {
      output: {
        // Manual chunk splitting — keeps vendor code separate from app code
        // so the browser can cache them independently
        manualChunks: {
          'react-vendor':  ['react', 'react-dom', 'react-router-dom'],
          'motion-vendor': ['framer-motion'],
          'firebase':      ['firebase/app', 'firebase/auth', 'firebase/firestore'],
        },
      },
    },
  },

  // Environment variable prefix — only VITE_* vars are exposed to the client
  envPrefix: 'VITE_',
});
