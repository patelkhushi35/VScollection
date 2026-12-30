import { Router } from 'express'
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import { User } from '../models/User.js'

export const authRouter = Router()

function createToken(user) {
  return jwt.sign({ sub: user.id }, process.env.JWT_SECRET, { expiresIn: '7d' })
}

authRouter.post('/login', async (request, response, next) => {
  try {
    const { email, password } = request.body || {}
    if (typeof email !== 'string' || typeof password !== 'string') {
      return response.status(400).json({ message: 'Email and password are required.' })
    }
    const user = await User.findOne({ email: email.trim().toLowerCase() }).select('+password')
    if (!user || !(await bcrypt.compare(password, user.password)) || user.role !== 'admin') {
      return response.status(401).json({ message: 'Admin email or password is incorrect.' })
    }
    return response.json({
      token: createToken(user),
      user: { id: user.id, name: user.name, email: user.email, role: user.role },
    })
  } catch (error) {
    return next(error)
  }
})
