import { useEffect, useRef, useState } from 'react'

// Unlike useNearViewport this follows the element in both directions, so heavy
// work (a WebGL render loop) can stop as soon as it is scrolled out of sight.
export function useInViewport<T extends Element>(margin = '0px') {
  const ref = useRef<T>(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const element = ref.current
    if (!element) return

    const observer = new IntersectionObserver(([entry]) => setInView(entry?.isIntersecting ?? false), {
      rootMargin: margin,
    })
    observer.observe(element)

    return () => observer.disconnect()
  }, [margin])

  return { ref, inView }
}
