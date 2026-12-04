import { useMemo } from 'react'

const COUNT = 900
const RADIUS = 30

// Small seeded generator so the star field is identical on every load.
function mulberry32(seed: number) {
  let state = seed
  return () => {
    state = (state + 0x6d2b79f5) | 0
    let t = Math.imul(state ^ (state >>> 15), 1 | state)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

export function Stars() {
  const positions = useMemo(() => {
    const random = mulberry32(2031)
    const array = new Float32Array(COUNT * 3)

    for (let i = 0; i < COUNT; i++) {
      const y = random() * 2 - 1
      const angle = random() * Math.PI * 2
      const ring = Math.sqrt(1 - y * y)
      array[i * 3] = ring * Math.cos(angle) * RADIUS
      array[i * 3 + 1] = y * RADIUS
      array[i * 3 + 2] = ring * Math.sin(angle) * RADIUS
    }

    return array
  }, [])

  return (
    <points>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial size={1.4} sizeAttenuation={false} color="#e8ecf2" transparent opacity={0.7} depthWrite={false} />
    </points>
  )
}
