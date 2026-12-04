import { z } from 'zod'
import type { ReservationValues } from './schema'

// The API's two response shapes. Parsing them (instead of reading an `any`) means a
// malformed response becomes a handled error rather than a crash.
const successSchema = z.object({ reference: z.string() })
const errorSchema = z.object({
  error: z.object({
    message: z.string(),
    fields: z.record(z.string(), z.string()).optional(),
  }),
})

const API_URL = import.meta.env.VITE_API_URL ?? ''

export type ReservationErrorKind = 'validation' | 'rate-limit' | 'server' | 'network'

export class ReservationError extends Error {
  readonly kind: ReservationErrorKind
  readonly fields?: Record<string, string>

  constructor(message: string, kind: ReservationErrorKind, fields?: Record<string, string>) {
    super(message)
    this.kind = kind
    this.fields = fields
  }
}

export async function submitReservation(values: ReservationValues): Promise<string> {
  let response: Response

  try {
    response = await fetch(`${API_URL}/api/reservations`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify(values),
    })
  } catch {
    throw new ReservationError(
      'We could not reach the server. Check your connection and try again.',
      'network',
    )
  }

  const body: unknown = await response.json().catch(() => null)

  const success = successSchema.safeParse(body)
  if (response.ok && success.success) return success.data.reference

  const failure = errorSchema.safeParse(body)
  const kind: ReservationErrorKind =
    response.status === 400 ? 'validation' : response.status === 429 ? 'rate-limit' : 'server'

  throw new ReservationError(
    failure.success ? failure.data.error.message : 'Something went wrong on our side. Please try again.',
    kind,
    failure.success ? failure.data.error.fields : undefined,
  )
}
