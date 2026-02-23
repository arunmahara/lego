import { useStore } from '../../store/useStore'
import { useLayoutStore } from '../../store/useLayoutStore'
import { LEGO_COLORS } from '../../constants'
import './ColorPicker.css'

const ExpandIcon = () => (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor">
    <path d="M2 9l5-5 5 5" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

const CollapseDownIcon = () => (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor">
    <path d="M2 5l5 5 5-5" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

export function ColorPicker() {
  const selectedColor = useStore((s) => s.selectedColor)
  const setSelectedColor = useStore((s) => s.setSelectedColor)
  const bricks = useStore((s) => s.bricks)
  const colorPickerCollapsed = useLayoutStore((s) => s.colorPickerCollapsed)
  const toggleColorPicker = useLayoutStore((s) => s.toggleColorPicker)

  const selectedName = LEGO_COLORS.find((c) => c.hex === selectedColor)?.name ?? ''

  if (colorPickerCollapsed) {
    return (
      <button
        className="colorpicker-expand-btn"
        onClick={toggleColorPicker}
        title="Expand color picker (])"
      >
        <ExpandIcon />
        <span
          className="colorpicker-expand-swatch"
          style={{ backgroundColor: selectedColor }}
        />
      </button>
    )
  }

  return (
    <div className="color-picker">
      <button
        className="colorpicker-collapse-btn"
        onClick={toggleColorPicker}
        title="Collapse color picker (])"
      >
        <CollapseDownIcon />
      </button>
      <div className="color-swatches">
        {LEGO_COLORS.map((c) => (
          <button
            key={c.hex}
            className={`color-swatch ${selectedColor === c.hex ? 'selected' : ''}`}
            style={{ backgroundColor: c.hex }}
            onClick={() => setSelectedColor(c.hex)}
            title={c.name}
          />
        ))}
      </div>
      <div className="color-info">
        {selectedName && <span className="color-name">{selectedName}</span>}
        <span className="brick-count">Bricks: {bricks.length}</span>
      </div>
    </div>
  )
}
