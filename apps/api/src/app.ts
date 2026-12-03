import cors from 'cors'
import express from 'express'
import helmet from 'helmet'
import { errorHandler, notFoundHandler } from './errors.js'
import { createWriteLimiter } from './rate-limit.js'
import { reservationsRouter } from './reservations/router.js'

export function createApp() {
  const app = express()

  // Railway sits behind one proxy; without this every request looks like the same IP.
  app.set('trust proxy', 1)

  app.use(helmet())
  app.use(cors({ origin: process.env.WEB_ORIGIN ?? 'http://localhost:5173' }))
  app.use(express.json({ limit: '10kb' }))

  app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok' })
  })

  app.post('/api/reservations', createWriteLimiter())
  app.use('/api/reservations', reservationsRouter)

  app.use(notFoundHandler)
  app.use(errorHandler)

  return app
}
