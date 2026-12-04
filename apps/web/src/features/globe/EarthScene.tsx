import { Canvas } from '@react-three/fiber'
import { Globe } from './Globe'
import { OrbitingStation } from './OrbitingStation'
import { Stars } from './Stars'
import { SUN_DIRECTION } from './sun'
import type { GlobeTarget } from './useGlobeControls'

type EarthSceneProps = {
  animated: boolean
  target: GlobeTarget
}

// Default export so the whole three.js bundle can be loaded with React.lazy.
export default function EarthScene({ animated, target }: EarthSceneProps) {
  const isMobile = window.innerWidth < 768
  const maxPixelRatio = isMobile ? 1.3 : 1.75
  // Closer on small screens so the planet fills the narrow canvas.
  const cameraZ = isMobile ? 3.65 : 3.9

  return (
    <Canvas
      frameloop={animated ? 'always' : 'demand'}
      dpr={[1, maxPixelRatio]}
      camera={{ position: [0, 0, cameraZ], fov: 40 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      // Vertical swipes scroll the page; horizontal drags rotate the globe.
      style={{ touchAction: 'pan-y' }}
    >
      <ambientLight intensity={0.4} />
      <directionalLight position={SUN_DIRECTION.clone().multiplyScalar(6)} intensity={3} />
      <Stars />
      <Globe animated={animated} target={target} />
      <OrbitingStation animated={animated} />
    </Canvas>
  )
}
