import { useGSAP } from '@gsap/react'
import { useReducedMotion } from 'motion/react'
import { useRef } from 'react'
import { Scene } from './Scene'
import { SCENES } from './scenes'
import { buildJourneyTimeline } from './timeline'

function JourneyPinned() {
  const rootRef = useRef<HTMLElement>(null)
  const altitudeRef = useRef<HTMLSpanElement>(null)

  useGSAP(
    () => {
      if (!rootRef.current) return
      buildJourneyTimeline(rootRef.current, { altitude: altitudeRef.current })
    },
    { scope: rootRef },
  )

  return (
    <section ref={rootRef} id="journey" aria-label="The journey" className="relative h-svh overflow-hidden">
      {SCENES.map((scene, index) => (
        <Scene key={scene.id} index={index} layout="stacked" />
      ))}

      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20">
        <div className="mx-auto flex w-full max-w-[1600px] flex-col gap-3 px-6 pb-8 sm:flex-row sm:items-end sm:justify-between md:px-12">
          <ol className="flex gap-5 text-[11px] tracking-[0.2em] uppercase md:gap-8">
            {SCENES.map((scene, index) => (
              <li
                key={scene.id}
                data-rail-item
                data-active={index === 0}
                className="text-muted/50 transition-colors duration-500 data-[active=true]:text-ink"
              >
                {scene.label}
              </li>
            ))}
          </ol>

          <p className="text-[11px] tracking-[0.2em] text-muted uppercase">
            Altitude{' '}
            <span ref={altitudeRef} className="inline-block min-w-[3ch] text-right text-ink tabular-nums">
              0
            </span>{' '}
            km
          </p>
        </div>
      </div>
    </section>
  )
}

// With reduced motion there is no pin, scrub or parallax: the four scenes simply stack as sections.
function JourneyStatic() {
  return (
    <section id="journey" aria-label="The journey">
      {SCENES.map((scene, index) => (
        <Scene key={scene.id} index={index} layout="flow" />
      ))}
    </section>
  )
}

export function Journey() {
  const reduce = useReducedMotion()
  return reduce ? <JourneyStatic /> : <JourneyPinned />
}
