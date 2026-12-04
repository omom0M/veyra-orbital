import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'

gsap.registerPlugin(ScrollTrigger)

let instance: Lenis | null = null

// Lenis drives the scroll position; GSAP's ticker drives Lenis, and ScrollTrigger
// is told about every scroll so pinned scenes stay in sync.
export function startSmoothScroll() {
  const lenis = new Lenis({ lerp: 0.1 })
  const tick = (time: number) => lenis.raf(time * 1000)

  lenis.on('scroll', ScrollTrigger.update)
  gsap.ticker.add(tick)
  gsap.ticker.lagSmoothing(0)
  instance = lenis

  return () => {
    gsap.ticker.remove(tick)
    lenis.destroy()
    instance = null
  }
}

// Pinned sections add spacer height that ScrollTrigger only measures on refresh,
// so anything that scrolls to an element must refresh first.
export function refreshScroll() {
  ScrollTrigger.refresh()
}

export function scrollToTarget(target: HTMLElement | number) {
  if (instance) {
    instance.scrollTo(target, { duration: 1.4 })
  } else if (typeof target === 'number') {
    window.scrollTo({ top: target })
  } else {
    target.scrollIntoView()
  }
}
