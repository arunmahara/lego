import { useMemo } from 'react'
import * as THREE from 'three'
import { STUD_SIZE } from '../constants'
import { useStore } from '../store/useStore'

export function Grid() {
  const gridSize = useStore((s) => s.gridSize)

  const gridHelper = useMemo(() => {
    const size = gridSize * STUD_SIZE
    const divisions = gridSize
    const grid = new THREE.GridHelper(size, divisions, '#6B7A6B', '#8BA88B')
    grid.position.set(size / 2, 0.01, size / 2)
    return grid
  }, [gridSize])

  return (
    <group>
      <primitive object={gridHelper} />
      {/* Baseplate visual */}
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[gridSize / 2, -0.02, gridSize / 2]}
        receiveShadow
      >
        <planeGeometry args={[gridSize, gridSize]} />
        <meshStandardMaterial color="#4A6741" roughness={0.9} metalness={0.0} />
      </mesh>
    </group>
  )
}
