import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// `base: './'` keeps every asset path relative so the build works from any
// directory on static hosts such as Hostinger shared hosting.
export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss()],
})
