import { Link } from 'react-router'
import { Reveal } from '../../components/ui/Reveal'
import { SectionHeader } from '../../components/ui/SectionHeader'
import { TIERS } from '../../content/offers'

export function Missions() {
  return (
    <section
      id="missions"
      aria-labelledby="missions-title"
      className="mx-auto w-full max-w-[1600px] px-6 py-32 md:px-12 md:py-48"
    >
      <SectionHeader
        id="missions-title"
        eyebrow="Missions"
        title="Three ways to spend a week above the world."
        body="Prices are per guest. Reserving a seat is free and non-binding; we will be in touch with deposit terms."
      />

      <div className="mt-20 grid gap-4 lg:grid-cols-3">
        {TIERS.map((tier, index) => (
          <Reveal key={tier.id} delay={index * 0.1} className="h-full">
            <article
              className={`flex h-full flex-col rounded-3xl border p-8 md:p-10 ${
                tier.featured ? 'border-sunrise/60 bg-sunrise/[0.04]' : 'border-ink/10 bg-surface'
              }`}
            >
              <div className="flex items-start justify-between gap-4">
                <h3 className="font-display text-4xl">{tier.name}</h3>
                {tier.featured ? (
                  <span className="rounded-full border border-sunrise/50 px-3 py-1 text-[11px] tracking-[0.18em] text-sunrise uppercase">
                    Recommended
                  </span>
                ) : null}
              </div>
              <p className="mt-3 text-muted">{tier.description}</p>

              <p className="mt-10">
                <span className="text-xs tracking-[0.18em] text-muted uppercase">From </span>
                <span className="font-display text-6xl">{tier.price}</span>
              </p>

              <ul className="mt-10 flex-1 space-y-4 border-t border-ink/10 pt-8 text-sm leading-relaxed">
                {tier.features.map((feature) => (
                  <li key={feature} className="flex gap-3">
                    <span aria-hidden className="mt-2 size-1 shrink-0 rounded-full bg-sunrise" />
                    {feature}
                  </li>
                ))}
              </ul>

              <Link
                to={`/reserve?tier=${tier.id}`}
                className={`mt-10 rounded-full px-8 py-4 text-center text-sm tracking-[0.08em] transition-colors duration-500 ${
                  tier.featured
                    ? 'bg-ink text-space hover:bg-sunrise'
                    : 'border border-ink/25 hover:border-sunrise hover:text-sunrise'
                }`}
              >
                Reserve {tier.name}
              </Link>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
