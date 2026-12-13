import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

function chatDevRoute() {
  return {
    name: 'portfolio-chat-dev-route',
    configureServer(server) {
      server.middlewares.use('/api/chat', (req, res) => {
        if (req.method !== 'POST') {
          res.statusCode = 405
          res.end('Method not allowed')
          return
        }

        const chunks = []
        let size = 0
        let tooLarge = false
        req.on('data', (chunk) => {
          size += chunk.length
          if (size > 12_000) tooLarge = true
          else chunks.push(chunk)
        })

        req.on('end', async () => {
          if (tooLarge) {
            res.statusCode = 413
            res.end(JSON.stringify({ error: 'Request too large.' }))
            return
          }

          try {
            req.body = JSON.parse(Buffer.concat(chunks).toString('utf8') || '{}')
          } catch {
            res.statusCode = 400
            res.end(JSON.stringify({ error: 'Invalid JSON body.' }))
            return
          }

          const adapter = {
            status(code) { res.statusCode = code; return this },
            json(payload) {
              res.setHeader('Content-Type', 'application/json; charset=utf-8')
              res.setHeader('Cache-Control', 'no-store')
              res.end(JSON.stringify(payload))
              return this
            },
          }

          try {
            const { default: handler } = await server.ssrLoadModule('/api/chat.js')
            await handler(req, adapter)
          } catch (error) {
            server.config.logger.error(error)
            if (!res.writableEnded) {
              res.statusCode = 500
              res.end(JSON.stringify({ error: 'Chat endpoint failed.' }))
            }
          }
        })
      })
    },
  }
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  for (const key of ['AI_API_KEY', 'AI_BASE_URL', 'AI_MODEL']) {
    if (env[key]) process.env[key] = env[key]
  }
  return { plugins: [react(), chatDevRoute()] }
})
