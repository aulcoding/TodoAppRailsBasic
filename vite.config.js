import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
  ],
  resolve: {
    alias: {
      '@': path.resolve(import.meta.dirname, './src'),
      '@Icons': path.resolve(import.meta.dirname, './src/icons/'), 
      '@components': path.resolve(import.meta.dirname, './src/components'),
      '@HomeComponents': path.resolve(import.meta.dirname, './src/pages/Home/components') 

    }
  },
  css: {
    preprocessorOptions: {
      scss: {
        additionalData: `@use '@/scss/abstracts/tokens' as *;`
      }
    }
  }
})
