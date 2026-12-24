import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // Sama seperti nginx di production, supaya kabar "IYA" sampai ke backend saat dev
  server: { proxy: { '/api': 'http://localhost:5000' } },
})
