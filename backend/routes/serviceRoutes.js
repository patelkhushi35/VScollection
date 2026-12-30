import { Router } from 'express'
import { Service } from '../models/Service.js'

export const serviceRouter = Router()

serviceRouter.get('/', async (_request, response, next) => {
  try {
    const services = await Service.find({ active: true }).sort({ name: 1 }).lean()
    return response.json({ services })
  } catch (error) {
    return next(error)
  }
})
