import { useEffect, useRef, useState } from 'react'

// Becomes true (and stays true) once the element is within `margin` of the viewport.
// Used to start loading heavy code shortly before it is needed.
export function useNearViewport<T extends Element>(margin = '300px') {
  const ref = useRef<T>(null)
  const [near, setNear] = useState(false)

  useEffect(() => {
    const element = ref.current
    if (!element) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setNear(true)
          observer.disconnect()
        }
      },
      { rootMargin: margin },
    )
    observer.observe(element)

    return () => observer.disconnect()
  }, [margin])

  return { ref, near }
}
