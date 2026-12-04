import { motion, useReducedMotion } from 'motion/react'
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
        style={{
          background:
            'radial-gradient(ellipse 60% 40% at 50% 0%, #1d4272 0%, #0d2240 28%, #070f1c 55%, #05070b 80%)',
          boxShadow:
            '0 -2px 0 0 rgba(160, 200, 255, 0.35), 0 -30px 90px 0 rgba(111, 168, 255, 0.28), inset 0 40px 80px -20px rgba(111, 168, 255, 0.25)',
        }}
      />

      <motion.div
        className="absolute top-[24%] left-[64%] h-[24vh] w-[max(56vw,26rem)] -translate-x-1/2"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(255, 236, 205, 1) 0%, rgba(255, 170, 90, 0.75) 14%, rgba(242, 130, 60, 0.28) 38%, rgba(242, 130, 60, 0) 68%)',
          filter: 'blur(18px)',
          mixBlendMode: 'screen',
        }}
        initial={reduce ? false : { opacity: 0, scale: 0.6 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 3.2, delay: 0.6, ease: easeOutExpo }}
      />
    </motion.div>
  )
}
