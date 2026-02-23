import React, { useState } from 'react'
import { useStore } from '../../store/useStore'
import { useChallengeStore } from '../../store/useChallengeStore'
import type { InteractionMode } from '../../types'
import { MIN_GRID_SIZE, MAX_GRID_SIZE } from '../../constants'
import { SaveLoadDialog } from './SaveLoadDialog'
import { ChallengeGallery } from './ChallengeGallery'
import { LayoutPresets } from './LayoutPresets'
import './Toolbar.css'

const MODE_COLORS: Record<InteractionMode, string> = {
  build: '#237841',
  delete: '#B40000',
  paint: '#0055BF',
  camera: '#FE8A18',
}

const modes: { mode: InteractionMode; label: string; shortcut: string; icon: React.ReactNode }[] = [
  {
    mode: 'build',
    label: 'Build',
    shortcut: 'B',
    icon: (
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
        <rect x="2" y="6" width="12" height="8" rx="1" fill="currentColor" />
        <rect x="4" y="3" width="3" height="4" rx="0.5" fill="currentColor" opacity="0.7" />
        <rect x="9" y="3" width="3" height="4" rx="0.5" fill="currentColor" opacity="0.7" />
      </svg>
    ),
  },
  {
    mode: 'delete',
    label: 'Delete',
    shortcut: 'D',
    icon: (
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
        <path d="M5 2V1h6v1h3v2H2V2h3z" fill="currentColor" opacity="0.7" />
        <path d="M3 5h10l-1 10H4L3 5z" fill="currentColor" />
        <path d="M6 7v6M8 7v6M10 7v6" stroke="rgba(0,0,0,0.3)" strokeWidth="1" />
      </svg>
    ),
  },
  {
    mode: 'paint',
    label: 'Paint',
    shortcut: 'P',
    icon: (
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
        <path d="M3 13l1.5-4L11 2.5a1 1 0 011.5 0l1 1a1 1 0 010 1.5L7 11.5 3 13z" fill="currentColor" />
        <path d="M4.5 9L7 11.5" stroke="rgba(0,0,0,0.3)" strokeWidth="1" />
      </svg>
    ),
  },
  {
    mode: 'camera',
    label: 'Camera',
    shortcut: 'C',
    icon: (
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
        <circle cx="8" cy="8" r="6" stroke="currentColor" strokeWidth="1.5" fill="none" />
        <circle cx="8" cy="8" r="1.5" fill="currentColor" />
        <path d="M8 2v2M8 12v2M2 8h2M12 8h2" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    ),
  },
]

const RotateIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
    <path d="M13 8a5 5 0 01-9 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" fill="none" />
    <path d="M3 8a5 5 0 019-3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" fill="none" />
    <path d="M11 3l1.5 2.5L10 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
  </svg>
)

const UndoIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
    <path d="M4 7l-3 3 3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    <path d="M1 10h9a4 4 0 000-8H6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" fill="none" />
  </svg>
)

const RedoIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
    <path d="M12 7l3 3-3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    <path d="M15 10H6a4 4 0 010-8h4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" fill="none" />
  </svg>
)

const SaveIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
    <path d="M3 1h8l3 3v9a2 2 0 01-2 2H3a2 2 0 01-2-2V3a2 2 0 012-2z" fill="currentColor" />
    <rect x="5" y="1" width="5" height="4" rx="0.5" fill="rgba(0,0,0,0.3)" />
    <rect x="4" y="9" width="7" height="4" rx="1" fill="rgba(0,0,0,0.3)" />
  </svg>
)

const ChallengesIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
    <path d="M8 1l2.2 4.5 5 .7-3.6 3.5.8 5L8 12.4 3.6 14.7l.8-5-3.6-3.5 5-.7L8 1z" fill="currentColor" />
  </svg>
)

const HomeIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
    <path d="M8 1.5L1.5 7H4v6.5h3V10h2v3.5h3V7h2.5L8 1.5z" fill="currentColor" />
  </svg>
)

interface ToolbarProps {
  onGoHome: () => void
}

