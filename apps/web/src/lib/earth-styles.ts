import type { CSSProperties } from 'react'

// Shared by the hero and the journey scenes so the planet looks the same everywhere.
export const EARTH_DISC_STYLE = {
  background:
    'radial-gradient(ellipse 60% 40% at 50% 0%, #1d4272 0%, #0d2240 28%, #070f1c 55%, #05070b 80%)',
  boxShadow:
    '0 -2px 0 0 rgba(160, 200, 255, 0.35), 0 -30px 90px 0 rgba(111, 168, 255, 0.28), inset 0 40px 80px -20px rgba(111, 168, 255, 0.25)',
} satisfies CSSProperties

export const SUNRISE_STYLE = {
  background:
    'radial-gradient(ellipse at center, rgba(255, 236, 205, 1) 0%, rgba(255, 170, 90, 0.75) 14%, rgba(242, 130, 60, 0.28) 38%, rgba(242, 130, 60, 0) 68%)',
  filter: 'blur(18px)',
  mixBlendMode: 'screen',
} satisfies CSSProperties
