import { useChallengeStore } from '../store/useChallengeStore'
import { BRICK_CATALOG } from '../constants'
import { BrickMesh } from './BrickMesh'

export function ChallengeGhosts() {
  const activeChallenge = useChallengeStore((s) => s.activeChallenge)
  const currentStep = useChallengeStore((s) => s.currentStep)
  const completed = useChallengeStore((s) => s.completed)

  if (!activeChallenge || completed) return null

  const step = activeChallenge.steps[currentStep]

  return (
    <group>
      {step.bricks.map((target, i) => {
        const def = BRICK_CATALOG.find((d) => d.id === target.definitionId)
        if (!def) return null
        return (
          <group
            key={i}
            position={[
              target.position[0],
              target.position[1] + def.height / 2,
              target.position[2],
            ]}
            rotation={[0, (target.rotation * Math.PI) / 180, 0]}
          >
            <BrickMesh definition={def} color="#44FF44" opacity={0.3} />
          </group>
        )
      })}
    </group>
  )
}
