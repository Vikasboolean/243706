import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  cacheDir: 'node_modules/.vite-campus-notify',
  plugins: [react()],
  server: {
    host: 'localhost',
    port: 3000,
  },
})
