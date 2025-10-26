import vue from '@vitejs/plugin-vue'
import { defineConfig } from 'vite'
import path from 'path'
import tailwindcss from 'tailwindcss';
import autoprefixer from 'autoprefixer';

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    vue(),
  ],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
      '@pages': path.resolve(__dirname, './src/pages'),
      '@models': path.resolve(__dirname, './src/models'),
    },
  },
  css: {
    postcss: {
      plugins: [tailwindcss, autoprefixer],
    }
  },
})
