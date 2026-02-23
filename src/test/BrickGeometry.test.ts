import { describe, it, expect } from 'vitest'
import { createBrickGeometry } from '../components/BrickGeometry'
import { BRICK_CATALOG } from '../constants'

describe('createBrickGeometry', () => {
  it('creates geometry for a 2x4 brick', () => {
    const def = BRICK_CATALOG.find((b) => b.id === 'brick-2x4')!
    const { bodyWidth, bodyDepth, bodyHeight, studs } = createBrickGeometry(def)
    expect(bodyWidth).toBe(2)
    expect(bodyDepth).toBe(4)
    expect(bodyHeight).toBe(1.2)
    expect(studs).toHaveLength(8) // 2 x 4
  })

  it('creates geometry for a 1x1 plate', () => {
    const def = BRICK_CATALOG.find((b) => b.id === 'plate-1x1')!
    const { bodyHeight, studs } = createBrickGeometry(def)
    expect(bodyHeight).toBe(0.4)
    expect(studs).toHaveLength(1)
  })

  it('slopes have no studs on sloped portion', () => {
    const def = BRICK_CATALOG.find((b) => b.id === 'slope-1x2')!
    const { studs } = createBrickGeometry(def)
    // slope-1x2: only 1 row of studs (the flat row), not 2
    expect(studs).toHaveLength(1)
  })
})
