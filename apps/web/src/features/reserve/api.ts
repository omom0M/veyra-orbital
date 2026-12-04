import type { ReservationValues } from './schema'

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

  const data = await response.json().catch(() => null)

  if (response.ok && typeof data?.reference === 'string') return data.reference

  const kind: ReservationErrorKind =
    response.status === 400 ? 'validation' : response.status === 429 ? 'rate-limit' : 'server'

  throw new ReservationError(
    data?.error?.message ?? 'Something went wrong on our side. Please try again.',
    kind,
    data?.error?.fields,
  )
}
