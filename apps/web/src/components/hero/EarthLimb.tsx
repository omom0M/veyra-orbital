import { motion, useReducedMotion } from 'motion/react'
import { EARTH_DISC_STYLE, SUNRISE_STYLE } from '../../lib/earth-styles'
import { easeOutExpo } from '../../lib/motion'

export function EarthLimb() {
  const reduce = useReducedMotion()

  return (
    <motion.div
      aria-hidden
      className="pointer-events-none absolute inset-x-0 bottom-0 h-[60vh] overflow-hidden"
      initial={reduce ? false : { y: '16%', opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 2.6, ease: easeOutExpo }}
    >
      <div
        className="absolute top-[30%] left-1/2 aspect-square w-[240vw] -translate-x-1/2 rounded-full"
        style={EARTH_DISC_STYLE}
      />

      <motion.div
        className="absolute top-[24%] left-[64%] h-[24vh] w-[max(56vw,26rem)] -translate-x-1/2"
        style={SUNRISE_STYLE}
        initial={reduce ? false : { opacity: 0, scale: 0.6 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 3.2, delay: 0.6, ease: easeOutExpo }}
      />
    </motion.div>
  )
}
