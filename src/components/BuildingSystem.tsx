import { useState, useCallback } from 'react'
import type { ThreeEvent } from '@react-three/fiber'
import * as THREE from 'three'
import { useStore } from '../store/useStore'
import { GhostPreview } from './GhostPreview'
import { PlacedBricks } from './PlacedBricks'
import { snapToGrid, getStackHeight } from '../utils/gridSnap'

export function BuildingSystem() {
  const [ghostPos, setGhostPos] = useState<[number, number, number] | null>(null)
  const mode = useStore((s) => s.mode)
  const addBrick = useStore((s) => s.addBrick)
  const bricks = useStore((s) => s.bricks)
  const selectedBrickType = useStore((s) => s.selectedBrickType)
  const rotation = useStore((s) => s.rotation)
  const gridSize = useStore((s) => s.gridSize)

  const handlePointerMove = useCallback(
    (e: ThreeEvent<PointerEvent>) => {
      if (mode !== 'build') {
        setGhostPos(null)
        return
      }
      e.stopPropagation()
      const point = e.point as THREE.Vector3
      const [sx, sz] = snapToGrid(point.x, point.z, gridSize)
      const sy = getStackHeight(bricks, sx, sz, selectedBrickType, rotation)
      setGhostPos([sx, sy, sz])
    },
    [mode, bricks, selectedBrickType, rotation, gridSize]
  )

  const handleClick = useCallback(
    (e: ThreeEvent<MouseEvent>) => {
      if (mode !== 'build' || !ghostPos) return
      e.stopPropagation()
      addBrick(ghostPos)
    },
    [mode, ghostPos, addBrick]
  )

  return (
    <group onPointerMove={handlePointerMove} onClick={handleClick}>
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[gridSize / 2, 0, gridSize / 2]}
      >
        <planeGeometry args={[gridSize, gridSize]} />
        <meshStandardMaterial transparent opacity={0} />
      </mesh>
      <PlacedBricks />
      {ghostPos && mode === 'build' && <GhostPreview position={ghostPos} />}
    </group>
  )
}
