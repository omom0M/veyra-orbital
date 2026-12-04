import { Link } from 'react-router'
import { Reveal } from '../../components/ui/Reveal'
import { SectionHeader } from '../../components/ui/SectionHeader'
import { CABINS } from '../../content/offers'
import { EXPERIENCES, VIEWS } from './content'

function Cabins() {
  return (
    <div className="mt-20 grid gap-4 lg:grid-cols-3">
      {CABINS.map((cabin, index) => (
        <Reveal key={cabin.id} delay={index * 0.1}>
          <article className="flex h-full flex-col rounded-3xl border border-ink/10 bg-surface p-8">
            <h3 className="font-display text-4xl">{cabin.name}</h3>
            <p className="mt-4 leading-relaxed text-muted">{cabin.description}</p>

            <dl className="mt-8 divide-y divide-ink/10 border-y border-ink/10 text-sm">
              {[
                ['Sleeps', cabin.sleeps],
                ['Size', cabin.size],
                ['View', cabin.view],
              ].map(([label, value]) => (
                <div key={label} className="flex justify-between py-3">
                  <dt className="tracking-[0.18em] text-muted uppercase">{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>

            <Link
              to={`/reserve?cabin=${cabin.id}`}
              className="mt-8 inline-flex items-center gap-2 self-start text-sm tracking-[0.08em] transition-colors duration-500 hover:text-sunrise"
            >
              Reserve this cabin <span aria-hidden>→</span>
            </Link>
          </article>
        </Reveal>
      ))}
    </div>
  )
}

function Views() {
  return (
    <div className="mt-32">
      <Reveal>
        <h3 className="text-xs tracking-[0.3em] text-muted uppercase">The views</h3>
      </Reveal>
      <div className="mt-10 grid gap-8 sm:grid-cols-3">
        {VIEWS.map((view, index) => (
          <Reveal key={view.title} delay={index * 0.12}>
            <figure>
              <div
                aria-hidden
                className="aspect-[3/4] rounded-t-full border border-ink/15"
                style={{ background: view.background }}
              />
              <figcaption className="mt-5">
                <span className="font-display text-2xl">{view.title}</span>
                <span className="mt-1 block text-sm leading-relaxed text-muted">{view.caption}</span>
              </figcaption>
            </figure>
          </Reveal>
        ))}
      </div>
    </div>
  )
}

function Experiences() {
  return (
    <div className="mt-32">
      <Reveal>
        <h3 className="text-xs tracking-[0.3em] text-muted uppercase">The experiences</h3>
      </Reveal>
      <ol className="mt-10 divide-y divide-ink/10 border-y border-ink/10">
        {EXPERIENCES.map((experience, index) => (
          <li key={experience.title}>
            <Reveal className="group grid gap-3 py-8 md:grid-cols-[4rem_1fr_1fr] md:items-baseline md:gap-8">
              <span className="font-display text-2xl text-muted/60">0{index + 1}</span>
              <h4 className="font-display text-3xl transition-colors duration-500 group-hover:text-sunrise md:text-4xl">
                {experience.title}
              </h4>
              <p className="max-w-md leading-relaxed text-muted">{experience.body}</p>
            </Reveal>
          </li>
        ))}
      </ol>
    </div>
  )
}

export function Station() {
  return (
    <section
      id="station"
      aria-labelledby="station-title"
      className="mx-auto w-full max-w-[1600px] px-6 py-32 md:px-12 md:py-48"
    >
      <SectionHeader
        id="station-title"
        eyebrow="The station"
        title="Quiet rooms with the widest windows ever built."
        body="Six cabins, one observation ring and a crew who disappear when you want them to. Everything is designed to make the view the main event."
      />
      <Cabins />
      <Views />
      <Experiences />
    </section>
  )
}
