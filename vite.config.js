import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
// Removed invalid '@tailwindcss/vite' import — configure Tailwind via PostCSS instead
import path from 'path'

// https://vite.dev/config/
export default defineConfig({
  base: './',
  plugins: [
    react(),
  ],
  resolve: {
    alias: {
      react: path.resolve(__dirname, 'node_modules/react'),
      'react-dom': path.resolve(__dirname, 'node_modules/react-dom'),
    },
  },
})
