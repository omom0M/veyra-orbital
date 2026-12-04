// City lights as [x%, y%, radius px], clustered the way real cities are.
const CITY_LIGHTS = [
  [28, 78, 1.6], [31, 81, 1], [34, 77, 1.2], [26, 84, 1], [38, 86, 1.4],
  [52, 70, 2], [55, 73, 1.2], [58, 69, 1], [49, 74, 1.2], [53, 77, 1],
  [68, 86, 2], [71, 83, 1.2], [73, 88, 1], [65, 90, 1.2], [76, 85, 1],
  [82, 76, 1.2], [85, 81, 1], [42, 91, 1], [18, 88, 1], [60, 82, 1],
] as const

const NIGHT_SIDE_BACKGROUND = [
  ...CITY_LIGHTS.map(
    ([x, y, r]) =>
      `radial-gradient(circle at ${x}% ${y}%, rgba(255, 222, 165, 0.95) 0 ${r}px, transparent ${r + 1.5}px)`,
  ),
  'radial-gradient(ellipse 100% 50% at 50% 110%, rgba(30, 60, 110, 0.7) 0%, #05070b 75%)',
].join(', ')

export const VIEWS = [
  {
    title: 'First light',
    caption: 'The sun breaks over the horizon sixteen times a day.',
    background:
      'radial-gradient(ellipse 90% 55% at 50% 100%, rgba(255, 214, 160, 0.95) 0%, rgba(242, 140, 70, 0.6) 22%, rgba(40, 70, 120, 0.5) 55%, #070d18 90%)',
  },
  {
    title: 'The night side',
    caption: 'Cities drawn in light across a dark, quiet planet.',
    background: NIGHT_SIDE_BACKGROUND,
  },
  {
    title: 'Aurora',
    caption: 'Green curtains of light that move beneath your window.',
    background:
      'radial-gradient(ellipse 60% 70% at 40% 85%, rgba(90, 255, 190, 0.55) 0%, transparent 65%), radial-gradient(ellipse 50% 60% at 65% 80%, rgba(111, 168, 255, 0.4) 0%, transparent 65%), linear-gradient(to bottom, #05070b 0%, #07131a 100%)',
  },
] as const

export const EXPERIENCES = [
  {
    title: 'Weightless dining',
    body: 'Menus by a leading chef, plated to float and designed for zero gravity.',
  },
  {
    title: 'The window hour',
    body: 'Daily quiet time in the cupola, lights down, with nothing between you and the planet.',
  },
  {
    title: 'Float lab',
    body: 'Hands-on play with water spheres, slow-motion flips and a room with no floor.',
  },
  {
    title: 'Sixteen sunrises',
    body: 'A guided schedule of the best passes over oceans, deserts and cities.',
  },
  {
    title: 'Letters home',
    body: 'Write, record and send messages to the people you left on the ground.',
  },
] as const
