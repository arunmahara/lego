import { describe, it, expect } from 'vitest'
import {
  snapToGrid,
  getStackHeight,
  getEffectiveDimensions,
  getBrickFootprint,
  hasBricksAbove,
} from '../utils/gridSnap'
import type { PlacedBrick } from '../types'

describe('snapToGrid', () => {
  it('snaps position to nearest stud', () => {
    expect(snapToGrid(1.3, 2.7, 32)).toEqual([1, 3])
  })

  it('snaps to 0 for negative values close to 0', () => {
    expect(snapToGrid(0.2, 0.4, 32)).toEqual([0, 0])
  })

  it('clamps to grid bounds', () => {
    expect(snapToGrid(-5, 50, 32)).toEqual([0, 31])
  })

  it('clamps to custom grid size', () => {
    expect(snapToGrid(-5, 50, 16)).toEqual([0, 15])
  })
})

describe('getEffectiveDimensions', () => {
  it('returns unchanged dimensions for rotation 0', () => {
    expect(getEffectiveDimensions(2, 4, 0)).toEqual([2, 4])
  })

  it('returns unchanged dimensions for rotation 180', () => {
    expect(getEffectiveDimensions(2, 4, 180)).toEqual([2, 4])
  })

  it('swaps dimensions for rotation 90', () => {
    expect(getEffectiveDimensions(2, 4, 90)).toEqual([4, 2])
  })

  it('swaps dimensions for rotation 270', () => {
    expect(getEffectiveDimensions(2, 4, 270)).toEqual([4, 2])
  })

  it('handles negative rotation values', () => {
    expect(getEffectiveDimensions(2, 4, -90)).toEqual([4, 2])
  })

  it('handles rotation > 360', () => {
    expect(getEffectiveDimensions(2, 4, 450)).toEqual([4, 2])
  })
})

describe('getBrickFootprint', () => {
  it('returns single cell for 1x1 brick', () => {
    const cells = getBrickFootprint(5, 5, 1, 1, 0)
    expect(cells).toEqual([[5, 5]])
  })

  it('returns correct cells for 2x4 brick at rotation 0', () => {
    const cells = getBrickFootprint(5, 5, 2, 4, 0)
    expect(cells).toHaveLength(8)
    // Width=2 centered: x = 5 - 0.5 + 0 = 4.5, x = 5 - 0.5 + 1 = 5.5
    // Depth=4 centered: z = 5 - 1.5 + 0..3 = 3.5, 4.5, 5.5, 6.5
    expect(cells).toContainEqual([4.5, 3.5])
    expect(cells).toContainEqual([4.5, 4.5])
    expect(cells).toContainEqual([4.5, 5.5])
    expect(cells).toContainEqual([4.5, 6.5])
    expect(cells).toContainEqual([5.5, 3.5])
    expect(cells).toContainEqual([5.5, 4.5])
    expect(cells).toContainEqual([5.5, 5.5])
    expect(cells).toContainEqual([5.5, 6.5])
  })

  it('swaps width/depth for 2x4 brick at rotation 90', () => {
    const cells = getBrickFootprint(5, 5, 2, 4, 90)
    expect(cells).toHaveLength(8)
    // Effective: width=4, depth=2
    // Width=4 centered: x = 5 - 1.5 + 0..3 = 3.5, 4.5, 5.5, 6.5
    // Depth=2 centered: z = 5 - 0.5 + 0..1 = 4.5, 5.5
    expect(cells).toContainEqual([3.5, 4.5])
    expect(cells).toContainEqual([3.5, 5.5])
    expect(cells).toContainEqual([6.5, 4.5])
    expect(cells).toContainEqual([6.5, 5.5])
  })

  it('returns correct cells for 1x2 brick', () => {
    const cells = getBrickFootprint(3, 3, 1, 2, 0)
    expect(cells).toHaveLength(2)
    expect(cells).toContainEqual([3, 2.5])
    expect(cells).toContainEqual([3, 3.5])
  })
})

