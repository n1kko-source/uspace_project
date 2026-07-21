import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  build: {
    target: ['chrome90', 'firefox90', 'safari15', 'edge90'],
  },
})
