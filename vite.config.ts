// L1  vite.config.ts
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// L6
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
  ],
})
