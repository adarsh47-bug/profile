import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

const dsaPathMiddleware = (req, _res, next) => {
  if (req.url && /^\/dsa\/?(?:\?.*)?$/.test(req.url)) {
    req.url = req.url.replace(/^\/dsa\/?/, '/dsa/index.html')
  }
  next()
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    {
      name: 'dsa-static-route',
      configureServer(server) {
        server.middlewares.use(dsaPathMiddleware)
      },
      configurePreviewServer(server) {
        server.middlewares.use(dsaPathMiddleware)
      },
    },
  ],

  // Environment variable configuration
  envPrefix: 'VITE_',

  // Build optimizations
  build: {
    // Enable source maps for production debugging (optional)
    sourcemap: false,

    // Optimize chunk size
    rollupOptions: {
      output: {
        manualChunks: {
          // Split vendor code for better caching
          'react-vendor': ['react', 'react-dom', 'react-router-dom'],
          'animation-vendor': ['framer-motion'],
          'icons-vendor': ['react-icons'],
        },
      },
    },

    // Increase chunk size warning limit
    chunkSizeWarningLimit: 1000,
  },

  // Development server configuration
  server: {
    port: 3000,
    open: true,
    cors: true,
  },

  // Preview server configuration
  preview: {
    port: 4173,
    open: true,
  },
})

