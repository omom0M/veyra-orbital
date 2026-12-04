import { motion, useReducedMotion } from 'motion/react'
import { Link } from 'react-router'
import { easeOutExpo } from '../../lib/motion'
import { RevealWords } from '../ui/RevealWords'
import { EarthLimb } from './EarthLimb'
import { Starfield } from './Starfield'

const headlineLines = [
  [{ text: 'A' }, { text: 'week' }, { text: 'above', italic: true }],
  [{ text: 'the' }, { text: 'world.' }],
]

export function Hero() {
  const reduce = useReducedMotion()

  const fadeUp = (delay: number) => ({
    initial: reduce ? (false as const) : { opacity: 0, y: 16 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 1.2, delay, ease: easeOutExpo },
  })

  return (
    <section className="relative isolate flex min-h-svh flex-col overflow-hidden">
      <Starfield />
      <EarthLimb />

      <div className="relative z-10 mx-auto flex w-full max-w-[1600px] flex-1 flex-col justify-center px-6 pt-28 pb-32 md:px-12">
        <motion.p
          className="mb-8 text-xs tracking-[0.3em] text-sunrise uppercase"
          {...fadeUp(0.3)}
        >
          <span className="hidden sm:inline">Private orbital stays · </span>First flights 2031
        </motion.p>

        <h1 className="font-display text-[clamp(3.75rem,min(10vw,15vh),9.5rem)] leading-[0.95] tracking-[-0.02em]">
          {headlineLines.map((line, index) => (
            <span key={index} className="block">
              <RevealWords words={line} delay={0.2 + index * 0.27} />
            </span>
          ))}
        </h1>

        <motion.p className="mt-8 max-w-md text-base leading-relaxed text-muted" {...fadeUp(1.5)}>
          A private station, four hundred kilometres above Earth. Seven nights of silence, light and
          the curve of the planet.
        </motion.p>

        <motion.div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4" {...fadeUp(1.8)}>
          <Link to="/reserve"
            className="rounded-full bg-ink px-8 py-4 text-sm tracking-[0.08em] text-space transition-colors duration-500 hover:bg-sunrise"
          >
            Reserve a seat
          </Link>
          <Link to="/#journey"
            className="text-sm tracking-[0.08em] text-muted transition-colors duration-500 hover:text-ink"
          >
            Explore the journey
          </Link>
        </motion.div>
      </div>

      <motion.dl
        className="relative z-10 mx-auto flex w-full max-w-[1600px] justify-between gap-6 px-6 pb-8 text-[11px] tracking-[0.2em] text-muted uppercase md:px-12"
        {...fadeUp(2.2)}
      >
        <div>
          <dt className="sr-only">Altitude</dt>
          <dd>400 km above Earth</dd>
        </div>
        <div className="hidden sm:block">
          <dt className="sr-only">Duration</dt>
          <dd>7 nights</dd>
        </div>
        <div className="hidden sm:block">
          <dt className="sr-only">Capacity</dt>
          <dd>12 guests per mission</dd>
        </div>
      </motion.dl>
    </section>
  )
}

