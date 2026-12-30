import jwt from 'jsonwebtoken'
import { User } from '../models/User.js'

export async function requireAuth(request, response, next) {
  const [scheme, token] = (request.headers.authorization || '').split(' ')
  if (scheme !== 'Bearer' || !token) {
    return response.status(401).json({ message: 'Please sign in to continue.' })
  }

  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET)
    const user = await User.findById(payload.sub).select('name email phone role')
    if (!user) return response.status(401).json({ message: 'Your account is no longer available. Please sign in again.' })
    request.user = user
    return next()
  } catch (error) {
    if (error.name === 'JsonWebTokenError' || error.name === 'TokenExpiredError') {
      return response.status(401).json({ message: 'Your session has expired. Please sign in again.' })
    }
    return next(error)
  }
}

export function requireAdmin(request, response, next) {
  if (request.user?.role !== 'admin') {
    return response.status(403).json({ message: 'Admin access is required.' })
  }
  return next()
}
