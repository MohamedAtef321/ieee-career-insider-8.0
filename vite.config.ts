import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  base: '/ieee-career-insider-8.0/',
  plugins: [react()],
})
