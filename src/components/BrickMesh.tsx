import { useMemo } from 'react'
import * as THREE from 'three'
import type { BrickDefinition } from '../types'
import { createBrickGeometry, STUD_RADIUS, STUD_HEIGHT } from './BrickGeometry'

interface BrickMeshProps {
  definition: BrickDefinition
  color: string
  opacity?: number
}

export function BrickMesh({ definition, color, opacity = 1 }: BrickMeshProps) {
  const geo = useMemo(() => createBrickGeometry(definition), [definition])
  const isTransparent = opacity < 1

  const material = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color,
        roughness: 0.35,
        metalness: 0.05,
        transparent: isTransparent,
        opacity,
        envMapIntensity: 0.4,
      }),
    [color, opacity, isTransparent]
  )

  return (
    <group>
      {/* Main body */}
      <mesh material={material} castShadow receiveShadow>
        <boxGeometry args={[geo.bodyWidth, geo.bodyHeight, geo.bodyDepth]} />
      </mesh>

      {/* Studs */}
      {geo.studs.map((stud, i) => (
        <mesh
          key={i}
          position={[stud.x, geo.bodyHeight / 2 + STUD_HEIGHT / 2, stud.z]}
          material={material}
          castShadow
        >
          <cylinderGeometry args={[STUD_RADIUS, STUD_RADIUS, STUD_HEIGHT, 16]} />
        </mesh>
      ))}
    </group>
  )
}
