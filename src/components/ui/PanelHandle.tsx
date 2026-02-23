import { useCallback } from 'react'
import { useLayoutStore } from '../../store/useLayoutStore'
import { usePanelResize } from '../../hooks/usePanelResize'
import './PanelHandle.css'

export function PanelHandle() {
  const paletteWidth = useLayoutStore((s) => s.paletteWidth)
  const paletteCollapsed = useLayoutStore((s) => s.paletteCollapsed)
  const setPaletteWidth = useLayoutStore((s) => s.setPaletteWidth)

  const onResize = useCallback(
    (delta: number) => {
      setPaletteWidth(useLayoutStore.getState().paletteWidth + delta)
    },
    [setPaletteWidth],
  )

  const { handlePointerDown } = usePanelResize('horizontal', onResize)

  if (paletteCollapsed) return null

  return (
    <div
      className="panel-handle"
      style={{ left: paletteWidth }}
      onPointerDown={handlePointerDown}
    >
      <div className="panel-handle-dots">
        <span />
        <span />
        <span />
      </div>
    </div>
  )
}
