import { EARTH_DISC_STYLE } from '../../../lib/earth-styles'

// Every shape is a <path> with pathLength="1" so the whole station can be
// "drawn" by animating stroke-dashoffset from 1 to 0.
const rect = (x: number, y: number, w: number, h: number) => `M${x} ${y}h${w}v${h}h${-w}z`

const OUTLINES = [
  'M110 200H690',
  rect(345, 168, 110, 64),
  rect(235, 184, 56, 32),
  rect(509, 184, 56, 32),
  'M400 105a95 95 0 1 0 0.01 0',
  'M400 105V168M400 232V295M305 200H345M455 200H495',
  rect(120, 96, 110, 54),
  rect(120, 250, 110, 54),
  rect(570, 96, 110, 54),
  rect(570, 250, 110, 54),
  'M175 96V150M175 250V304M625 96V150M625 250V304',
  'M120 123H230M120 277H230M570 123H680M570 277H680',
]

const WINDOWS = [
  [372, 200],
  [400, 200],
  [428, 200],
  [263, 200],
  [537, 200],
] as const

export function StationVisual() {
  return (
    <div aria-hidden className="absolute inset-0 overflow-hidden">
      <div
        className="absolute inset-x-0 bottom-0 h-[36%] overflow-hidden"
        style={{ opacity: 0.9 }}
      >
        <div
          className="absolute top-[40%] left-1/2 aspect-square w-[240vw] -translate-x-1/2 rounded-full"
          style={EARTH_DISC_STYLE}
        />
      </div>

      <div
        data-station
        className="absolute top-[15%] right-4 w-[58vw] md:top-[18%] md:right-auto md:left-[66%] md:w-[min(56vw,820px)] md:-translate-x-1/2"
      >
        <svg viewBox="0 0 800 400" fill="none" className="h-auto w-full">
          <g stroke="currentColor" strokeWidth="1.25" className="text-ink/70">
            {OUTLINES.map((d) => (
              <path key={d} d={d} pathLength="1" strokeDasharray="1" data-station-path />
            ))}
          </g>
          <g data-station-windows fill="#f2b880">
            {WINDOWS.map(([cx, cy]) => (
              <circle key={cx} cx={cx} cy={cy} r="3.5" />
            ))}
          </g>
        </svg>
      </div>
    </div>
  )
}
