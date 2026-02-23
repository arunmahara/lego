import { useState } from 'react'
import { LandingScene } from '../LandingScene'
import { ChallengeGallery } from './ChallengeGallery'
import './LandingScreen.css'

interface LandingScreenProps {
  onStartSandbox: () => void
}

export function LandingScreen({ onStartSandbox }: LandingScreenProps) {
  const [showChallenges, setShowChallenges] = useState(false)

  const builderLetters = 'Builder'.split('')

  return (
    <div className="landing-screen">
      <LandingScene />
      <div className="landing-overlay" />

      <div className="landing-content">
        <h1 className="landing-title">
          <span className="title-lego">LEGO</span>
          <span className="title-builder">
            {builderLetters.map((letter, i) => (
              <span
                key={i}
                className="builder-letter"
                style={{ animationDelay: `${0.4 + i * 0.06}s` }}
              >
                {letter}
              </span>
            ))}
          </span>
        </h1>
        <p className="landing-subtitle">Build anything you can imagine</p>

        <div className="landing-actions">
          <button
            className="landing-btn primary"
            onClick={onStartSandbox}
            style={{ animationDelay: '0.8s' }}
          >
            Start Building
          </button>
          <button
            className="landing-btn secondary"
            onClick={() => setShowChallenges(true)}
            style={{ animationDelay: '0.95s' }}
          >
            Try a Challenge
          </button>
        </div>

        <div className="landing-hint">
          <span className="hint-icon">&#9650;</span>
          <p>Use your mouse to place bricks. Right-click to orbit.</p>
        </div>
      </div>

      <ChallengeGallery
        open={showChallenges}
        onClose={() => {
          setShowChallenges(false)
          onStartSandbox()
        }}
      />
    </div>
  )
}
