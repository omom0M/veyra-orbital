import { useFrame, useThree } from '@react-three/fiber'
import { useEffect, useRef, type RefObject } from 'react'
import { MathUtils, type Group } from 'three'

export type GlobeTarget = { yaw: number; pitch: number } | null

const AUTO_ROTATE_SPEED = 0.06 // radians per second
const DRAG_SENSITIVITY = 0.0055
const MAX_PITCH = 1.1
const SETTLE_THRESHOLD = 0.002

const clampPitch = (pitch: number) => MathUtils.clamp(pitch, -MAX_PITCH, MAX_PITCH)

type Options = {
  // False under prefers-reduced-motion: no drifting, and frames are rendered on demand.
  animated: boolean
  target: GlobeTarget
}

// Drag to rotate with inertia, glide to a target place, and drift when idle.
export function useGlobeControls(group: RefObject<Group | null>, { animated, target }: Options) {
  const gl = useThree((state) => state.gl)
  const invalidate = useThree((state) => state.invalidate)

  const state = useRef({
    yaw: 0.9,
    pitch: 0.3,
    velocityYaw: 0,
    velocityPitch: 0,
    dragging: false,
    lastX: 0,
    lastY: 0,
    target: null as GlobeTarget,
  })

  useEffect(() => {
    state.current.target = target
    invalidate()
  }, [target, invalidate])

  useEffect(() => {
    const element = gl.domElement
    const s = state.current
    element.style.cursor = 'grab'

    function onDown(event: PointerEvent) {
      s.dragging = true
      s.target = null
      s.lastX = event.clientX
      s.lastY = event.clientY
      s.velocityYaw = 0
      s.velocityPitch = 0
      element.setPointerCapture(event.pointerId)
      element.style.cursor = 'grabbing'
    }

    function onMove(event: PointerEvent) {
      if (!s.dragging) return
      const dx = event.clientX - s.lastX
      const dy = event.clientY - s.lastY
      s.lastX = event.clientX
      s.lastY = event.clientY
      s.yaw += dx * DRAG_SENSITIVITY
      s.pitch = clampPitch(s.pitch + dy * DRAG_SENSITIVITY)
      s.velocityYaw = dx * DRAG_SENSITIVITY
      s.velocityPitch = dy * DRAG_SENSITIVITY
      invalidate()
    }

    // pointercancel fires when the browser takes over a vertical touch to scroll the page.
    function onUp() {
      s.dragging = false
      element.style.cursor = 'grab'
      invalidate()
    }

    element.addEventListener('pointerdown', onDown)
    element.addEventListener('pointermove', onMove)
    element.addEventListener('pointerup', onUp)
    element.addEventListener('pointercancel', onUp)

    return () => {
      element.removeEventListener('pointerdown', onDown)
      element.removeEventListener('pointermove', onMove)
      element.removeEventListener('pointerup', onUp)
      element.removeEventListener('pointercancel', onUp)
    }
  }, [gl, invalidate])

  useFrame((_, delta) => {
    const s = state.current
    const planet = group.current
    if (!planet) return

    let needsFrame = false

    if (!s.dragging) {
      if (s.target) {
        const ease = 1 - Math.exp(-4 * delta)
        // Take the shortest way around so the globe never spins the long way.
        const yawGap = MathUtils.euclideanModulo(s.target.yaw - s.yaw + Math.PI, Math.PI * 2) - Math.PI
        const pitchGap = s.target.pitch - s.pitch
        s.yaw += yawGap * ease
        s.pitch += pitchGap * ease
        if (Math.abs(yawGap) < SETTLE_THRESHOLD && Math.abs(pitchGap) < SETTLE_THRESHOLD) s.target = null
        needsFrame = s.target !== null
      } else {
        s.yaw += s.velocityYaw
        s.pitch = clampPitch(s.pitch + s.velocityPitch)
        const decay = Math.exp(-3.5 * delta)
        s.velocityYaw *= decay
        s.velocityPitch *= decay
        needsFrame = Math.abs(s.velocityYaw) + Math.abs(s.velocityPitch) > 0.0001
        if (animated) s.yaw += AUTO_ROTATE_SPEED * delta
      }
    }

    planet.rotation.set(s.pitch, s.yaw, 0)
    if (!animated && needsFrame) invalidate()
  })
}
