import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  base: './',
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules')) {
            if (id.includes('lucide-react')) return 'vendor-icons';
            return 'vendor-react';
          }
          if (id.includes('/src/data/generated/truth_7041')) return 'data-truth-7041';
          if (id.includes('/src/data/souvenirs')) return 'data-souvenirs';
          if (id.includes('/src/data/items')) return 'data-items';
          return undefined;
        },
      },
    },
  },
});
