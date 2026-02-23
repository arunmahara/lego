import type { ThreeEvent } from '@react-three/fiber'
import { BRICK_CATALOG } from '../constants'
import { BrickMesh } from './BrickMesh'
import { InstancedBricks } from './InstancedBricks'
import { useStore } from '../store/useStore'

const INSTANCING_THRESHOLD = 50

export function PlacedBricks() {
  const bricks = useStore((s) => s.bricks)
  const mode = useStore((s) => s.mode)
  const removeBrick = useStore((s) => s.removeBrick)
  const paintBrick = useStore((s) => s.paintBrick)
  const selectedColor = useStore((s) => s.selectedColor)

  const handleClick = (id: string, e: ThreeEvent<MouseEvent>) => {
    e.stopPropagation()
    if (mode === 'delete') {
      removeBrick(id)
    } else if (mode === 'paint') {
      paintBrick(id, selectedColor)
    }
  }

  // Use instanced rendering for large brick counts (better perf, no click events)
  // Use individual meshes for small counts (supports click events for delete/paint)
  if (bricks.length > INSTANCING_THRESHOLD && mode === 'build') {
    return <InstancedBricks />
  }

  return (
    <group>
      {bricks.map((brick) => {
        const def = BRICK_CATALOG.find((d) => d.id === brick.definitionId)
        if (!def) return null
        return (
          <group
            key={brick.id}
            position={[brick.position[0], brick.position[1] + def.height / 2, brick.position[2]]}
            rotation={[0, (brick.rotation * Math.PI) / 180, 0]}
            onClick={(e) => handleClick(brick.id, e)}
          >
            <BrickMesh definition={def} color={brick.color} />
          </group>
        )
      })}
    </group>
  )
}
