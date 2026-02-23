import { useRef, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float, OrbitControls, Environment } from '@react-three/drei'
import * as THREE from 'three'
import { BrickMesh } from './BrickMesh'
import { BRICK_CATALOG, LEGO_COLORS } from '../constants'

interface FloatingBrickProps {
  definition: (typeof BRICK_CATALOG)[number]
  color: string
  position: [number, number, number]
  rotationSpeed: number
  orbitSpeed: number
  orbitRadius: number
  orbitOffset: number
}

function FloatingBrick({
  definition,
  color,
  position,
  rotationSpeed,
  orbitSpeed,
  orbitRadius,
  orbitOffset,
}: FloatingBrickProps) {
  const groupRef = useRef<THREE.Group>(null)

  useFrame(({ clock }) => {
    if (!groupRef.current) return
    const t = clock.getElapsedTime()

    // Self rotation
    groupRef.current.rotation.y += rotationSpeed * 0.005
    groupRef.current.rotation.x += rotationSpeed * 0.002

    // Orbit around center
    const angle = t * orbitSpeed + orbitOffset
    groupRef.current.position.x = position[0] + Math.cos(angle) * orbitRadius * 0.3
    groupRef.current.position.z = position[2] + Math.sin(angle) * orbitRadius * 0.3
  })

  return (
    <Float speed={1.5} rotationIntensity={0.3} floatIntensity={0.5}>
      <group ref={groupRef} position={position}>
        <BrickMesh definition={definition} color={color} />
      </group>
    </Float>
  )
}

function BrickField() {
  const bricks = useMemo(() => {
    const items: FloatingBrickProps[] = []
    const count = 18

    for (let i = 0; i < count; i++) {
      const definition = BRICK_CATALOG[Math.floor(Math.random() * BRICK_CATALOG.length)]
      const color = LEGO_COLORS[Math.floor(Math.random() * LEGO_COLORS.length)].hex

      // Distribute in a loose sphere formation
      const phi = Math.acos(2 * Math.random() - 1)
      const theta = Math.random() * Math.PI * 2
      const radius = 6 + Math.random() * 4

      const x = radius * Math.sin(phi) * Math.cos(theta)
      const y = radius * Math.sin(phi) * Math.sin(theta) * 0.6 // flatten vertically
      const z = radius * Math.cos(phi)

      items.push({
        definition,
        color,
        position: [x, y, z],
        rotationSpeed: 0.3 + Math.random() * 0.7,
        orbitSpeed: 0.1 + Math.random() * 0.2,
        orbitRadius: 1 + Math.random() * 2,
        orbitOffset: Math.random() * Math.PI * 2,
      })
    }

    return items
  }, [])

  return (
    <>
      {bricks.map((props, i) => (
        <FloatingBrick key={i} {...props} />
      ))}
    </>
  )
}

export function LandingScene() {
  return (
    <Canvas
      style={{ position: 'absolute', inset: 0 }}
      camera={{ position: [0, 2, 14], fov: 50 }}
      gl={{ alpha: true }}
    >
      <ambientLight intensity={0.6} color="#fff5e0" />
      <pointLight position={[10, 8, 5]} intensity={80} color="#F2CD37" />
      <pointLight position={[-10, -5, -8]} intensity={40} color="#4488ff" />

      <BrickField />

      <OrbitControls
        autoRotate
        autoRotateSpeed={0.5}
        enableZoom={false}
        enablePan={false}
        enableRotate={false}
      />
      <Environment preset="sunset" />
    </Canvas>
  )
}
