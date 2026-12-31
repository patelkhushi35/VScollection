import cors from 'cors'
import express from 'express'
import { adminRouter } from './routes/adminRoutes.js'
import { appointmentRouter } from './routes/appointmentRoutes.js'
import { authRouter } from './routes/authRoutes.js'
import { orderRouter } from './routes/orderRoutes.js'
import { serviceRouter } from './routes/serviceRoutes.js'

const app = express()
const allowedOrigin = process.env.CLIENT_URL
const allowedOrigins = allowedOrigin
  ? [allowedOrigin, 'https://vscollection.onrender.com']
  : undefined

app.use(cors(allowedOrigins ? { origin: allowedOrigins } : {}))
app.use(express.json({ limit: '1mb' }))
app.use('/api/auth', authRouter)
app.use('/api/services', serviceRouter)
app.use('/api/orders', orderRouter)
app.use('/api/appointments', appointmentRouter)
app.use('/api/admin', adminRouter)
app.get('/api/health', (_request, response) => response.json({ status: 'ok' }))

app.use((request, response) => {
  response.status(404).json({ message: `Route not found: ${request.method} ${request.path}` })
})

app.use((error, _request, response, _next) => {
  const status = error.status || 500
  if (status >= 500) console.error(error)
  response.status(status).json({ message: status >= 500 ? 'An unexpected server error occurred.' : error.message })
})

export default app
