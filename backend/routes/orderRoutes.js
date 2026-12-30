import { Router } from 'express'
import { Counter } from '../models/Counter.js'
import { Order } from '../models/Order.js'
import { Service } from '../models/Service.js'

export const orderRouter = Router()
export const orderStatuses = ['Pending', 'Accepted', 'In Progress', 'Ready', 'Delivered']

orderRouter.post('/', async (request, response, next) => {
  try {
    const {
      service: serviceId,
      measurements,
      deliveryDate,
      customerName,
      customerEmail,
      customerPhone,
    } = request.body || {}
    if (!serviceId || typeof serviceId !== 'string') {
      return response.status(400).json({ message: 'Choose a service to place an order.' })
    }
    if (![customerName, customerEmail, customerPhone].every((value) => typeof value === 'string' && value.trim())) {
      return response.status(400).json({ message: 'Name, email, and phone are required to place an order.' })
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(customerEmail)) {
      return response.status(400).json({ message: 'Enter a valid email address.' })
    }
    const service = await Service.findOne({ _id: serviceId, active: true })
    if (!service) return response.status(404).json({ message: 'That service is unavailable.' })

    const counter = await Counter.findOneAndUpdate(
      { name: 'orders' },
      { $inc: { value: 1 } },
      { new: true },
    )
    if (!counter) return next(new Error('Order number sequence is not initialized.'))
    const order = await Order.create({
      orderId: `VSC-${counter.value}`,
      customerName: customerName.trim(),
      customerEmail: customerEmail.trim().toLowerCase(),
      customerPhone: customerPhone.trim(),
      service: service.name,
      measurements,
      price: service.price,
      deliveryDate,
    })
    return response.status(201).json({ order })
  } catch (error) {
    return next(error)
  }
})
