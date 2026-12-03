import { randomInt } from 'node:crypto'
import pg from 'pg'
import { pool } from '../db.js'
import type { ReservationInput } from './schema.js'

// No 0/O or 1/I so a reference read aloud or copied by hand stays unambiguous.
const REFERENCE_ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'
const UNIQUE_VIOLATION = '23505'
const MAX_ATTEMPTS = 5

function generateReference() {
  let code = ''
  for (let i = 0; i < 6; i++) {
    code += REFERENCE_ALPHABET[randomInt(REFERENCE_ALPHABET.length)]
  }
  return `VEY-${code}`
}

export async function insertReservation(input: ReservationInput) {
  for (let attempt = 0; attempt < MAX_ATTEMPTS; attempt++) {
    const reference = generateReference()

    try {
      const { rows } = await pool.query<{ reference: string }>(
        `INSERT INTO reservations
           (reference, mission_date, cabin, tier, full_name, email, guests, notes)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
         RETURNING reference`,
        [
          reference,
          input.missionDate,
          input.cabin,
          input.tier,
          input.fullName,
          input.email,
          input.guests,
          input.notes ?? null,
        ],
      )
      return rows[0]!.reference
    } catch (error) {
      const isCollision = error instanceof pg.DatabaseError && error.code === UNIQUE_VIOLATION
      if (!isCollision) throw error
    }
  }

  throw new Error('Could not generate a unique reservation reference')
}
