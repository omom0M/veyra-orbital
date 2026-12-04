import { z } from 'zod'
import { CABIN_IDS, TIER_IDS } from './content'

// Mirrors apps/api/src/reservations/schema.ts. Client validation is for UX;
// the server stays the source of truth.
export const reservationSchema = z.object({
  missionDate: z.iso
    .date({ error: 'Choose a departure window' })
    .refine((value) => value.startsWith('2031-'), { error: 'Flights depart in 2031' }),
  cabin: z.enum(CABIN_IDS, { error: 'Choose a cabin' }),
  tier: z.enum(TIER_IDS, { error: 'Choose a mission tier' }),
  fullName: z
    .string()
    .trim()
    .min(2, { error: 'Enter your full name' })
    .max(80, { error: 'Name is too long' }),
  email: z
    .string()
    .trim()
    .min(1, { error: 'Enter your email address' })
    .max(254, { error: 'Email is too long' })
    .pipe(z.email({ error: 'Enter a valid email address' })),
  guests: z.number().int().min(1, { error: 'At least one guest' }).max(4, { error: 'Up to four guests' }),
  notes: z.string().trim().max(500, { error: 'Notes are limited to 500 characters' }),
})

export type ReservationValues = z.infer<typeof reservationSchema>

// Which fields belong to which step, used to validate step by step.
export const STEP_FIELDS = [
  ['missionDate'],
  ['cabin', 'tier'],
  ['fullName', 'email', 'guests', 'notes'],
] as const satisfies readonly (readonly (keyof ReservationValues)[])[]
