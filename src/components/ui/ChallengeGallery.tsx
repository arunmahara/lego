import { CHALLENGES } from '../../data/challenges'
import { useChallengeStore } from '../../store/useChallengeStore'
import { useStore } from '../../store/useStore'
import type { Challenge } from '../../types'
import './ChallengeGallery.css'

interface ChallengeGalleryProps {
  open: boolean
  onClose: () => void
}

const difficultyColors: Record<string, string> = {
  beginner: '#237841',
  intermediate: '#FE8A18',
  advanced: '#B40000',
}

export function ChallengeGallery({ open, onClose }: ChallengeGalleryProps) {
  const startChallenge = useChallengeStore((s) => s.startChallenge)
  const clearAll = useStore((s) => s.clearAll)

  if (!open) return null

  const handleStart = (challenge: Challenge) => {
    clearAll()
    startChallenge(challenge)
    onClose()
  }

  return (
    <div className="gallery-overlay" onClick={onClose}>
      <div className="gallery-card" onClick={(e) => e.stopPropagation()}>
        <div className="gallery-header">
          <h2>Challenges</h2>
          <button className="gallery-close" onClick={onClose}>×</button>
        </div>
        <div className="gallery-grid">
          {CHALLENGES.map((c) => (
            <button key={c.id} className="challenge-card" onClick={() => handleStart(c)}>
              <span
                className="difficulty-badge"
                style={{ backgroundColor: difficultyColors[c.difficulty] }}
              >
                {c.difficulty}
              </span>
              <h3>{c.name}</h3>
              <p>{c.steps.length} steps</p>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
