import { BRICK_CATALOG } from '../constants'
import { BrickMesh } from './BrickMesh'
import { useStore } from '../store/useStore'

interface GhostPreviewProps {
  position: [number, number, number]
}

export function GhostPreview({ position }: GhostPreviewProps) {
  const selectedBrickType = useStore((s) => s.selectedBrickType)
  const selectedColor = useStore((s) => s.selectedColor)
  const rotation = useStore((s) => s.rotation)
  const definition = BRICK_CATALOG.find((b) => b.id === selectedBrickType)

  if (!definition) return null

  return (
    <group
      position={[position[0], position[1] + definition.height / 2, position[2]]}
      rotation={[0, (rotation * Math.PI) / 180, 0]}
    >
      <BrickMesh definition={definition} color={selectedColor} opacity={0.5} />
    </group>
  )
}
