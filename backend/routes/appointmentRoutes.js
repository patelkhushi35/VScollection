import { Router } from 'express'
import { Appointment } from '../models/Appointment.js'

export const appointmentRouter = Router()

appointmentRouter.post('/', async (request, response, next) => {
  try {
    const { service, date, time, notes, customerName, customerEmail, customerPhone } = request.body || {}
    if (![service, date, time, customerName, customerEmail, customerPhone].every((value) => typeof value === 'string' && value.trim())) {
      return response.status(400).json({ message: 'Name, email, phone, service, date, and preferred time are required.' })
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(customerEmail)) {
      return response.status(400).json({ message: 'Enter a valid email address.' })
    }
    const dateParts = /^(\d{4})-(\d{2})-(\d{2})$/.exec(date)
    const requestedDate = dateParts
      ? new Date(Number(dateParts[1]), Number(dateParts[2]) - 1, Number(dateParts[3]))
      : new Date(Number.NaN)
    const isValidDate = dateParts
      && requestedDate.getFullYear() === Number(dateParts[1])
      && requestedDate.getMonth() === Number(dateParts[2]) - 1
      && requestedDate.getDate() === Number(dateParts[3])
    if (!isValidDate || requestedDate < new Date(new Date().setHours(0, 0, 0, 0))) {
      return response.status(400).json({ message: 'Choose today or a future appointment date.' })
    }
    const appointment = await Appointment.create({
      customerName: customerName.trim(),
      customerEmail: customerEmail.trim().toLowerCase(),
      customerPhone: customerPhone.trim(),
      service: service.trim(),
      date: requestedDate,
      time,
      notes,
    })
    return response.status(201).json({ appointment })
  } catch (error) {
    return next(error)
  }
})
