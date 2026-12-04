import { useEffect, useRef } from 'react'
import { motion, useReducedMotion } from 'motion/react'

type Star = { x: number; y: number; radius: number; base: number; speed: number; phase: number }

function createStars(width: number, height: number): Star[] {
  const count = Math.min(180, Math.floor((width * height) / 8000))

  return Array.from({ length: count }, () => ({
    x: Math.random() * width,
    y: Math.random() * height,
    radius: Math.random() * 1.1 + 0.2,
    base: Math.random() * 0.5 + 0.25,
    speed: Math.random() * 0.6 + 0.2,
    phase: Math.random() * Math.PI * 2,
  }))
}

export function Starfield() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const reduce = useReducedMotion()

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return

    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    let width = 0
    let height = 0
    let stars: Star[] = []
    let frame = 0
    let visible = true

    function draw(time: number) {
      if (!ctx) return
      ctx.clearRect(0, 0, width, height)
      ctx.fillStyle = '#e8ecf2'

      for (const star of stars) {
        const twinkle = reduce ? 0 : Math.sin(time * 0.001 * star.speed + star.phase) * 0.25
        ctx.globalAlpha = Math.min(1, Math.max(0, star.base + twinkle))
        ctx.beginPath()
        ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2)
        ctx.fill()
      }
    }

    function resize() {
      if (!canvas || !ctx) return
      const rect = canvas.getBoundingClientRect()
      width = rect.width
      height = rect.height
      canvas.width = width * dpr
      canvas.height = height * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      stars = createStars(width, height)
      draw(0)
    }

    // A slow twinkle does not need 60fps; ~30fps halves the main-thread cost on weak phones.
    let lastDraw = 0
    function tick(time: number) {
      if (visible && time - lastDraw >= 33) {
        lastDraw = time
        draw(time)
      }
      frame = requestAnimationFrame(tick)
    }

    resize()
    const resizeObserver = new ResizeObserver(resize)
    resizeObserver.observe(canvas)

    // Skip drawing while the hero is scrolled out of view.
    const visibilityObserver = new IntersectionObserver(([entry]) => {
      visible = entry?.isIntersecting ?? true
    })
    visibilityObserver.observe(canvas)

    if (!reduce) frame = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(frame)
      resizeObserver.disconnect()
      visibilityObserver.disconnect()
    }
  }, [reduce])

  return (
    <motion.div
      aria-hidden
      className="absolute inset-0"
      initial={reduce ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 2, ease: 'easeOut' }}
    >
      <canvas ref={canvasRef} className="h-full w-full" />
    </motion.div>
  )
}
