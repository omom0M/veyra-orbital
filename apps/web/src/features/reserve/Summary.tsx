import { useWatch } from 'react-hook-form'
import { CABINS, MISSION_WINDOWS, TIERS } from './content'
import type { ReservationValues } from './schema'

type Values = Pick<ReservationValues, 'missionDate' | 'cabin' | 'tier' | 'guests'>

function summaryRows({ missionDate, cabin, tier, guests }: Partial<Values>) {
  return [
    { label: 'Departure', value: MISSION_WINDOWS.find((item) => item.date === missionDate)?.range },
    { label: 'Cabin', value: CABINS.find((item) => item.id === cabin)?.name },
    { label: 'Tier', value: TIERS.find((item) => item.id === tier)?.name },
    { label: 'Guests', value: guests ? String(guests) : undefined },
  ]
}

export function Summary() {
  const [missionDate, cabin, tier, guests] = useWatch<ReservationValues, ['missionDate', 'cabin', 'tier', 'guests']>({
    name: ['missionDate', 'cabin', 'tier', 'guests'],
  })

  return (
    <dl className="divide-y divide-ink/10 border-y border-ink/10">
      {summaryRows({ missionDate, cabin, tier, guests }).map((row) => (
        <div key={row.label} className="flex items-baseline justify-between py-4">
          <dt className="text-xs tracking-[0.18em] text-muted uppercase">{row.label}</dt>
          <dd className={row.value ? 'font-display text-2xl' : 'text-muted/50'}>{row.value ?? '—'}</dd>
        </div>
      ))}
    </dl>
  )
}
