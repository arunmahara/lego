import { useChallengeStore } from '../../store/useChallengeStore'
import './ChallengePanel.css'

export function ChallengePanel() {
  const activeChallenge = useChallengeStore((s) => s.activeChallenge)
  const currentStep = useChallengeStore((s) => s.currentStep)
  const completed = useChallengeStore((s) => s.completed)
  const nextStep = useChallengeStore((s) => s.nextStep)
  const exitChallenge = useChallengeStore((s) => s.exitChallenge)

  if (!activeChallenge) return null

  if (completed) {
    return (
      <div className="challenge-panel">
        <div className="challenge-complete">
          <h3>Challenge Complete!</h3>
          <p>{activeChallenge.name}</p>
          <button className="challenge-btn primary" onClick={exitChallenge}>
            Back to Sandbox
          </button>
        </div>
      </div>
    )
  }

  const step = activeChallenge.steps[currentStep]
  const progress = ((currentStep) / activeChallenge.steps.length) * 100

  return (
    <div className="challenge-panel">
      <div className="challenge-info">
        <h3>{activeChallenge.name}</h3>
        <div className="challenge-progress">
          <div className="progress-bar">
            <div className="progress-fill" style={{ width: `${progress}%` }} />
          </div>
          <span className="progress-text">Step {currentStep + 1} of {activeChallenge.steps.length}</span>
        </div>
      </div>
      <div className="challenge-instruction">
        <p>{step.instruction}</p>
      </div>
      <div className="challenge-actions">
        <button className="challenge-btn" onClick={nextStep}>
          Skip Step
        </button>
        <button className="challenge-btn danger" onClick={exitChallenge}>
          Exit
        </button>
      </div>
    </div>
  )
}
