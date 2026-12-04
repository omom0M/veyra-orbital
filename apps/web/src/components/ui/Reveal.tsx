import { motion, useReducedMotion } from 'motion/react'
import type { ReactNode } from 'react'
import { easeOutExpo } from '../../lib/motion'

type RevealProps = {
  children: ReactNode
  delay?: number
  className?: string
}

// Fades and lifts its content into place once it scrolls into view.
export function Reveal({ children, delay = 0, className }: RevealProps) {
  const reduce = useReducedMotion()

  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -80px 0px' }}
      transition={{ duration: 1.1, delay, ease: easeOutExpo }}
    >
      {children}
    </motion.div>
  )
}
