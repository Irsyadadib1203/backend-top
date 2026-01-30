import Fastify from 'fastify'
import dotenv from 'dotenv'
import topupRoute from './routes/topup.js'
import gameRoute from './routes/games.js'

dotenv.config()

const app = Fastify({ logger: true })

app.register(topupRoute, { prefix: '/api' })
app.register(gameRoute, { prefix: '/api' })

app.get('/', async () => {
  return { status: 'ok', service: 'TopUp Backend' }
})

const start = async () => {
  try {
    await app.listen({
      port: process.env.PORT,
      host: '0.0.0.0'
    })
  } catch (err) {
    app.log.error(err)
    process.exit(1)
  }
}

start()
