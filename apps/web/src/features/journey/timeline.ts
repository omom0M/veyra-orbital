import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SCENES } from './scenes'

gsap.registerPlugin(ScrollTrigger)

const SCENE_COUNT = SCENES.length
const ORBIT_ALTITUDE_KM = 400

type Hud = {
  altitude: HTMLElement | null
}

// One timeline, one unit per scene, scrubbed by scroll while the stage is pinned.
// Within each unit: 0-0.25 enter, 0.25-0.7 live animation, 0.7-1 hand over to the next.
export function buildJourneyTimeline(root: HTMLElement, hud: Hud) {
  const all = (selector: string) => Array.from(root.querySelectorAll<HTMLElement>(selector))
  const scenes = all('[data-scene]')
  const railItems = all('[data-rail-item]')
  const inScene = (id: string, selector: string) => all(`[data-scene="${id}"] ${selector}`)

  const state = { altitude: 0 }
  const renderAltitude = () => {
    if (hud.altitude) hud.altitude.textContent = String(Math.round(state.altitude))
  }

  gsap.set(scenes.slice(1), { autoAlpha: 0 })

  const timeline = gsap.timeline({
    defaults: { ease: 'none' },
    scrollTrigger: {
      trigger: root,
      start: 'top top',
      end: `+=${SCENE_COUNT * 100}%`,
      pin: true,
      scrub: 0.6,
      onUpdate(self) {
        const active = Math.min(SCENE_COUNT - 1, Math.floor(self.progress * SCENE_COUNT))
        railItems.forEach((item, index) => {
          item.dataset.active = String(index === active)
        })
      },
    },
  })

  // Crossfade between scenes and slide the copy in and out.
  SCENES.forEach((_, index) => {
    const scene = scenes[index]
    const next = scenes[index + 1]
    const copy = scene?.querySelector('[data-copy]')
    const nextCopy = next?.querySelector('[data-copy]')
    if (!scene || !copy) return

    if (next && nextCopy) {
      timeline.to(scene, { autoAlpha: 0, duration: 0.3 }, index + 0.7)
      timeline.to(copy, { y: -48, duration: 0.3, ease: 'power2.in' }, index + 0.7)
      timeline.fromTo(next, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.3 }, index + 0.7)
      timeline.fromTo(
        nextCopy,
        { autoAlpha: 0, y: 48 },
        { autoAlpha: 1, y: 0, duration: 0.3, ease: 'power2.out' },
        index + 0.85,
      )
    }
  })

  // 01 Launch: the world falls away. Streaks rush past, the ground glow sinks.
  inScene('launch', '[data-streak]').forEach((streak) => {
    const speed = Number(streak.dataset.speed ?? 1)
    timeline.fromTo(streak, { yPercent: -150 }, { yPercent: 150 + 260 * speed, duration: 1 }, 0)
  })
  timeline.to(inScene('launch', '[data-launch-glow]'), { yPercent: 70, scaleY: 0.4, opacity: 0, duration: 1 }, 0)
  timeline.to(state, { altitude: ORBIT_ALTITUDE_KM, duration: 1, ease: 'power2.out', onUpdate: renderAltitude }, 0)

  // 02 Orbit: the planet rises and the sun sweeps across its edge.
  timeline.fromTo(inScene('orbit', '[data-earth]'), { yPercent: 45 }, { yPercent: 0, duration: 0.7, ease: 'power2.out' }, 0.8)
  timeline.fromTo(inScene('orbit', '[data-sun]'), { xPercent: -190, opacity: 0.2 }, { xPercent: 20, opacity: 1, duration: 1 }, 1)

  // 03 Station: the structure draws itself, then its windows light up.
  timeline.fromTo(inScene('station', '[data-station]'), { scale: 0.78, rotation: -5 }, { scale: 1, rotation: 0, duration: 1 }, 2)
  timeline.fromTo(
    inScene('station', '[data-station-path]'),
    { strokeDashoffset: 1 },
    { strokeDashoffset: 0, duration: 0.55, stagger: 0.03, ease: 'power1.inOut' },
    2.05,
  )
  timeline.fromTo(
    inScene('station', '[data-station-windows]'),
    { opacity: 0 },
    { opacity: 1, duration: 0.25 },
    2.6,
  )

  // 04 Return: re-entry fire builds, then softens into a landing at dawn.
  inScene('return', '[data-streak]').forEach((streak) => {
    const speed = Number(streak.dataset.speed ?? 1)
    timeline.fromTo(streak, { yPercent: 150 + 260 * speed }, { yPercent: -150, duration: 0.8 }, 3.05)
  })
  timeline.fromTo(
    inScene('return', '[data-reentry]'),
    { scale: 0.5, opacity: 0 },
    { scale: 1.15, opacity: 1, duration: 0.5, ease: 'power2.out' },
    3.05,
  )
  timeline.to(inScene('return', '[data-reentry]'), { opacity: 0, scale: 1.4, duration: 0.4 }, 3.6)
  timeline.fromTo(inScene('return', '[data-landing]'), { opacity: 0 }, { opacity: 1, duration: 0.4 }, 3.6)
  timeline.to(state, { altitude: 0, duration: 0.9, ease: 'power2.in', onUpdate: renderAltitude }, 3.05)

  // Pad to the full length so the last scene holds before the pin releases.
  timeline.set({}, {}, SCENE_COUNT)

  return timeline
}