describe('getStackHeight', () => {
  it('returns 0 when no bricks below', () => {
    expect(getStackHeight([], 5, 5, 'brick-1x1')).toBe(0)
  })

  it('returns height of brick below', () => {
    const bricks: PlacedBrick[] = [
      { id: '1', definitionId: 'brick-1x1', position: [5, 0, 5], rotation: 0, color: '#F00' },
    ]
    expect(getStackHeight(bricks, 5, 5, 'brick-1x1')).toBeCloseTo(1.2)
  })

  it('detects overlap with multi-cell brick footprint', () => {
    // Place a 2x4 brick at (5, 0, 5)
    const bricks: PlacedBrick[] = [
      { id: '1', definitionId: 'brick-2x4', position: [5, 0, 5], rotation: 0, color: '#F00' },
    ]
    // A 1x1 brick at (4.5, ?, 3.5) should overlap with the 2x4's footprint
    expect(getStackHeight(bricks, 4.5, 3.5, 'brick-1x1', 0)).toBeCloseTo(1.2)
  })

  it('does not detect overlap outside footprint', () => {
    const bricks: PlacedBrick[] = [
      { id: '1', definitionId: 'brick-1x1', position: [5, 0, 5], rotation: 0, color: '#F00' },
    ]
    expect(getStackHeight(bricks, 7, 7, 'brick-1x1', 0)).toBe(0)
  })

  it('accounts for rotation of existing bricks', () => {
    // Place a 2x4 brick rotated 90deg at (5, 0, 5)
    // Effective: width=4, depth=2 → x from 3.5..6.5, z from 4.5..5.5
    const bricks: PlacedBrick[] = [
      { id: '1', definitionId: 'brick-2x4', position: [5, 0, 5], rotation: 90, color: '#F00' },
    ]
    // (3.5, 4.5) should overlap
    expect(getStackHeight(bricks, 3.5, 4.5, 'brick-1x1', 0)).toBeCloseTo(1.2)
    // (4.5, 3.5) should NOT overlap (was in the unrotated footprint but not rotated)
    expect(getStackHeight(bricks, 4.5, 3.5, 'brick-1x1', 0)).toBe(0)
  })

  it('accounts for rotation of the new brick', () => {
    // Place a 1x1 brick at (6.5, 0, 4.5)
    const bricks: PlacedBrick[] = [
      { id: '1', definitionId: 'brick-1x1', position: [6.5, 0, 4.5], rotation: 0, color: '#F00' },
    ]
    // A 2x4 at center (5,5) rotation 90 has effective width=4, depth=2
    // Cells: x = 3.5..6.5, z = 4.5..5.5 → (6.5, 4.5) overlaps
    expect(getStackHeight(bricks, 5, 5, 'brick-2x4', 90)).toBeCloseTo(1.2)
    // Same brick at rotation 0 has width=2, depth=4
    // Cells: x = 4.5..5.5, z = 3.5..6.5 → (6.5, 4.5) does NOT overlap
    expect(getStackHeight(bricks, 5, 5, 'brick-2x4', 0)).toBe(0)
  })

  it('stacks correctly with multiple bricks', () => {
    const bricks: PlacedBrick[] = [
      { id: '1', definitionId: 'brick-1x1', position: [5, 0, 5], rotation: 0, color: '#F00' },
      { id: '2', definitionId: 'brick-1x1', position: [5, 1.2, 5], rotation: 0, color: '#F00' },
    ]
    expect(getStackHeight(bricks, 5, 5, 'brick-1x1', 0)).toBeCloseTo(2.4)
  })

  it('defaults rotation to 0 when not provided', () => {
    const bricks: PlacedBrick[] = [
      { id: '1', definitionId: 'brick-1x1', position: [5, 0, 5], rotation: 0, color: '#F00' },
    ]
    expect(getStackHeight(bricks, 5, 5, 'brick-1x1')).toBeCloseTo(1.2)
  })
})

