import { describe, it, expect } from 'vitest'
import { BRICK_CATALOG, LEGO_COLORS, GRID_SIZE, DEFAULT_GRID_SIZE, MIN_GRID_SIZE, MAX_GRID_SIZE, STUD_SIZE, BRICK_HEIGHT, PLATE_HEIGHT } from '../constants'

describe('Constants', () => {
  it('has correct grid dimensions', () => {
    expect(GRID_SIZE).toBe(32)
    expect(DEFAULT_GRID_SIZE).toBe(32)
    expect(MIN_GRID_SIZE).toBe(8)
    expect(MAX_GRID_SIZE).toBe(128)
    expect(STUD_SIZE).toBe(1)
    expect(BRICK_HEIGHT).toBe(1.2)
    expect(PLATE_HEIGHT).toBe(0.4)
  })

  it('has 8 brick types in MVP catalog', () => {
    expect(BRICK_CATALOG).toHaveLength(8)
  })

  it('each brick has required properties', () => {
    for (const brick of BRICK_CATALOG) {
      expect(brick).toHaveProperty('id')
      expect(brick).toHaveProperty('name')
      expect(brick).toHaveProperty('width')
      expect(brick).toHaveProperty('depth')
      expect(brick).toHaveProperty('height')
      expect(brick).toHaveProperty('category')
    }
  })

  it('has 16 Lego colors', () => {
    expect(LEGO_COLORS).toHaveLength(16)
  })

  it('each color has name and hex', () => {
    for (const color of LEGO_COLORS) {
      expect(color).toHaveProperty('name')
      expect(color).toHaveProperty('hex')
      expect(color.hex).toMatch(/^#[0-9a-fA-F]{6}$/)
    }
  })
})
