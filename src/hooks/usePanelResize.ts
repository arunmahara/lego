import { useCallback, useRef } from 'react'

type Direction = 'horizontal' | 'vertical'

export function usePanelResize(direction: Direction, onResize: (delta: number) => void) {
  const startPos = useRef(0)

  const handlePointerDown = useCallback(
    (e: React.PointerEvent) => {
      e.preventDefault()
      startPos.current = direction === 'horizontal' ? e.clientX : e.clientY
      document.body.style.cursor = direction === 'horizontal' ? 'col-resize' : 'row-resize'
      document.body.style.userSelect = 'none'

      const onMove = (ev: PointerEvent) => {
        const current = direction === 'horizontal' ? ev.clientX : ev.clientY
        const delta = current - startPos.current
        startPos.current = current
        onResize(delta)
      }

      const onUp = () => {
        document.body.style.cursor = ''
        document.body.style.userSelect = ''
        document.removeEventListener('pointermove', onMove)
        document.removeEventListener('pointerup', onUp)
      }

      document.addEventListener('pointermove', onMove)
      document.addEventListener('pointerup', onUp)
    },
    [direction, onResize],
  )

  return { handlePointerDown }
}
