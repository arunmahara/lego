import { describe, it, expect, beforeEach } from 'vitest'
import { useLayoutStore } from '../store/useLayoutStore'

describe('useLayoutStore', () => {
  beforeEach(() => {
    localStorage.clear()
    useLayoutStore.setState({
      paletteWidth: 216,
      paletteCollapsed: false,
      colorPickerCollapsed: false,
    })
  })

  it('has correct default values', () => {
    const state = useLayoutStore.getState()
    expect(state.paletteWidth).toBe(216)
    expect(state.paletteCollapsed).toBe(false)
    expect(state.colorPickerCollapsed).toBe(false)
  })

  describe('setPaletteWidth', () => {
    it('sets palette width', () => {
      useLayoutStore.getState().setPaletteWidth(250)
      expect(useLayoutStore.getState().paletteWidth).toBe(250)
    })

    it('clamps width to minimum 160', () => {
      useLayoutStore.getState().setPaletteWidth(100)
      expect(useLayoutStore.getState().paletteWidth).toBe(160)
    })

    it('clamps width to maximum 320', () => {
      useLayoutStore.getState().setPaletteWidth(400)
      expect(useLayoutStore.getState().paletteWidth).toBe(320)
    })

    it('rounds fractional widths', () => {
      useLayoutStore.getState().setPaletteWidth(200.7)
      expect(useLayoutStore.getState().paletteWidth).toBe(201)
    })
  })

  describe('togglePalette', () => {
    it('toggles palette collapsed state', () => {
      expect(useLayoutStore.getState().paletteCollapsed).toBe(false)
      useLayoutStore.getState().togglePalette()
      expect(useLayoutStore.getState().paletteCollapsed).toBe(true)
      useLayoutStore.getState().togglePalette()
      expect(useLayoutStore.getState().paletteCollapsed).toBe(false)
    })
  })

  describe('toggleColorPicker', () => {
    it('toggles color picker collapsed state', () => {
      expect(useLayoutStore.getState().colorPickerCollapsed).toBe(false)
      useLayoutStore.getState().toggleColorPicker()
      expect(useLayoutStore.getState().colorPickerCollapsed).toBe(true)
      useLayoutStore.getState().toggleColorPicker()
      expect(useLayoutStore.getState().colorPickerCollapsed).toBe(false)
    })
  })

  describe('applyPreset', () => {
    it('standard preset restores defaults', () => {
      useLayoutStore.getState().setPaletteWidth(280)
      useLayoutStore.getState().togglePalette()
      useLayoutStore.getState().toggleColorPicker()
      useLayoutStore.getState().applyPreset('standard')
      const state = useLayoutStore.getState()
      expect(state.paletteWidth).toBe(216)
      expect(state.paletteCollapsed).toBe(false)
      expect(state.colorPickerCollapsed).toBe(false)
    })

    it('fullCanvas preset collapses both panels', () => {
      useLayoutStore.getState().applyPreset('fullCanvas')
      const state = useLayoutStore.getState()
      expect(state.paletteCollapsed).toBe(true)
      expect(state.colorPickerCollapsed).toBe(true)
    })

    it('compact preset sets narrow palette', () => {
      useLayoutStore.getState().applyPreset('compact')
      const state = useLayoutStore.getState()
      expect(state.paletteWidth).toBe(160)
      expect(state.paletteCollapsed).toBe(false)
      expect(state.colorPickerCollapsed).toBe(false)
    })
  })

  describe('localStorage persistence', () => {
    it('persists state to localStorage on change', () => {
      useLayoutStore.getState().setPaletteWidth(280)
      const stored = JSON.parse(localStorage.getItem('lego-layout')!)
      expect(stored.paletteWidth).toBe(280)
    })

    it('persists collapsed state', () => {
      useLayoutStore.getState().togglePalette()
      const stored = JSON.parse(localStorage.getItem('lego-layout')!)
      expect(stored.paletteCollapsed).toBe(true)
    })

    it('persists preset changes', () => {
      useLayoutStore.getState().applyPreset('fullCanvas')
      const stored = JSON.parse(localStorage.getItem('lego-layout')!)
      expect(stored.paletteCollapsed).toBe(true)
      expect(stored.colorPickerCollapsed).toBe(true)
    })
  })
})
