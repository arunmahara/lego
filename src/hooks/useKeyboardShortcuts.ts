import { useEffect } from 'react'
import { useStore } from '../store/useStore'
import { useLayoutStore } from '../store/useLayoutStore'
import { BRICK_CATALOG } from '../constants'

export function useKeyboardShortcuts() {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Don't capture when typing in inputs
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return

      // Brick quick-select: 1-8
      const num = parseInt(e.key)
      if (num >= 1 && num <= BRICK_CATALOG.length) {
        useStore.getState().setSelectedBrickType(BRICK_CATALOG[num - 1].id)
        return
      }

      switch (e.key.toLowerCase()) {
        case 'r':
          useStore.getState().cycleRotation()
          break
        case 'b':
          useStore.getState().setMode('build')
          break
        case 'd':
          useStore.getState().setMode('delete')
          break
        case 'p':
          useStore.getState().setMode('paint')
          break
        case 'c':
          useStore.getState().setMode('camera')
          break
        case 'z':
          if (e.ctrlKey || e.metaKey) {
            e.preventDefault()
            if (e.shiftKey) {
              useStore.getState().redo()
            } else {
              useStore.getState().undo()
            }
          }
          break
        case 'y':
          if (e.ctrlKey || e.metaKey) {
            e.preventDefault()
            useStore.getState().redo()
          }
          break
        case 's':
          if (e.ctrlKey || e.metaKey) {
            e.preventDefault()
            // Trigger save dialog via custom event
            window.dispatchEvent(new CustomEvent('lego-save'))
          }
          break
        case '[':
          useLayoutStore.getState().togglePalette()
          break
        case ']':
          useLayoutStore.getState().toggleColorPicker()
          break
        case '\\':
          useLayoutStore.getState().applyPreset('fullCanvas')
          break
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])
}
