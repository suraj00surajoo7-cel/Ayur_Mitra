import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// `npm run dev` serves the UI on :5173 and forwards API / voice calls to Flask on :5000
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    proxy: { '/api': 'http://127.0.0.1:5000', '/tts': 'http://127.0.0.1:5000', '/images': 'http://127.0.0.1:5000' },
  },
  build: { outDir: 'dist', chunkSizeWarningLimit: 900 },
})
