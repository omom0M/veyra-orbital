import { Streaks } from './Streaks'

export function LaunchVisual() {
  return (
    <div aria-hidden className="absolute inset-0 overflow-hidden">
      <div
        className="absolute inset-0"
        style={{ background: 'linear-gradient(to top, #1b2f4d 0%, #0b1626 38%, #05070b 85%)' }}
      />
      <div
        data-launch-glow
        className="absolute bottom-[-24%] left-1/2 h-[62%] w-[130%] -translate-x-1/2"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(242, 184, 128, 0.6) 0%, rgba(242, 184, 128, 0.16) 36%, transparent 70%)',
          filter: 'blur(12px)',
        }}
      />
      <Streaks tone="via-ink/70" />
    </div>
  )
}
