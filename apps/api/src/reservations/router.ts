import { Router } from 'express'
import { validationError } from '../errors.js'
import { insertReservation } from './repository.js'
import { reservationSchema } from './schema.js'

export const reservationsRouter = Router()

reservationsRouter.post('/', async (req, res) => {
  const parsed = reservationSchema.safeParse(req.body)
  if (!parsed.success) throw validationError(parsed.error)

  const reference = await insertReservation(parsed.data)
  res.status(201).json({ reference })
})
