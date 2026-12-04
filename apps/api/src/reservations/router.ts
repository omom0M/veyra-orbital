import { Router } from 'express'
import { validationError } from '../errors.js'
import { insertReservation } from './repository.js'
import { reservationSchema } from './schema.js'

type InsertReservation = typeof insertReservation

// The insert is injectable so the HTTP layer can be tested without a database.
export function createReservationsRouter(insert: InsertReservation = insertReservation) {
  const router = Router()

  router.post('/', async (req, res) => {
    const parsed = reservationSchema.safeParse(req.body)
    if (!parsed.success) throw validationError(parsed.error)

    const reference = await insert(parsed.data)
    res.status(201).json({ reference })
  })

  return router
}
