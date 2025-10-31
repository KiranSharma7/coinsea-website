import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],

  build: {
    // Enable gzip/brotli size reporting
    reportCompressedSize: true,

    // Rollup options for better tree-shaking and chunking
    rollupOptions: {
      output: {
        // Manual chunk splitting for better caching
        manualChunks: {
          // Vendor chunk: React ecosystem
          'vendor-react': [
            'react',
            'react-dom',
            'react-router-dom'
          ],

          // Vendor chunk: UI libraries
          'vendor-ui': [
            'lucide-react',
            'dompurify'
          ],

          // Vendor chunk: Data fetching
          'vendor-query': [
            '@tanstack/react-query'
          ],
        },

        // Optimize chunk file names for caching
        chunkFileNames: 'assets/[name]-[hash].js',
        entryFileNames: 'assets/[name]-[hash].js',
        assetFileNames: 'assets/[name]-[hash].[ext]',
      },

      // Tree-shaking optimization
      treeshake: {
        moduleSideEffects: 'no-external',
        propertyReadSideEffects: false,
        tryCatchDeoptimization: false,
      },
    },

    // Chunk size warning threshold (500kb)
    chunkSizeWarningLimit: 500,

    // Enable CSS code splitting
    cssCodeSplit: true,

    // Minification using esbuild (faster than terser, built-in to Vite)
    minify: 'esbuild',

    // esbuild minification options
    target: 'es2015', // Modern browsers

    // Source maps for production debugging (optional)
    sourcemap: false,
  },

  // Preview server configuration (for testing production build)
  preview: {
    port: 4173,
    strictPort: true,
  },
})
