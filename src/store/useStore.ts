import { create } from 'zustand'
import type { PlacedBrick, InteractionMode } from '../types'
import { MAX_UNDO_HISTORY, DEFAULT_GRID_SIZE, MIN_GRID_SIZE, MAX_GRID_SIZE } from '../constants'
import { hasBricksAbove } from '../utils/gridSnap'

interface HistoryEntry {
  bricks: PlacedBrick[]
}

interface LegoStore {
  // World state
  bricks: PlacedBrick[]
  selectedBrickType: string
  selectedColor: string
  mode: InteractionMode
  rotation: number
  gridSize: number

  // History
  past: HistoryEntry[]
  future: HistoryEntry[]

  // Actions
  addBrick: (position: [number, number, number]) => void
  removeBrick: (id: string) => boolean
  paintBrick: (id: string, color: string) => void
  setSelectedBrickType: (id: string) => void
  setSelectedColor: (color: string) => void
  setMode: (mode: InteractionMode) => void
  setGridSize: (size: number) => void
  cycleRotation: () => void
  undo: () => void
  redo: () => void
  loadBricks: (bricks: PlacedBrick[]) => void
  clearAll: () => void
}

let nextId = 1
const generateId = () => `brick-${nextId++}`

export const useStore = create<LegoStore>()((set, get) => ({
  bricks: [],
  selectedBrickType: 'brick-2x4',
  selectedColor: '#B40000',
  mode: 'build' as InteractionMode,
  rotation: 0,
  gridSize: DEFAULT_GRID_SIZE,
  past: [],
  future: [],

  addBrick: (position) => {
    const state = get()
    const newBrick: PlacedBrick = {
      id: generateId(),
      definitionId: state.selectedBrickType,
      position,
      rotation: state.rotation,
      color: state.selectedColor,
    }
    set({
      bricks: [...state.bricks, newBrick],
      past: [...state.past.slice(-MAX_UNDO_HISTORY + 1), { bricks: state.bricks }],
      future: [],
    })
  },

  removeBrick: (id) => {
    const state = get()
    if (hasBricksAbove(state.bricks, id)) return false
    set({
      bricks: state.bricks.filter((b) => b.id !== id),
      past: [...state.past.slice(-MAX_UNDO_HISTORY + 1), { bricks: state.bricks }],
      future: [],
    })
    return true
  },

  paintBrick: (id, color) => {
    const state = get()
    set({
      bricks: state.bricks.map((b) => (b.id === id ? { ...b, color } : b)),
      past: [...state.past.slice(-MAX_UNDO_HISTORY + 1), { bricks: state.bricks }],
      future: [],
    })
  },

  setSelectedBrickType: (id) => set({ selectedBrickType: id }),
  setSelectedColor: (color) => set({ selectedColor: color }),
  setMode: (mode) => set({ mode }),
  setGridSize: (size) => set({ gridSize: Math.round(Math.max(MIN_GRID_SIZE, Math.min(MAX_GRID_SIZE, size))) }),

  cycleRotation: () => {
    const rotation = (get().rotation + 90) % 360
    set({ rotation })
  },

  undo: () => {
    const { past, bricks, future } = get()
    if (past.length === 0) return
    const previous = past[past.length - 1]
    set({
      bricks: previous.bricks,
      past: past.slice(0, -1),
      future: [{ bricks }, ...future],
    })
  },

  redo: () => {
    const { past, bricks, future } = get()
    if (future.length === 0) return
    const next = future[0]
    set({
      bricks: next.bricks,
      past: [...past, { bricks }],
      future: future.slice(1),
    })
  },

  loadBricks: (bricks) => set({ bricks, past: [], future: [] }),
  clearAll: () => {
    const state = get()
    set({
      bricks: [],
      past: [...state.past.slice(-MAX_UNDO_HISTORY + 1), { bricks: state.bricks }],
      future: [],
    })
  },
}))
