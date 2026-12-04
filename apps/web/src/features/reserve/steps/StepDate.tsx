import { useFormContext } from 'react-hook-form'
import { ChoiceCard } from '../../../components/ui/ChoiceCard'
import { MISSION_WINDOWS } from '../content'
import type { ReservationValues } from '../schema'

export function StepDate() {
  const {
    register,
    formState: { errors },
  } = useFormContext<ReservationValues>()

  return (
    <fieldset aria-describedby={errors.missionDate ? 'date-error' : undefined}>
      <legend className="sr-only">Mission date</legend>

      <div className="grid gap-3 sm:grid-cols-2">
        {MISSION_WINDOWS.map((window) => (
          <ChoiceCard
            key={window.date}
            value={window.date}
            title={window.month}
            description={window.range}
            {...register('missionDate')}
          />
        ))}
      </div>

      {errors.missionDate ? (
        <p id="date-error" role="alert" className="mt-4 text-sm text-danger">
          {errors.missionDate.message}
        </p>
      ) : null}
    </fieldset>
  )
}
