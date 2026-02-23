import { describe, it, expect } from 'vitest'
import { serializeProject, deserializeProject } from '../utils/storage'
import type { PlacedBrick } from '../types'

describe('storage serialization', () => {
  const testBricks: PlacedBrick[] = [
    { id: '1', definitionId: 'brick-2x4', position: [5, 0, 5], rotation: 0, color: '#B40000' },
    { id: '2', definitionId: 'brick-1x1', position: [5, 1.2, 5], rotation: 90, color: '#0055BF' },
  ]

  it('serializes and deserializes bricks', () => {
    const json = serializeProject('Test', testBricks, [20, 15, 20], [16, 0, 16])
    const parsed = deserializeProject(json)
    expect(parsed.name).toBe('Test')
    expect(parsed.bricks).toHaveLength(2)
    expect(parsed.bricks[0].definitionId).toBe('brick-2x4')
  })

  it('produces valid JSON', () => {
    const json = serializeProject('Test', testBricks, [20, 15, 20], [16, 0, 16])
    expect(() => JSON.parse(json)).not.toThrow()
  })

  it('preserves all brick properties', () => {
    const json = serializeProject('Test', testBricks, [20, 15, 20], [16, 0, 16])
    const parsed = deserializeProject(json)
    expect(parsed.bricks[1].rotation).toBe(90)
    expect(parsed.bricks[1].color).toBe('#0055BF')
    expect(parsed.bricks[1].position).toEqual([5, 1.2, 5])
  })

  it('preserves camera position', () => {
    const json = serializeProject('Test', testBricks, [20, 15, 20], [16, 0, 16])
    const parsed = deserializeProject(json)
    expect(parsed.cameraPosition).toEqual([20, 15, 20])
    expect(parsed.cameraTarget).toEqual([16, 0, 16])
  })
})
