import { Router } from 'express'
import { requireAdmin, requireAuth } from '../middleware/authMiddleware.js'
import { Order } from '../models/Order.js'
import { orderStatuses } from './orderRoutes.js'

export const adminRouter = Router()
adminRouter.use(requireAuth, requireAdmin)

adminRouter.get('/orders', async (_request, response, next) => {
  try {
    const orders = await Order.find().populate('customer', 'name email phone').sort({ createdAt: -1 }).lean()
    return response.json({ orders })
  } catch (error) {
    return next(error)
  }
})

adminRouter.put('/orders/:id', async (request, response, next) => {
  try {
    const { status } = request.body || {}
    if (!orderStatuses.includes(status)) {
      return response.status(400).json({ message: 'Choose a valid order status.' })
    }
    const order = await Order.findByIdAndUpdate(request.params.id, { status }, { new: true, runValidators: true })
      .populate('customer', 'name email phone')
      .lean()
    if (!order) return response.status(404).json({ message: 'Order not found.' })
    return response.json({ order })
  } catch (error) {
    return next(error)
  }
})
