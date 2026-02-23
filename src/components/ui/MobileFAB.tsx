import React, { useState } from 'react'
import { useStore } from '../../store/useStore'
import type { InteractionMode } from '../../types'
import './MobileFAB.css'

const MODE_COLORS: Record<InteractionMode, string> = {
  build: '#237841',
  delete: '#B40000',
  paint: '#0055BF',
  camera: '#FE8A18',
}

const modes: { mode: InteractionMode; label: string }[] = [
  { mode: 'build', label: 'B' },
  { mode: 'delete', label: 'D' },
  { mode: 'paint', label: 'P' },
  { mode: 'camera', label: 'C' },
]

export function MobileFAB() {
  const [expanded, setExpanded] = useState(false)
  const mode = useStore((s) => s.mode)
  const setMode = useStore((s) => s.setMode)
  const cycleRotation = useStore((s) => s.cycleRotation)
  const rotation = useStore((s) => s.rotation)

  return (
    <div className="mobile-fab-container">
      {expanded && (
        <div className="fab-menu">
          {modes.map(({ mode: m, label }) => (
            <button
              key={m}
              className={`fab-item ${mode === m ? 'active' : ''}`}
              onClick={() => {
                setMode(m)
                setExpanded(false)
              }}
              style={{
                '--mode-color': MODE_COLORS[m],
                '--mode-color-glow': `${MODE_COLORS[m]}66`,
              } as React.CSSProperties}
            >
              {label}
            </button>
          ))}
          <button className="fab-item" onClick={cycleRotation}>
            R{rotation}
          </button>
        </div>
      )}
      <button
        className={`fab-main ${expanded ? 'open' : ''}`}
        onClick={() => setExpanded(!expanded)}
      >
        {expanded ? '×' : '+'}
      </button>
    </div>
  )
}
