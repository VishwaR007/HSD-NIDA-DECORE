import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // the server build only renders HTML; it does not need a copy of public/
  build: { copyPublicDir: !process.argv.includes('--ssr') },
})
