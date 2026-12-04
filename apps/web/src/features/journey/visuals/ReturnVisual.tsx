import { Streaks } from './Streaks'

export function ReturnVisual() {
  return (
    <div aria-hidden className="absolute inset-0 overflow-hidden">
      <div
        className="absolute inset-0"
        style={{ background: 'linear-gradient(to bottom, #05070b 0%, #0b0d14 55%, #1a1410 100%)' }}
      />
      <Streaks tone="via-sunrise/80" />
      <div
        data-reentry
        className="absolute bottom-[-34%] left-1/2 h-[96%] w-[150%] -translate-x-1/2"
        style={{
          background:
            'radial-gradient(ellipse at 50% 70%, rgba(255, 236, 205, 0.95) 0%, rgba(255, 150, 70, 0.65) 18%, rgba(230, 90, 40, 0.28) 42%, transparent 70%)',
          filter: 'blur(22px)',
        }}
      />
      <div
        data-landing
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(to top, rgba(111, 168, 255, 0.4) 0%, rgba(242, 184, 128, 0.18) 30%, transparent 65%)',
        }}
      />
    </div>
  )
}
