// Fixed layout (not random) so the composition is the same on every load.
const STREAKS = [
  { x: 6, height: 26, opacity: 0.45, speed: 1.2 },
  { x: 12, height: 18, opacity: 0.3, speed: 0.7 },
  { x: 19, height: 34, opacity: 0.5, speed: 1.5 },
  { x: 27, height: 20, opacity: 0.25, speed: 0.8 },
  { x: 34, height: 30, opacity: 0.4, speed: 1.3 },
  { x: 41, height: 16, opacity: 0.3, speed: 0.6 },
  { x: 48, height: 36, opacity: 0.5, speed: 1.6 },
  { x: 55, height: 22, opacity: 0.3, speed: 0.9 },
  { x: 62, height: 28, opacity: 0.45, speed: 1.4 },
  { x: 69, height: 18, opacity: 0.25, speed: 0.7 },
  { x: 76, height: 32, opacity: 0.5, speed: 1.5 },
  { x: 83, height: 20, opacity: 0.3, speed: 0.8 },
  { x: 90, height: 28, opacity: 0.4, speed: 1.2 },
  { x: 95, height: 16, opacity: 0.25, speed: 0.6 },
] as const

type StreaksProps = {
  // Tailwind "via" colour class so launch can be cool and re-entry warm.
  tone: string
}

export function Streaks({ tone }: StreaksProps) {
  return (
    <>
      {STREAKS.map((streak) => (
        <span
          key={streak.x}
          data-streak
          data-speed={streak.speed}
          className={`absolute top-0 w-px bg-linear-to-b from-transparent to-transparent ${tone}`}
          style={{ left: `${streak.x}%`, height: `${streak.height}%`, opacity: streak.opacity }}
        />
      ))}
    </>
  )
}
