import { create } from 'zustand'

const STORAGE_KEY = 'lego-layout'
const MIN_PALETTE_WIDTH = 160
const MAX_PALETTE_WIDTH = 320
const DEFAULT_PALETTE_WIDTH = 216

type LayoutPreset = 'standard' | 'fullCanvas' | 'compact'

interface LayoutStore {
  paletteWidth: number
  paletteCollapsed: boolean
  colorPickerCollapsed: boolean

  setPaletteWidth: (width: number) => void
  togglePalette: () => void
  toggleColorPicker: () => void
  applyPreset: (preset: LayoutPreset) => void
}

function clampWidth(w: number): number {
  return Math.max(MIN_PALETTE_WIDTH, Math.min(MAX_PALETTE_WIDTH, Math.round(w)))
}

function loadFromStorage(): Partial<LayoutStore> {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return {}
    const data = JSON.parse(raw)
    return {
      paletteWidth: typeof data.paletteWidth === 'number' ? clampWidth(data.paletteWidth) : undefined,
      paletteCollapsed: typeof data.paletteCollapsed === 'boolean' ? data.paletteCollapsed : undefined,
      colorPickerCollapsed: typeof data.colorPickerCollapsed === 'boolean' ? data.colorPickerCollapsed : undefined,
    }
  } catch {
    return {}
  }
}

function persist(state: LayoutStore) {
  try {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        paletteWidth: state.paletteWidth,
        paletteCollapsed: state.paletteCollapsed,
        colorPickerCollapsed: state.colorPickerCollapsed,
      }),
    )
  } catch {
    // localStorage full or unavailable
  }
}

const saved = loadFromStorage()

export const useLayoutStore = create<LayoutStore>()((set, get) => ({
  paletteWidth: saved.paletteWidth ?? DEFAULT_PALETTE_WIDTH,
  paletteCollapsed: saved.paletteCollapsed ?? false,
  colorPickerCollapsed: saved.colorPickerCollapsed ?? false,

  setPaletteWidth: (width) => {
    const clamped = clampWidth(width)
    set({ paletteWidth: clamped })
    persist(get())
  },

  togglePalette: () => {
    set((s) => ({ paletteCollapsed: !s.paletteCollapsed }))
    persist(get())
  },

  toggleColorPicker: () => {
    set((s) => ({ colorPickerCollapsed: !s.colorPickerCollapsed }))
    persist(get())
  },

  applyPreset: (preset) => {
    switch (preset) {
      case 'standard':
        set({ paletteWidth: DEFAULT_PALETTE_WIDTH, paletteCollapsed: false, colorPickerCollapsed: false })
        break
      case 'fullCanvas':
        set({ paletteCollapsed: true, colorPickerCollapsed: true })
        break
      case 'compact':
        set({ paletteWidth: MIN_PALETTE_WIDTH, paletteCollapsed: false, colorPickerCollapsed: false })
        break
    }
    persist(get())
  },
}))
