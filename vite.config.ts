import path from 'path'
import { defineConfig, loadEnv, type Plugin } from 'vite'
import tailwindcss from '@tailwindcss/vite'

// 豆包 API 代理中间件——保护 API key 不暴露到前端
function doubaoProxy(apiKey: string, endpointId: string): Plugin {
  return {
    name: 'doubao-proxy',
    configureServer(server) {
      server.middlewares.use('/api/chat', async (req, res) => {
        if (req.method !== 'POST') {
          res.statusCode = 405
          res.end(JSON.stringify({ error: 'Method not allowed' }))
          return
        }

        let body = ''
        req.on('data', (chunk) => { body += chunk })
        req.on('end', async () => {
          try {
            if (!apiKey || !endpointId) {
              res.statusCode = 500
              res.setHeader('Content-Type', 'application/json')
              res.end(JSON.stringify({ error: '请在 .env 中配置 DOUBAO_API_KEY 和 DOUBAO_ENDPOINT_ID' }))
              return
            }

            const requestBody = JSON.parse(body)
            const response = await fetch('https://ark.cn-beijing.volces.com/api/v3/chat/completions', {
              method: 'POST',
              headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${apiKey}`,
              },
              body: JSON.stringify({
                model: endpointId,
                messages: requestBody.messages,
                temperature: 0.7,
                max_tokens: 500,
              }),
            })

            const data = await response.json()
            res.statusCode = response.status
            res.setHeader('Content-Type', 'application/json')
            res.end(JSON.stringify(data))
          } catch (err) {
            res.statusCode = 500
            res.setHeader('Content-Type', 'application/json')
            res.end(JSON.stringify({ error: 'Proxy error: ' + String(err) }))
          }
        })
      })
    },
  }
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  return {
    base: '/personal-website/',
    plugins: [tailwindcss(), doubaoProxy(env.DOUBAO_API_KEY || '', env.DOUBAO_ENDPOINT_ID || '')],
    resolve: {
      alias: {
        '@': path.resolve(import.meta.dirname, 'src'),
      },
    },
    server: {
      port: 5173,
      open: '/',
    },
  }
})