describe('hasBricksAbove', () => {
  it('returns false when no bricks above', () => {
    const bricks: PlacedBrick[] = [
      { id: '1', definitionId: 'brick-1x1', position: [5, 0, 5], rotation: 0, color: '#F00' },
    ]
    expect(hasBricksAbove(bricks, '1')).toBe(false)
  })

  it('returns true when a brick is directly on top', () => {
    const bricks: PlacedBrick[] = [
      { id: '1', definitionId: 'brick-1x1', position: [5, 0, 5], rotation: 0, color: '#F00' },
      { id: '2', definitionId: 'brick-1x1', position: [5, 1.2, 5], rotation: 0, color: '#00F' },
    ]
    expect(hasBricksAbove(bricks, '1')).toBe(true)
  })

  it('returns false for the topmost brick', () => {
    const bricks: PlacedBrick[] = [
      { id: '1', definitionId: 'brick-1x1', position: [5, 0, 5], rotation: 0, color: '#F00' },
      { id: '2', definitionId: 'brick-1x1', position: [5, 1.2, 5], rotation: 0, color: '#00F' },
    ]
    expect(hasBricksAbove(bricks, '2')).toBe(false)
  })

  it('returns false when bricks are adjacent but not on top', () => {
    const bricks: PlacedBrick[] = [
      { id: '1', definitionId: 'brick-1x1', position: [5, 0, 5], rotation: 0, color: '#F00' },
      { id: '2', definitionId: 'brick-1x1', position: [6, 0, 5], rotation: 0, color: '#00F' },
    ]
    expect(hasBricksAbove(bricks, '1')).toBe(false)
  })

  it('detects brick above with overlapping multi-cell footprint', () => {
    // 2x4 brick at bottom, 1x1 brick sitting on one of its cells
    const bricks: PlacedBrick[] = [
      { id: '1', definitionId: 'brick-2x4', position: [5, 0, 5], rotation: 0, color: '#F00' },
      { id: '2', definitionId: 'brick-1x1', position: [4.5, 1.2, 3.5], rotation: 0, color: '#00F' },
    ]
    expect(hasBricksAbove(bricks, '1')).toBe(true)
  })

  it('accounts for rotation when checking above', () => {
    // 2x4 at rotation 90 with a brick on top at a rotated position
    const bricks: PlacedBrick[] = [
      { id: '1', definitionId: 'brick-2x4', position: [5, 0, 5], rotation: 90, color: '#F00' },
      { id: '2', definitionId: 'brick-1x1', position: [3.5, 1.2, 4.5], rotation: 0, color: '#00F' },
    ]
    expect(hasBricksAbove(bricks, '1')).toBe(true)
  })

  it('returns false for non-existent brick id', () => {
    const bricks: PlacedBrick[] = [
      { id: '1', definitionId: 'brick-1x1', position: [5, 0, 5], rotation: 0, color: '#F00' },
    ]
    expect(hasBricksAbove(bricks, 'nonexistent')).toBe(false)
  })

  it('handles 3-brick tower correctly', () => {
    const bricks: PlacedBrick[] = [
      { id: '1', definitionId: 'brick-1x1', position: [5, 0, 5], rotation: 0, color: '#F00' },
      { id: '2', definitionId: 'brick-1x1', position: [5, 1.2, 5], rotation: 0, color: '#0F0' },
      { id: '3', definitionId: 'brick-1x1', position: [5, 2.4, 5], rotation: 0, color: '#00F' },
    ]
    expect(hasBricksAbove(bricks, '1')).toBe(true)  // brick 2 on top
    expect(hasBricksAbove(bricks, '2')).toBe(true)  // brick 3 on top
    expect(hasBricksAbove(bricks, '3')).toBe(false) // nothing on top
  })
})
