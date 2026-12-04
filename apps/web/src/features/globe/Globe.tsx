import { useFrame } from '@react-three/fiber'
import { useEffect, useMemo, useRef } from 'react'
import { AdditiveBlending, BackSide, ShaderMaterial, Vector3, type Group } from 'three'
import {
  atmosphereFragmentShader,
  cloudFragmentShader,
  planetFragmentShader,
  vertexShader,
} from './shaders'
import { useGlobeControls, type GlobeTarget } from './useGlobeControls'

// Fixed sun, up and to the right: the lit side faces the viewer, the terminator sits left of centre.
export const SUN_DIRECTION = new Vector3(1, 0.25, 0.6).normalize()

type GlobeProps = {
  animated: boolean
  target: GlobeTarget
}

export function Globe({ animated, target }: GlobeProps) {
  const group = useRef<Group>(null)
  useGlobeControls(group, { animated, target })

  const materials = useMemo(
    () => ({
      planet: new ShaderMaterial({
        uniforms: { uSun: { value: SUN_DIRECTION } },
        vertexShader,
        fragmentShader: planetFragmentShader,
      }),
      clouds: new ShaderMaterial({
        uniforms: { uSun: { value: SUN_DIRECTION }, uTime: { value: 0 } },
        vertexShader,
        fragmentShader: cloudFragmentShader,
        transparent: true,
        depthWrite: false,
      }),
      atmosphere: new ShaderMaterial({
        uniforms: { uSun: { value: SUN_DIRECTION } },
        vertexShader,
        fragmentShader: atmosphereFragmentShader,
        transparent: true,
        side: BackSide,
        blending: AdditiveBlending,
        depthWrite: false,
      }),
    }),
    [],
  )

  useEffect(() => {
    return () => Object.values(materials).forEach((material) => material.dispose())
  }, [materials])

  useFrame((state) => {
    if (animated) materials.clouds.uniforms.uTime!.value = state.clock.elapsedTime
  })

  return (
    <>
      <group ref={group}>
        <mesh material={materials.planet}>
          <sphereGeometry args={[1, 96, 96]} />
        </mesh>
        <mesh material={materials.clouds}>
          <sphereGeometry args={[1.012, 96, 96]} />
        </mesh>
      </group>

      <mesh material={materials.atmosphere}>
        <sphereGeometry args={[1.16, 64, 64]} />
      </mesh>
    </>
  )
}
