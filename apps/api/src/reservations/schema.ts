import { z } from 'zod'

export const CABINS = ['aurora', 'meridian', 'zenith'] as const
export const TIERS = ['voyager', 'resident', 'sovereign'] as const

export const reservationSchema = z.object({
  missionDate: z.iso
    .date({ error: 'Choose a valid mission date' })
    .refine((value) => value.startsWith('2031-'), {
      error: 'Flights depart in 2031',
    }),
  cabin: z.enum(CABINS, { error: 'Choose a cabin' }),
  tier: z.enum(TIERS, { error: 'Choose a mission tier' }),
  fullName: z
    .string()
    .trim()
    .min(2, { error: 'Enter your full name' })
    .max(80, { error: 'Name is too long' }),
  email: z
    .string()
    .trim()
    .toLowerCase()
    .max(254, { error: 'Email is too long' })
    .pipe(z.email({ error: 'Enter a valid email address' })),
  guests: z
    .number({ error: 'Enter the number of guests' })
    .int({ error: 'Guests must be a whole number' })
    .min(1, { error: 'At least one guest' })
    .max(4, { error: 'A cabin holds up to four guests' }),
  notes: z
    .string()
    .trim()
    .max(500, { error: 'Notes are limited to 500 characters' })
    .optional()
    .transform((value) => value || undefined),
})

export type ReservationInput = z.infer<typeof reservationSchema>
