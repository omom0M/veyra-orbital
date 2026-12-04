import { useReducedMotion } from 'motion/react'
import { lazy, Suspense, useMemo, useState } from 'react'
import { Reveal } from '../../components/ui/Reveal'
import { SectionHeader } from '../../components/ui/SectionHeader'
import { useInViewport } from '../../lib/useInViewport'
import { useNearViewport } from '../../lib/useNearViewport'
import { hasWebGL } from '../../lib/webgl'
import { PLACES, placeRotation } from './places'
import type { GlobeTarget } from './useGlobeControls'

// three.js is only downloaded when the section is about to scroll into view.
const EarthScene = lazy(() => import('./EarthScene'))

// Shown while the 3D scene loads, and as the fallback when WebGL is unavailable.
function StaticEarth() {
  return (
    <div
      aria-hidden
      className="absolute inset-[14%] rounded-full"
      style={{
        background: 'radial-gradient(circle at 70% 35%, #3e7bc2 0%, #1d4272 30%, #0a1a33 62%, #05070b 100%)',
        boxShadow: '0 0 90px 10px rgba(111, 168, 255, 0.22)',
      }}
    />
  )
}

export function EarthSection() {
  const reduce = useReducedMotion()
  const { ref: nearRef, near } = useNearViewport<HTMLDivElement>('400px')
  const { ref: viewRef, inView } = useInViewport<HTMLDivElement>('100px')
  const webgl = useMemo(() => hasWebGL(), [])

  const [activeId, setActiveId] = useState<string | null>(null)
  const [target, setTarget] = useState<GlobeTarget>(null)

  function focusPlace(id: string) {
    const place = PLACES.find((item) => item.id === id)
    if (!place) return
    setActiveId(id)
    // A fresh object each time, so choosing the same place again re-centres it.
    setTarget({ ...placeRotation(place) })
  }

  return (
    <section
      id="earth"
      aria-labelledby="earth-title"
      className="mx-auto w-full max-w-[1600px] px-6 py-32 md:px-12 md:py-48"
    >
      <SectionHeader
        id="earth-title"
        eyebrow="Your window"
        title="Hold the planet in your hands."
        body="Drag to turn the Earth, or choose a place and we will take you there."
      />

      <div className="mt-16 grid items-center gap-12 lg:grid-cols-[minmax(0,4fr)_minmax(0,6fr)] lg:gap-20">
        <Reveal>
          <ul className="divide-y divide-ink/10 border-y border-ink/10">
            {PLACES.map((place) => {
              const active = place.id === activeId
              return (
                <li key={place.id}>
                  <button
                    type="button"
                    aria-pressed={active}
                    onClick={() => focusPlace(place.id)}
                    className="group w-full py-7 text-left"
                  >
                    <span
                      className={`font-display text-3xl transition-colors duration-500 md:text-4xl ${
                        active ? 'text-sunrise' : 'group-hover:text-sunrise'
                      }`}
                    >
                      {place.title}
                    </span>
                    <span className="mt-3 block max-w-md leading-relaxed text-muted">{place.body}</span>
                  </button>
                </li>
              )
            })}
          </ul>
        </Reveal>

        <div>
          <div
            ref={(node) => {
              nearRef.current = node
              viewRef.current = node
            }}
            role="img"
            aria-label="An interactive 3D model of the Earth with the station in orbit. Drag to rotate, or use the places on the left."
            className="relative mx-auto aspect-square w-full max-w-[760px] [mask-image:radial-gradient(circle,black_56%,transparent_71%)]"
          >
            {near && webgl ? (
              <Suspense fallback={<StaticEarth />}>
                {/* Off-screen the canvas drops to on-demand rendering, so scrolling past it costs nothing. */}
                <EarthScene animated={!reduce && inView} target={target} />
              </Suspense>
            ) : (
              <StaticEarth />
            )}
          </div>
          <p className="mt-2 text-center text-xs tracking-[0.2em] text-muted uppercase">
            {webgl ? 'Drag to rotate' : '3D view unavailable on this device'}
          </p>
        </div>
      </div>
    </section>
  )
}
