import 'dotenv/config'
import mongoose from 'mongoose'
import app from './app.js'
import { Counter } from './models/Counter.js'
import { Service } from './models/Service.js'

const port = Number(process.env.PORT) || 5000

const defaultServices = [
  {
    name: 'Blouse tailoring',
    description: 'A considered fit, crafted around the way you move.',
    price: 800,
    category: 'Blouse',
    image: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=900&q=85',
  },
  {
    name: 'Suits & salwar',
    description: 'Everyday ease and occasion-ready finishing.',
    price: 1500,
    category: 'Suit',
    image: 'https://images.unsplash.com/photo-1597983073493-88cd35cf93b0?auto=format&fit=crop&w=900&q=85',
  },
  {
    name: 'Custom occasionwear',
    description: 'A one-of-one piece, made with you and for you.',
    price: 2500,
    category: 'Custom',
    image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=900&q=85',
  },
]

async function startServer() {
  if (!process.env.MONGODB_URI) {
    throw new Error('MONGODB_URI is required. Copy backend/.env.example to backend/.env and configure it.')
  }
  if (!process.env.JWT_SECRET || process.env.JWT_SECRET.length < 32) {
    throw new Error('JWT_SECRET must be set to a random string of at least 32 characters.')
  }

  await mongoose.connect(process.env.MONGODB_URI)
  await Service.bulkWrite(defaultServices.map((service) => ({
    updateOne: {
      filter: { name: service.name },
      update: { $setOnInsert: service },
      upsert: true,
    },
  })))
  await Counter.updateOne({ name: 'orders' }, { $setOnInsert: { value: 1000 } }, { upsert: true })
  app.listen(port, () => console.log(`VS Collection API listening on port ${port}`))
}

startServer().catch((error) => {
  console.error('Could not start the VS Collection API:', error.message)
  process.exitCode = 1
})
