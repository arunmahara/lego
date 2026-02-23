import { BRICK_CATALOG } from '../constants'
import type { PlacedBrick } from '../types'

export function snapToGrid(x: number, z: number, gridSize: number): [number, number] {
  const snappedX = Math.max(0, Math.min(gridSize - 1, Math.round(x)))
  const snappedZ = Math.max(0, Math.min(gridSize - 1, Math.round(z)))
  return [snappedX, snappedZ]
}

/**
 * Returns [effectiveWidth, effectiveDepth] after applying rotation.
 * 0/180 → unchanged, 90/270 → swapped.
 */
export function getEffectiveDimensions(
  width: number,
  depth: number,
  rotation: number
): [number, number] {
  const normalized = ((rotation % 360) + 360) % 360
  if (normalized === 90 || normalized === 270) {
    return [depth, width]
  }
  return [width, depth]
}

/**
 * Returns all grid cells [x, z] a brick occupies, accounting for rotation.
 * Uses the same centering logic as BrickGeometry.ts: offset = i - (dim-1)/2
 */
export function getBrickFootprint(
  cx: number,
  cz: number,
  width: number,
  depth: number,
  rotation: number
): [number, number][] {
  const [effW, effD] = getEffectiveDimensions(width, depth, rotation)
  const cells: [number, number][] = []

  for (let dx = 0; dx < effW; dx++) {
    for (let dz = 0; dz < effD; dz++) {
      cells.push([
        cx + dx - (effW - 1) / 2,
        cz + dz - (effD - 1) / 2,
      ])
    }
  }

  return cells
}

/**
 * Checks if any other brick is resting directly on top of the target brick.
 */
export function hasBricksAbove(bricks: PlacedBrick[], targetId: string): boolean {
  const target = bricks.find((b) => b.id === targetId)
  if (!target) return false

  const targetDef = BRICK_CATALOG.find((d) => d.id === target.definitionId)
  if (!targetDef) return false

  const targetTopY = target.position[1] + targetDef.height
  const targetFootprint = getBrickFootprint(
    target.position[0],
    target.position[2],
    targetDef.width,
    targetDef.depth,
    target.rotation
  )
  const targetCells = new Set(targetFootprint.map(([x, z]) => `${x},${z}`))

  for (const brick of bricks) {
    if (brick.id === targetId) continue

    const bottomY = brick.position[1]
    if (Math.abs(bottomY - targetTopY) > 0.01) continue

    const def = BRICK_CATALOG.find((d) => d.id === brick.definitionId)
    if (!def) continue

    const footprint = getBrickFootprint(
      brick.position[0],
      brick.position[2],
      def.width,
      def.depth,
      brick.rotation
    )

    for (const [x, z] of footprint) {
      if (targetCells.has(`${x},${z}`)) return true
    }
  }

  return false
}

export function getStackHeight(
  bricks: PlacedBrick[],
  cx: number,
  cz: number,
  definitionId: string,
  rotation: number = 0
): number {
  const newDef = BRICK_CATALOG.find((d) => d.id === definitionId)
  if (!newDef) return 0

  const newFootprint = getBrickFootprint(cx, cz, newDef.width, newDef.depth, rotation)
  const newCells = new Set(newFootprint.map(([x, z]) => `${x},${z}`))

  let maxHeight = 0

  for (const brick of bricks) {
    const def = BRICK_CATALOG.find((d) => d.id === brick.definitionId)
    if (!def) continue

    const footprint = getBrickFootprint(
      brick.position[0],
      brick.position[2],
      def.width,
      def.depth,
      brick.rotation
    )

    let overlaps = false
    for (const [x, z] of footprint) {
      if (newCells.has(`${x},${z}`)) {
        overlaps = true
        break
      }
    }

    if (overlaps) {
      const topOfBrick = brick.position[1] + def.height
      if (topOfBrick > maxHeight) {
        maxHeight = topOfBrick
      }
    }
  }

  return maxHeight
}
