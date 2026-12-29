import { defineConfig, loadEnv, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { createContactHandler } from './server/contact'

export default defineConfig(({ mode }) => {
  const handler = createContactHandler({ ...process.env, ...loadEnv(mode, process.cwd(), '') })
  const contactApi: Plugin = {
    name: 'local-contact-api',
    configureServer(server) { server.middlewares.use('/api/contact', handler) },
    configurePreviewServer(server) { server.middlewares.use('/api/contact', handler) },
  }
  return { plugins: [react(), tailwindcss(), contactApi] }
})
