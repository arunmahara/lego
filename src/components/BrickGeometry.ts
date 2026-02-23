import type { BrickDefinition } from '../types'
import { STUD_RADIUS, STUD_HEIGHT } from '../constants'

export interface StudPosition {
  x: number
  z: number
}

export interface BrickGeometryData {
  bodyWidth: number
  bodyDepth: number
  bodyHeight: number
  studs: StudPosition[]
}

export function createBrickGeometry(def: BrickDefinition): BrickGeometryData {
  const studs: StudPosition[] = []

  if (def.category === 'slope') {
    // Slopes: studs only on the first row (non-sloped end)
    for (let x = 0; x < def.width; x++) {
      studs.push({
        x: x - (def.width - 1) / 2,
        z: -(def.depth - 1) / 2,
      })
    }
  } else {
    for (let x = 0; x < def.width; x++) {
      for (let z = 0; z < def.depth; z++) {
        studs.push({
          x: x - (def.width - 1) / 2,
          z: z - (def.depth - 1) / 2,
        })
      }
    }
  }

  return {
    bodyWidth: def.width,
    bodyDepth: def.depth,
    bodyHeight: def.height,
    studs,
  }
}

export { STUD_RADIUS, STUD_HEIGHT }
