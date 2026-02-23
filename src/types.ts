export type BrickCategory = 'brick' | 'plate' | 'slope'

export interface BrickDefinition {
  id: string
  name: string
  width: number
  depth: number
  height: number
  category: BrickCategory
}

export interface PlacedBrick {
  id: string
  definitionId: string
  position: [number, number, number]
  rotation: number // 0, 90, 180, 270
  color: string // hex
}

export interface LegoColor {
  name: string
  hex: string
}

export type InteractionMode = 'build' | 'delete' | 'paint' | 'camera'

export interface SavedProject {
  name: string
  thumbnail: string // base64 data URL
  timestamp: number
  bricks: PlacedBrick[]
  cameraPosition: [number, number, number]
  cameraTarget: [number, number, number]
}

export interface ChallengeStep {
  instruction: string
  bricks: {
    definitionId: string
    color: string
    position: [number, number, number]
    rotation: number
  }[]
}

export interface Challenge {
  id: string
  name: string
  difficulty: 'beginner' | 'intermediate' | 'advanced'
  steps: ChallengeStep[]
}
