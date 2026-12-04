import { Vector3 } from 'three'

// Fixed sun, up and to the right: the lit side faces the viewer and the terminator sits left of centre.
export const SUN_DIRECTION = new Vector3(1, 0.25, 0.6).normalize()
