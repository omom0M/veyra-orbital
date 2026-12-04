import { useFormContext } from 'react-hook-form'
import { TextArea, TextField } from '../../../components/ui/TextField'
import type { ReservationValues } from '../schema'

export function StepDetails() {
  const {
    register,
    setValue,
    watch,
    formState: { errors },
  } = useFormContext<ReservationValues>()

  const guests = watch('guests')

  function changeGuests(next: number) {
    setValue('guests', Math.min(4, Math.max(1, next)), { shouldValidate: true })
  }

  return (
    <div className="space-y-8">
      <TextField
        label="Full name"
        autoComplete="name"
        error={errors.fullName?.message}
        {...register('fullName')}
      />

      <TextField
        label="Email"
        type="email"
        autoComplete="email"
        inputMode="email"
        error={errors.email?.message}
        {...register('email')}
      />

      <div role="group" aria-labelledby="guests-label">
        <span id="guests-label" className="mb-3 block text-xs tracking-[0.18em] text-muted uppercase">
          Guests
        </span>
        <div className="flex items-center gap-6">
          <button
            type="button"
            onClick={() => changeGuests(guests - 1)}
            disabled={guests <= 1}
            aria-label="Remove a guest"
            className="size-11 rounded-full border border-ink/25 text-xl transition-colors duration-500 hover:border-sunrise disabled:opacity-30 disabled:hover:border-ink/25"
          >
            −
          </button>
          <output aria-live="polite" className="w-6 text-center font-display text-4xl">
            {guests}
          </output>
          <button
            type="button"
            onClick={() => changeGuests(guests + 1)}
            disabled={guests >= 4}
            aria-label="Add a guest"
            className="size-11 rounded-full border border-ink/25 text-xl transition-colors duration-500 hover:border-sunrise disabled:opacity-30 disabled:hover:border-ink/25"
          >
            +
          </button>
        </div>
        {errors.guests ? (
          <p role="alert" className="mt-2 text-sm text-danger">
            {errors.guests.message}
          </p>
        ) : null}
      </div>

      <TextArea
        label="Anything we should know (optional)"
        hint="Dietary needs, celebrations, accessibility requests."
        error={errors.notes?.message}
        {...register('notes')}
      />
    </div>
  )
}
