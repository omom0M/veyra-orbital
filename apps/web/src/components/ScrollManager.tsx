import { useReducedMotion } from 'motion/react'
import { useEffect } from 'react'
import { useLocation } from 'react-router'
import { scrollToTarget, startSmoothScroll } from '../lib/smooth-scroll'

// Starts smooth scrolling (unless the visitor prefers reduced motion) and makes
// route changes and #hash links land where they should.
export function ScrollManager() {
  const reduce = useReducedMotion()
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (reduce) return
    return startSmoothScroll()
  }, [reduce])

  useEffect(() => {
    const target = hash ? document.getElementById(hash.slice(1)) : null
    scrollToTarget(target ?? 0)
  }, [pathname, hash])

  return null
}
