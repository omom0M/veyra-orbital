import { motion, useReducedMotion } from 'motion/react'
import { easeOutExpo } from '../../lib/motion'

type Word = { text: string; italic?: boolean }

type RevealWordsProps = {
  words: Word[]
  delay?: number
  stagger?: number
}

// Each word slides up from behind a mask. The wrapper clips the motion; the
// padding/negative margin keeps descenders from being cut off.
export function RevealWords({ words, delay = 0, stagger = 0.09 }: RevealWordsProps) {
  const reduce = useReducedMotion()

  return (
    <>
      {words.map((word, index) => (
        <span key={`${word.text}-${index}`}>
          <span className="inline-block overflow-hidden pb-[0.14em] -mb-[0.14em] align-bottom">
            <motion.span
              className={`inline-block ${word.italic ? 'italic' : ''}`}
              initial={reduce ? false : { y: '110%' }}
              animate={{ y: 0 }}
              transition={{ duration: 1.1, delay: delay + index * stagger, ease: easeOutExpo }}
            >
              {word.text}
            </motion.span>
          </span>
          {index < words.length - 1 ? ' ' : null}
        </span>
      ))}
    </>
  )
}
