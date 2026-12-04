export const SCENES = [
  {
    id: 'launch',
    label: 'Launch',
    title: 'Ten minutes to leave the planet.',
    body: 'A quiet cabin and a steady climb. Minutes after liftoff the engines fall silent and the sky turns black.',
  },
  {
    id: 'orbit',
    label: 'Orbit',
    title: 'Sixteen sunrises a day.',
    body: 'At four hundred kilometres the Earth turns beneath you every ninety minutes. Light arrives as a thin gold line and spreads across the whole planet.',
  },
  {
    id: 'station',
    label: 'Station',
    title: 'A home, not a capsule.',
    body: 'Twelve guests, six cabins, one observation ring. Warm light, real surfaces and windows wherever you look.',
  },
  {
    id: 'return',
    label: 'Return',
    title: 'Back, and changed.',
    body: 'A slow descent under a canopy of fire, a soft landing at sunrise, and a view of home you will not forget.',
  },
] as const

export type SceneId = (typeof SCENES)[number]['id']
