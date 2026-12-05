import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite'


export default defineConfig({
  plugins: [react(), tailwindcss()],

  build: {
    target: 'es2020',
    minify: 'esbuild',          // <-- the 11MB unminified problem
    cssMinify: true,
    sourcemap: false,           // <-- keep off in production
    chunkSizeWarningLimit: 700,

    rollupOptions: {
      output: {
        manualChunks: {
          'react-vendor':   ['react', 'react-dom', 'react-router-dom'],
          'motion':         ['framer-motion'],
          'socket':         ['socket.io-client'],
          'icons':          ['lucide-react'],
        },
        // predictable hashes for caching
        assetFileNames: 'assets/[name]-[hash][extname]',
        chunkFileNames: 'assets/[name]-[hash].js',
        entryFileNames: 'assets/[name]-[hash].js',
      },
    },
  },

  // Trim the dev-time cost (doesn't affect prod but speeds you up)
  optimizeDeps: {
    include: ['react', 'react-dom', 'react-router-dom', 'lucide-react'],
  },
});