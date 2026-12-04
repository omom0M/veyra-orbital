export type Place = {
  id: string
  title: string
  body: string
  // Degrees. screenAngle is where the place lands horizontally: 0 is centre,
  // negative is toward the dark side on the left.
  lat: number
  lon: number
  screenAngle: number
}

export const PLACES: readonly Place[] = [
  {
    id: 'launch',
    title: 'The launch site',
    body: 'Every mission begins near the equator, where the planet’s spin gives the rocket a free push toward orbit.',
    lat: 6,
    lon: -50,
    screenAngle: 8,
  },
  {
    id: 'sunrise',
    title: 'The sunrise line',
    body: 'Sixteen times a day the terminator sweeps across the windows of the station and the whole planet turns gold.',
    lat: 14,
    lon: 70,
    screenAngle: -62,
  },
  {
    id: 'night',
    title: 'The night side',
    body: 'Cities appear as constellations of warm light, scattered across a dark and silent planet.',
    lat: 32,
    lon: 105,
    screenAngle: -48,
  },
]

const toRadians = (degrees: number) => (degrees * Math.PI) / 180

// Yaw is applied before pitch, so bringing (lat, lon) to screenAngle is a
// rotation of (screenAngle - lon) around Y and `lat` around X.
export function placeRotation(place: Place) {
  return {
    yaw: toRadians(place.screenAngle - place.lon),
    pitch: toRadians(place.lat),
  }
}
