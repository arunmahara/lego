import { useState, useRef, useEffect } from 'react'
import { useLayoutStore } from '../../store/useLayoutStore'
import './LayoutPresets.css'

const LayoutIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
    <rect x="1" y="1" width="5" height="14" rx="1" stroke="currentColor" strokeWidth="1.5" fill="none" />
    <rect x="8" y="1" width="7" height="9" rx="1" stroke="currentColor" strokeWidth="1.5" fill="none" />
    <rect x="8" y="12" width="7" height="3" rx="1" stroke="currentColor" strokeWidth="1.5" fill="none" />
  </svg>
)

const presets = [
  { id: 'standard' as const, label: 'Standard', description: 'Default layout' },
  { id: 'fullCanvas' as const, label: 'Full Canvas', description: 'Hide all panels' },
  { id: 'compact' as const, label: 'Compact', description: 'Narrow palette' },
]

export function LayoutPresets() {
  const [open, setOpen] = useState(false)
  const applyPreset = useLayoutStore((s) => s.applyPreset)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return
    const handleClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false)
      }
    }
    document.addEventListener('pointerdown', handleClick)
    return () => document.removeEventListener('pointerdown', handleClick)
  }, [open])

  return (
    <div className="layout-presets" ref={ref}>
      <button
        className="toolbar-btn"
        onClick={() => setOpen((v) => !v)}
        title="Layout presets"
      >
        <span className="toolbar-btn-icon"><LayoutIcon /></span>
        <span className="toolbar-btn-label">Layout</span>
      </button>
      {open && (
        <div className="layout-presets-dropdown">
          {presets.map((p) => (
            <button
              key={p.id}
              className="layout-preset-option"
              onClick={() => {
                applyPreset(p.id)
                setOpen(false)
              }}
            >
              <span className="layout-preset-label">{p.label}</span>
              <span className="layout-preset-desc">{p.description}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
