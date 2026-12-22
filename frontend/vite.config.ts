import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    // /api goes to Rails in dev, so the browser sees one origin.
    proxy: { '/api': { target: process.env.API_URL || 'http://localhost:3000', changeOrigin: true } },
  },
})
