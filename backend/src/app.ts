import cors from 'cors'
import express from 'express'
import rateLimit from 'express-rate-limit'
import helmet from 'helmet'
import { bookingsRouter } from './routes/bookings.js'
import { carsRouter } from './routes/cars.js'
import { errorHandler } from './middleware/errorHandler.js'
import { reviewsRouter } from './routes/reviews.js'

export function createApp(clientOrigin: string) {
  const app = express()
  app.disable('x-powered-by')
  app.use(helmet())
  app.use(cors({ origin: clientOrigin, credentials: true }))
  app.use(express.json({ limit: '1mb' }))
  app.use('/api/bookings', rateLimit({ windowMs: 15 * 60 * 1000, limit: 20 }))

  app.get('/api/health', (_request, response) => {
    response.json({ data: { status: 'ok' } })
  })
  app.use('/api/cars', carsRouter)
  app.use('/api/bookings', bookingsRouter)
  app.use('/api/reviews', reviewsRouter)
  app.use((_request, response) => {
    response.status(404).json({ error: { message: 'Route not found.' } })
  })
  app.use(errorHandler)
  return app
}
