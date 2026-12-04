import { useFormContext } from 'react-hook-form'
import { ChoiceCard } from '../../../components/ui/ChoiceCard'
import { CABINS, TIERS } from '../content'
import type { ReservationValues } from '../schema'

export function StepCabin() {
  const {
    register,
    formState: { errors },
  } = useFormContext<ReservationValues>()

  return (
    <div className="space-y-10">
      <fieldset aria-describedby={errors.cabin ? 'cabin-error' : undefined}>
        <legend className="mb-4 text-xs tracking-[0.18em] text-muted uppercase">Cabin</legend>
        <div className="grid gap-3">
          {CABINS.map((cabin) => (
            <ChoiceCard
              key={cabin.id}
              value={cabin.id}
              title={cabin.name}
              description={cabin.description}
              {...register('cabin')}
            />
          ))}
        </div>
        {errors.cabin ? (
          <p id="cabin-error" role="alert" className="mt-4 text-sm text-danger">
            {errors.cabin.message}
          </p>
        ) : null}
      </fieldset>

      <fieldset aria-describedby={errors.tier ? 'tier-error' : undefined}>
        <legend className="mb-4 text-xs tracking-[0.18em] text-muted uppercase">Mission tier</legend>
        <div className="grid gap-3 sm:grid-cols-3">
          {TIERS.map((tier) => (
            <ChoiceCard
              key={tier.id}
              value={tier.id}
              title={tier.name}
              description={tier.description}
              {...register('tier')}
            />
          ))}
        </div>
        {errors.tier ? (
          <p id="tier-error" role="alert" className="mt-4 text-sm text-danger">
            {errors.tier.message}
          </p>
        ) : null}
      </fieldset>
    </div>
  )
}
