import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// GitHub Pages serves this repository under /napkin/.
export default defineConfig({
  base: process.env.GITHUB_ACTIONS === 'true' ? '/napkin/' : '/',
  plugins: [react()],
})
