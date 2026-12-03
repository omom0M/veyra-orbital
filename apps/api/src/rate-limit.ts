import { rateLimit } from 'express-rate-limit'
import { ApiError } from './errors.js'

export function createWriteLimiter() {
  return rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 10,
    standardHeaders: 'draft-7',
    legacyHeaders: false,
    handler: (_req, _res, next) => {
      next(new ApiError(429, 'rate_limited', 'Too many requests, please try again in a few minutes'))
    },
  })
}
