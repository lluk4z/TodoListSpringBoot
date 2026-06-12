import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

/**
 * Configuração do Vite — bundler/dev server do frontend.
 *
 * O bloco "proxy" é fundamental para o desenvolvimento:
 *   - O frontend roda em localhost:5173
 *   - O backend roda em localhost:8080
 *   - Sem proxy, o navegador bloquearia as requisições (CORS)
 *
 * Com o proxy: toda requisição para /api/* é redirecionada
 * automaticamente para http://localhost:8080/api/*
 * O navegador "acha" que está falando com localhost:5173 — sem CORS!
 *
 * Em produção, o proxy é substituído por configuração no servidor web
 * (Nginx, Apache, etc.) ou o frontend e backend ficam no mesmo domínio.
 */
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    proxy: {
      '/api': {
        target: 'http://localhost:8090',
        changeOrigin: true,
      },
    },
  },
})
