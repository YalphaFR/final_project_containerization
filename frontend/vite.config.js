import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    allowedHosts: ['frontend'],
    host: true,
    proxy: {
      '/api/tasks': {
        target: 'http://tasks-service:8002',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api\/tasks/, '/tasks')
      },
      '/api/expenses': {
        target: 'http://expenses-service:8001',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api\/expenses/, '/expenses')
      }
    }
  }
})
