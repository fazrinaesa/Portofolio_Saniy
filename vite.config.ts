import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import {defineConfig} from 'vite';
import { ViteImageOptimizer } from 'vite-plugin-image-optimizer';

export default defineConfig(() => {
  return {
    plugins: [
      react(), 
      tailwindcss(),
      ViteImageOptimizer({
        // Optimal default settings for quality and compression
        png: { quality: 80 },
        jpeg: { quality: 80 },
        jpg: { quality: 80 },
        webp: { quality: 80 },
      })
    ],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
    build: {
      // Aktifkan CSS code splitting untuk load CSS on-demand
      cssCodeSplit: true,
      rollupOptions: {
        output: {
          // Manual chunk splitting: pisahkan library besar ke chunk terpisah
          // Ini memungkinkan browser cache library tanpa re-download saat kode app berubah
          manualChunks: {
            // Animasi library (motion) ke chunk tersendiri
            'vendor-motion': ['motion/react'],
            // Icon library ke chunk tersendiri
            'vendor-lucide': ['lucide-react'],
            // React core ke chunk tersendiri
            'vendor-react': ['react', 'react-dom'],
          },
        },
      },
    },
  };
});