export function Toolbar({ onGoHome }: ToolbarProps) {
  const [showSaveLoad, setShowSaveLoad] = useState(false)
  const [showChallenges, setShowChallenges] = useState(false)
  const [showUnsavedDialog, setShowUnsavedDialog] = useState(false)
  const mode = useStore((s) => s.mode)
  const setMode = useStore((s) => s.setMode)
  const undo = useStore((s) => s.undo)
  const redo = useStore((s) => s.redo)
  const rotation = useStore((s) => s.rotation)
  const cycleRotation = useStore((s) => s.cycleRotation)
  const past = useStore((s) => s.past)
  const future = useStore((s) => s.future)
  const bricks = useStore((s) => s.bricks)
  const clearAll = useStore((s) => s.clearAll)
  const gridSize = useStore((s) => s.gridSize)
  const setGridSize = useStore((s) => s.setGridSize)
  const exitChallenge = useChallengeStore((s) => s.exitChallenge)

  const handleGoHome = () => {
    if (bricks.length > 0) {
      setShowUnsavedDialog(true)
    } else {
      exitChallenge()
      onGoHome()
    }
  }

  const handleLeaveWithoutSaving = () => {
    setShowUnsavedDialog(false)
    clearAll()
    exitChallenge()
    onGoHome()
  }

  const handleSaveFirst = () => {
    setShowUnsavedDialog(false)
    setShowSaveLoad(true)
  }

  return (
    <>
      <div className="toolbar">
        <div className="toolbar-group">
          <button
            className="toolbar-btn toolbar-home-btn"
            onClick={handleGoHome}
            title="Back to Home"
          >
            <span className="toolbar-btn-icon"><HomeIcon /></span>
          </button>
          <span className="toolbar-title">
            <span className="toolbar-title-lego">LEGO</span>
            <span className="toolbar-title-builder"> Builder</span>
          </span>
        </div>

        <div className="toolbar-group">
          {modes.map(({ mode: m, label, shortcut, icon }) => (
            <button
              key={m}
              className={`toolbar-btn ${mode === m ? 'active' : ''}`}
              onClick={() => setMode(m)}
              title={`${label} (${shortcut})`}
              style={{
                '--mode-color': MODE_COLORS[m],
                '--mode-color-glow': `${MODE_COLORS[m]}66`,
              } as React.CSSProperties}
            >
              <span className="toolbar-btn-icon">{icon}</span>
              <span className="toolbar-btn-label">{label}</span>
            </button>
          ))}
        </div>

        <div className="toolbar-group">
          <button className="toolbar-btn" onClick={cycleRotation} title="Rotate (R)">
            <span className="toolbar-btn-icon"><RotateIcon /></span>
            <span className="toolbar-btn-label">Rotate {rotation}°</span>
          </button>
        </div>

        <div className="toolbar-group">
          <div className="grid-size-control">
            <span className="grid-size-label">Grid</span>
            <button
              className="grid-size-btn"
              onClick={() => setGridSize(gridSize - 8)}
              disabled={gridSize <= MIN_GRID_SIZE}
              title="Decrease grid size"
            >
              −
            </button>
            <input
              className="grid-size-input"
              type="number"
              min={MIN_GRID_SIZE}
              max={MAX_GRID_SIZE}
              step={8}
              value={gridSize}
              onChange={(e) => setGridSize(Number(e.target.value))}
            />
            <button
              className="grid-size-btn"
              onClick={() => setGridSize(gridSize + 8)}
              disabled={gridSize >= MAX_GRID_SIZE}
              title="Increase grid size"
            >
              +
            </button>
          </div>
        </div>

        <div className="toolbar-group">
          <button
            className="toolbar-btn"
            onClick={undo}
            disabled={past.length === 0}
            title="Undo (Ctrl+Z)"
          >
            <span className="toolbar-btn-icon"><UndoIcon /></span>
            <span className="toolbar-btn-label">Undo</span>
          </button>
          <button
            className="toolbar-btn"
            onClick={redo}
            disabled={future.length === 0}
            title="Redo (Ctrl+Shift+Z)"
          >
            <span className="toolbar-btn-icon"><RedoIcon /></span>
            <span className="toolbar-btn-label">Redo</span>
          </button>
        </div>

        <div className="toolbar-group">
          <LayoutPresets />
        </div>

        <div className="toolbar-group">
          <button
            className="toolbar-btn"
            onClick={() => setShowSaveLoad(true)}
            title="Save/Load (Ctrl+S)"
          >
            <span className="toolbar-btn-icon"><SaveIcon /></span>
            <span className="toolbar-btn-label">Save/Load</span>
          </button>
          <button
            className="toolbar-btn"
            onClick={() => setShowChallenges(true)}
          >
            <span className="toolbar-btn-icon"><ChallengesIcon /></span>
            <span className="toolbar-btn-label">Challenges</span>
          </button>
        </div>
      </div>

      <SaveLoadDialog open={showSaveLoad} onClose={() => setShowSaveLoad(false)} />
      <ChallengeGallery open={showChallenges} onClose={() => setShowChallenges(false)} />

      {showUnsavedDialog && (
        <div className="unsaved-overlay" onClick={() => setShowUnsavedDialog(false)}>
          <div className="unsaved-dialog" onClick={(e) => e.stopPropagation()}>
            <h3 className="unsaved-title">Unsaved Progress</h3>
            <p className="unsaved-message">
              You have {bricks.length} brick{bricks.length !== 1 ? 's' : ''} on the canvas. Going back will discard your unsaved work.
            </p>
            <div className="unsaved-actions">
              <button className="unsaved-btn save" onClick={handleSaveFirst}>
                Save First
              </button>
              <button className="unsaved-btn leave" onClick={handleLeaveWithoutSaving}>
                Leave Without Saving
              </button>
              <button className="unsaved-btn cancel" onClick={() => setShowUnsavedDialog(false)}>
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
