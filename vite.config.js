import process from 'node:process'
import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import { countriesResponse } from './server/countries.js'

// Serves /api/countries during `npm run dev` and `npm run preview`, the same way
// the Vercel function does in production. The key comes from .env.local.
const countriesApi = (key) => {
  const handle = async (req, res, next) => {
    if (req.method !== 'GET') return next()
    const { status, headers, body } = await countriesResponse(key)
    res.statusCode = status
    for (const [name, value] of Object.entries(headers)) res.setHeader(name, value)
    res.end(body)
  }
  return {
    name: 'countries-api',
    configureServer(server) {
      server.middlewares.use('/api/countries', handle)
    },
    configurePreviewServer(server) {
      server.middlewares.use('/api/countries', handle)
    },
  }
}

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  return {
    plugins: [react(), countriesApi(env.REST_COUNTRIES_KEY)],
  }
})
