import type { BrickDefinition, LegoColor } from './types'

export const STUD_SIZE = 1
export const BRICK_HEIGHT = 1.2
export const PLATE_HEIGHT = 0.4
export const DEFAULT_GRID_SIZE = 32
export const MIN_GRID_SIZE = 8
export const MAX_GRID_SIZE = 128
export const GRID_SIZE = DEFAULT_GRID_SIZE
export const STUD_RADIUS = 0.24
export const STUD_HEIGHT = 0.18

export const BRICK_CATALOG: BrickDefinition[] = [
  { id: 'brick-1x1', name: 'Brick 1x1', width: 1, depth: 1, height: BRICK_HEIGHT, category: 'brick' },
  { id: 'brick-1x2', name: 'Brick 1x2', width: 1, depth: 2, height: BRICK_HEIGHT, category: 'brick' },
  { id: 'brick-2x2', name: 'Brick 2x2', width: 2, depth: 2, height: BRICK_HEIGHT, category: 'brick' },
  { id: 'brick-2x4', name: 'Brick 2x4', width: 2, depth: 4, height: BRICK_HEIGHT, category: 'brick' },
  { id: 'plate-1x1', name: 'Plate 1x1', width: 1, depth: 1, height: PLATE_HEIGHT, category: 'plate' },
  { id: 'plate-2x4', name: 'Plate 2x4', width: 2, depth: 4, height: PLATE_HEIGHT, category: 'plate' },
  { id: 'slope-1x2', name: 'Slope 1x2', width: 1, depth: 2, height: BRICK_HEIGHT, category: 'slope' },
  { id: 'slope-2x2', name: 'Slope 2x2', width: 2, depth: 2, height: BRICK_HEIGHT, category: 'slope' },
]

export const LEGO_COLORS: LegoColor[] = [
  { name: 'Red', hex: '#B40000' },
  { name: 'Blue', hex: '#0055BF' },
  { name: 'Yellow', hex: '#F2CD37' },
  { name: 'Green', hex: '#237841' },
  { name: 'White', hex: '#FFFFFF' },
  { name: 'Black', hex: '#1B2A34' },
  { name: 'Orange', hex: '#FE8A18' },
  { name: 'Lime', hex: '#BBE90B' },
  { name: 'Dark Blue', hex: '#0A3463' },
  { name: 'Dark Green', hex: '#184632' },
  { name: 'Brown', hex: '#583927' },
  { name: 'Tan', hex: '#E4CD9E' },
  { name: 'Light Gray', hex: '#A0A5A9' },
  { name: 'Dark Gray', hex: '#6C6E68' },
  { name: 'Pink', hex: '#FC97AC' },
  { name: 'Purple', hex: '#81007B' },
]

export const MAX_UNDO_HISTORY = 100
export const AUTOSAVE_INTERVAL_MS = 30_000
export const MAX_SAVE_SLOTS = 10
