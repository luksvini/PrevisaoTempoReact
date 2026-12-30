import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // Em desenvolvimento, encaminha /api para o back-end local (porta 5000)
  server: {
    proxy: { '/api': 'http://localhost:5000' }
  },
  build:{
    target: "esnext"
  }
})
