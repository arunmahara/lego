import React from 'react'
import { useStore } from '../../store/useStore'
import { useLayoutStore } from '../../store/useLayoutStore'
import { BRICK_CATALOG } from '../../constants'
import type { BrickCategory, BrickDefinition } from '../../types'
import './BrickPalette.css'

const CATEGORY_CONFIG: Record<BrickCategory, { label: string; icon: React.ReactNode }> = {
  brick: {
    label: 'Bricks',
    icon: (
      <svg width="14" height="14" viewBox="0 0 12 12" fill="currentColor">
        <rect x="1" y="4" width="10" height="7" rx="1" />
        <rect x="3" y="2" width="2.5" height="3" rx="0.5" opacity="0.7" />
        <rect x="6.5" y="2" width="2.5" height="3" rx="0.5" opacity="0.7" />
      </svg>
    ),
  },
  plate: {
    label: 'Plates',
    icon: (
      <svg width="14" height="14" viewBox="0 0 12 12" fill="currentColor">
        <rect x="1" y="6" width="10" height="4" rx="1" />
        <rect x="3" y="4" width="2.5" height="3" rx="0.5" opacity="0.7" />
        <rect x="6.5" y="4" width="2.5" height="3" rx="0.5" opacity="0.7" />
      </svg>
    ),
  },
  slope: {
    label: 'Slopes',
    icon: (
      <svg width="14" height="14" viewBox="0 0 12 12" fill="currentColor">
        <polygon points="1,11 11,11 11,4" />
      </svg>
    ),
  },
}

function BrickPreview({ def, color }: { def: BrickDefinition; color: string }) {
  const isPlate = def.category === 'plate'
  const isSlope = def.category === 'slope'
  const studSize = Math.max(7, Math.floor(26 / Math.max(def.width, def.depth)))
  const studCount = def.width * def.depth

  return (
    <div
      className={`brick-top-face ${isPlate ? 'brick-top-face--plate' : ''}`}
      style={{
        '--brick-color': color,
        '--stud-size': `${studSize}px`,
        '--grid-cols': def.depth,
        '--grid-rows': def.width,
      } as React.CSSProperties}
    >
      {Array.from({ length: studCount }).map((_, i) => (
        <div key={i} className="brick-stud" />
      ))}
      {isSlope && <div className="slope-wash" />}
    </div>
  )
}

const grouped = BRICK_CATALOG.reduce<Record<BrickCategory, BrickDefinition[]>>(
  (acc, def) => {
    acc[def.category].push(def)
    return acc
  },
  { brick: [], plate: [], slope: [] },
)

// Build a global index map so keyboard shortcuts remain consistent
const globalIndexMap = new Map<string, number>()
BRICK_CATALOG.forEach((def, i) => globalIndexMap.set(def.id, i))

const CollapseIcon = ({ collapsed }: { collapsed: boolean }) => (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor">
    {collapsed ? (
      <path d="M5 2l5 5-5 5" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    ) : (
      <path d="M9 2L4 7l5 5" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    )}
  </svg>
)

export function BrickPalette() {
  const selectedBrickType = useStore((s) => s.selectedBrickType)
  const setSelectedBrickType = useStore((s) => s.setSelectedBrickType)
  const selectedColor = useStore((s) => s.selectedColor)
  const paletteCollapsed = useLayoutStore((s) => s.paletteCollapsed)
  const togglePalette = useLayoutStore((s) => s.togglePalette)
  const paletteWidth = useLayoutStore((s) => s.paletteWidth)

  let flatIndex = 0

  return (
    <div
      className={`brick-palette ${paletteCollapsed ? 'collapsed' : ''}`}
      style={{
        '--selected-color': selectedColor,
        width: paletteCollapsed ? 36 : paletteWidth,
      } as React.CSSProperties}
    >
      <button
        className="palette-collapse-btn"
        onClick={togglePalette}
        title={paletteCollapsed ? 'Expand palette ([)' : 'Collapse palette ([)'}
      >
        <CollapseIcon collapsed={paletteCollapsed} />
      </button>
      {!paletteCollapsed && (Object.keys(CATEGORY_CONFIG) as BrickCategory[]).map((cat) => {
        const defs = grouped[cat]
        if (defs.length === 0) return null
        const { label, icon } = CATEGORY_CONFIG[cat]
        return (
          <div key={cat} className="palette-section">
            <div className="palette-section-header">
              {icon}
              {label}
            </div>
            <div className="palette-grid">
              {defs.map((def) => {
                const idx = globalIndexMap.get(def.id)!
                const cardIndex = flatIndex++
                return (
                  <button
                    key={def.id}
                    className={`palette-card ${selectedBrickType === def.id ? 'selected' : ''}`}
                    onClick={() => setSelectedBrickType(def.id)}
                    title={`${def.name} (${idx + 1})`}
                    style={{ animationDelay: `${cardIndex * 60}ms` }}
                  >
                    <span className="card-shortcut">{idx + 1}</span>
                    <BrickPreview def={def} color={selectedColor} />
                    <span className="card-dims">{def.width}&times;{def.depth}</span>
                    <span className="card-name">{def.name}</span>
                  </button>
                )
              })}
            </div>
          </div>
        )
      })}
    </div>
  )
}
