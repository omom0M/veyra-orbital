import { motion, useReducedMotion } from 'motion/react'
import { easeOutExpo } from '../../lib/motion'

const LABELS = ['Date', 'Cabin', 'Guests', 'Confirmed']

export function StepIndicator({ current }: { current: number }) {
  const reduce = useReducedMotion()
  const progress = current / (LABELS.length - 1)

  return (
    <div>
      <div className="relative h-px bg-ink/15">
        <motion.div
          className="absolute inset-y-0 left-0 w-full origin-left bg-sunrise"
          initial={false}
          animate={{ scaleX: progress }}
          transition={{ duration: reduce ? 0 : 0.8, ease: easeOutExpo }}
        />
      </div>

      <ol className="mt-4 flex justify-between text-xs tracking-[0.18em] uppercase">
        {LABELS.map((label, index) => (
          <li
            key={label}
            aria-current={index === current ? 'step' : undefined}
            className={index <= current ? 'text-ink' : 'text-muted/60'}
          >
            <span className="sr-only">Step {index + 1}: </span>
            {label}
          </li>
        ))}
      </ol>
    </div>
  )
}
