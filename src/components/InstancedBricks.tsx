import { useMemo, useRef, useEffect } from 'react'
import * as THREE from 'three'
import { useStore } from '../store/useStore'
import { BRICK_CATALOG } from '../constants'
import { createBrickGeometry } from './BrickGeometry'
import type { PlacedBrick, BrickDefinition } from '../types'

interface BrickGroup {
  definition: BrickDefinition
  color: string
  bricks: PlacedBrick[]
}

function InstancedGroup({ definition, color, bricks }: BrickGroup) {
  const bodyRef = useRef<THREE.InstancedMesh>(null)
  const geo = useMemo(() => createBrickGeometry(definition), [definition])

  const material = useMemo(
    () => new THREE.MeshStandardMaterial({ color, roughness: 0.3, metalness: 0.0 }),
    [color]
  )

  const bodyGeometry = useMemo(
    () => new THREE.BoxGeometry(geo.bodyWidth, geo.bodyHeight, geo.bodyDepth),
    [geo]
  )

  useEffect(() => {
    if (!bodyRef.current) return
    const matrix = new THREE.Matrix4()
    const position = new THREE.Vector3()
    const quaternion = new THREE.Quaternion()
    const scale = new THREE.Vector3(1, 1, 1)

    bricks.forEach((brick, i) => {
      position.set(
        brick.position[0],
        brick.position[1] + definition.height / 2,
        brick.position[2]
      )
      quaternion.setFromEuler(new THREE.Euler(0, (brick.rotation * Math.PI) / 180, 0))
      matrix.compose(position, quaternion, scale)
      bodyRef.current!.setMatrixAt(i, matrix)
    })
    bodyRef.current.instanceMatrix.needsUpdate = true
  }, [bricks, definition])

  return (
    <instancedMesh
      ref={bodyRef}
      args={[bodyGeometry, material, bricks.length]}
      castShadow
      receiveShadow
    />
  )
}

export function InstancedBricks() {
  const bricks = useStore((s) => s.bricks)

  const groups = useMemo(() => {
    const map = new Map<string, BrickGroup>()
    for (const brick of bricks) {
      const key = `${brick.definitionId}-${brick.color}`
      if (!map.has(key)) {
        const def = BRICK_CATALOG.find((d) => d.id === brick.definitionId)
        if (!def) continue
        map.set(key, { definition: def, color: brick.color, bricks: [] })
      }
      map.get(key)!.bricks.push(brick)
    }
    return Array.from(map.values())
  }, [bricks])

  return (
    <group>
      {groups.map((group) => (
        <InstancedGroup
          key={`${group.definition.id}-${group.color}`}
          {...group}
        />
      ))}
    </group>
  )
}
