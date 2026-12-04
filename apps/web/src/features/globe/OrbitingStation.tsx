import { useFrame } from '@react-three/fiber'
import { useRef } from 'react'
import type { Group } from 'three'

const ORBIT_RADIUS = 1.34
const ORBIT_SPEED = 0.16 // radians per second

// A touch of emissive keeps the station readable when it passes over the dark side.
const metal = {
  color: '#e4e9f2',
  metalness: 0.5,
  roughness: 0.45,
  emissive: '#1c2a47',
  emissiveIntensity: 0.8,
} as const

// A small station on an inclined orbit, drawn from simple boxes to match the line art in the journey.
export function OrbitingStation({ animated }: { animated: boolean }) {
  const orbit = useRef<Group>(null)

  useFrame((_, delta) => {
    if (animated && orbit.current) orbit.current.rotation.y += ORBIT_SPEED * delta
  })

  return (
    <group rotation={[0.55, 0, 0.3]}>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[ORBIT_RADIUS, 0.0016, 8, 160]} />
        <meshBasicMaterial color="#e8ecf2" transparent opacity={0.22} />
      </mesh>

      <group ref={orbit} rotation={[0, 1.2, 0]}>
        <group position={[ORBIT_RADIUS, 0, 0]} rotation={[0, 0.4, 0.2]} scale={1.7}>
          <mesh>
            <boxGeometry args={[0.2, 0.01, 0.01]} />
            <meshStandardMaterial {...metal} />
          </mesh>
          <mesh>
            <boxGeometry args={[0.04, 0.04, 0.04]} />
            <meshStandardMaterial {...metal} />
          </mesh>
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.04, 0.004, 8, 32]} />
            <meshStandardMaterial {...metal} />
          </mesh>
          {[-0.075, 0.075].map((x) =>
            [-0.04, 0.04].map((z) => (
              <mesh key={`${x}${z}`} position={[x, 0, z]}>
                <boxGeometry args={[0.055, 0.002, 0.038]} />
                <meshStandardMaterial color="#2a4a7a" metalness={0.8} roughness={0.25} />
              </mesh>
            )),
          )}
        </group>
      </group>
    </group>
  )
}
