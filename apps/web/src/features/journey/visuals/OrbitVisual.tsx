import { Starfield } from '../../../components/hero/Starfield'
import { EARTH_DISC_STYLE, SUNRISE_STYLE } from '../../../lib/earth-styles'

export function OrbitVisual() {
  return (
    <div aria-hidden className="absolute inset-0 overflow-hidden">
      <Starfield />
      <div data-earth className="absolute inset-x-0 bottom-0 h-[62%] overflow-hidden">
        <div
          className="absolute top-[26%] left-1/2 aspect-square w-[240vw] -translate-x-1/2 rounded-full"
          style={EARTH_DISC_STYLE}
        />
        <div
          data-sun
          className="absolute top-[18%] left-1/2 h-[26%] w-[max(56vw,26rem)] -translate-x-1/2"
          style={SUNRISE_STYLE}
        />
      </div>
    </div>
  )
}
