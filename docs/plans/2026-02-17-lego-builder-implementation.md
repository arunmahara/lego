# Lego Builder Implementation Plan

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Build a web-based 3D Lego building game with sandbox mode, guided challenges, and responsive UI.

**Architecture:** React SPA with React Three Fiber for 3D rendering. Zustand manages world state (placed bricks, undo/redo, UI mode). Grid-snapping raycaster for brick placement. Local persistence via IndexedDB.

**Tech Stack:** React 18, TypeScript, Vite, React Three Fiber, @react-three/drei, Zustand, Docker

**Design doc:** `docs/plans/2026-02-17-lego-builder-design.md`

**Note:** Skip git commits throughout — user preference.

---

### Task 1: Project Scaffolding

**Files:**
- Create: `package.json`, `tsconfig.json`, `vite.config.ts`, `index.html`
- Create: `src/main.tsx`, `src/App.tsx`, `src/App.css`
- Create: `Dockerfile`, `.dockerignore`

**Step 1: Scaffold Vite + React + TypeScript project**

Run:
```bash
cd /mnt/c/Users/Arun.Mahara/Desktop/lego
npm create vite@latest . -- --template react-ts
```

If prompted about non-empty directory, confirm. Expected: project scaffolded with `package.json`, `src/`, etc.

**Step 2: Install dependencies**

Run:
```bash
npm install three @react-three/fiber @react-three/drei zustand
npm install -D @types/three
```

Expected: packages added to `package.json`, `node_modules/` created.

**Step 3: Install testing dependencies**

Run:
```bash
npm install -D vitest @testing-library/react @testing-library/jest-dom jsdom @testing-library/user-event
```

**Step 4: Configure Vitest**

Add to `vite.config.ts`:
```ts
/// <reference types="vitest" />
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: './src/test/setup.ts',
    css: true,
  },
})
```

Create `src/test/setup.ts`:
```ts
import '@testing-library/jest-dom'
```

Add to `tsconfig.json` under `compilerOptions`:
```json
"types": ["vitest/globals"]
```

Add to `package.json` scripts:
```json
"test": "vitest",
"test:run": "vitest run"
```

**Step 5: Clean up default Vite boilerplate**

- Replace `src/App.tsx` with minimal shell:
```tsx
function App() {
  return <div className="app">Lego Builder</div>
}
export default App
```
- Replace `src/App.css` with empty file
- Delete `src/assets/` directory if present

**Step 6: Create Dockerfile**

Create `Dockerfile`:
```dockerfile
FROM node:20-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM nginx:alpine
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

Create `.dockerignore`:
```
node_modules
dist
.git
```

**Step 7: Verify the app runs**

Run: `npm run dev`
Expected: Vite dev server starts, browser shows "Lego Builder" at localhost:5173.

**Step 8: Verify tests run**

Run: `npm run test:run`
Expected: test runner initializes (0 tests found is fine at this point).

---

### Task 2: TypeScript Types & Constants

**Files:**
- Create: `src/types.ts`
- Create: `src/constants.ts`
- Test: `src/test/constants.test.ts`

**Step 1: Write test for constants**

Create `src/test/constants.test.ts`:
```ts
import { describe, it, expect } from 'vitest'
import { BRICK_CATALOG, LEGO_COLORS, GRID_SIZE, STUD_SIZE, BRICK_HEIGHT, PLATE_HEIGHT } from '../constants'

describe('Constants', () => {
  it('has correct grid dimensions', () => {
    expect(GRID_SIZE).toBe(32)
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
```

**Step 2: Run test to verify it fails**

Run: `npm run test:run`
Expected: FAIL — modules not found.

**Step 3: Create types**

Create `src/types.ts`:
```ts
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
```

**Step 4: Create constants**

Create `src/constants.ts`:
```ts
import type { BrickDefinition, LegoColor } from './types'

export const STUD_SIZE = 1
export const BRICK_HEIGHT = 1.2
export const PLATE_HEIGHT = 0.4
export const GRID_SIZE = 32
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
```

**Step 5: Run tests to verify they pass**

Run: `npm run test:run`
Expected: All tests PASS.

---

### Task 3: Zustand Store — Core State

**Files:**
- Create: `src/store/useStore.ts`
- Test: `src/test/store.test.ts`

**Step 1: Write failing tests for the store**

Create `src/test/store.test.ts`:
```ts
import { describe, it, expect, beforeEach } from 'vitest'
import { useStore } from '../store/useStore'

describe('useStore', () => {
  beforeEach(() => {
    useStore.setState(useStore.getInitialState())
  })

  it('has correct initial state', () => {
    const state = useStore.getState()
    expect(state.bricks).toEqual([])
    expect(state.selectedBrickType).toBe('brick-2x4')
    expect(state.selectedColor).toBe('#B40000')
    expect(state.mode).toBe('build')
    expect(state.rotation).toBe(0)
  })

  describe('addBrick', () => {
    it('adds a brick to the world', () => {
      const { addBrick } = useStore.getState()
      addBrick([0, 0, 0])
      const { bricks } = useStore.getState()
      expect(bricks).toHaveLength(1)
      expect(bricks[0].position).toEqual([0, 0, 0])
      expect(bricks[0].definitionId).toBe('brick-2x4')
      expect(bricks[0].color).toBe('#B40000')
    })

    it('generates unique ids', () => {
      const { addBrick } = useStore.getState()
      addBrick([0, 0, 0])
      addBrick([1, 0, 0])
      const { bricks } = useStore.getState()
      expect(bricks[0].id).not.toBe(bricks[1].id)
    })
  })

  describe('removeBrick', () => {
    it('removes a brick by id', () => {
      const { addBrick } = useStore.getState()
      addBrick([0, 0, 0])
      const { bricks, removeBrick } = useStore.getState()
      removeBrick(bricks[0].id)
      expect(useStore.getState().bricks).toHaveLength(0)
    })
  })

  describe('paintBrick', () => {
    it('changes brick color', () => {
      const { addBrick } = useStore.getState()
      addBrick([0, 0, 0])
      const { bricks, paintBrick } = useStore.getState()
      paintBrick(bricks[0].id, '#0055BF')
      expect(useStore.getState().bricks[0].color).toBe('#0055BF')
    })
  })

  describe('undo/redo', () => {
    it('undoes addBrick', () => {
      const { addBrick } = useStore.getState()
      addBrick([0, 0, 0])
      expect(useStore.getState().bricks).toHaveLength(1)
      useStore.getState().undo()
      expect(useStore.getState().bricks).toHaveLength(0)
    })

    it('redoes after undo', () => {
      const { addBrick } = useStore.getState()
      addBrick([0, 0, 0])
      useStore.getState().undo()
      useStore.getState().redo()
      expect(useStore.getState().bricks).toHaveLength(1)
    })

    it('clears redo stack on new action', () => {
      const { addBrick } = useStore.getState()
      addBrick([0, 0, 0])
      useStore.getState().undo()
      addBrick([5, 0, 5])
      useStore.getState().redo()
      // redo should do nothing — stack was cleared
      expect(useStore.getState().bricks).toHaveLength(1)
      expect(useStore.getState().bricks[0].position).toEqual([5, 0, 5])
    })
  })

  describe('mode switching', () => {
    it('sets interaction mode', () => {
      useStore.getState().setMode('delete')
      expect(useStore.getState().mode).toBe('delete')
    })
  })

  describe('rotation', () => {
    it('cycles rotation', () => {
      useStore.getState().cycleRotation()
      expect(useStore.getState().rotation).toBe(90)
      useStore.getState().cycleRotation()
      expect(useStore.getState().rotation).toBe(180)
      useStore.getState().cycleRotation()
      expect(useStore.getState().rotation).toBe(270)
      useStore.getState().cycleRotation()
      expect(useStore.getState().rotation).toBe(0)
    })
  })
})
```

**Step 2: Run test to verify it fails**

Run: `npm run test:run`
Expected: FAIL — module not found.

**Step 3: Implement the store**

Create `src/store/useStore.ts`:
```ts
import { create } from 'zustand'
import type { PlacedBrick, InteractionMode } from '../types'
import { MAX_UNDO_HISTORY } from '../constants'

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

  // History
  past: HistoryEntry[]
  future: HistoryEntry[]

  // Actions
  addBrick: (position: [number, number, number]) => void
  removeBrick: (id: string) => void
  paintBrick: (id: string, color: string) => void
  setSelectedBrickType: (id: string) => void
  setSelectedColor: (color: string) => void
  setMode: (mode: InteractionMode) => void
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
  mode: 'build',
  rotation: 0,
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
    set({
      bricks: state.bricks.filter((b) => b.id !== id),
      past: [...state.past.slice(-MAX_UNDO_HISTORY + 1), { bricks: state.bricks }],
      future: [],
    })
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
```

**Step 4: Run tests to verify they pass**

Run: `npm run test:run`
Expected: All tests PASS.

---

### Task 4: 3D Scene — Canvas, Grid, Lighting

**Files:**
- Create: `src/components/Scene.tsx`
- Create: `src/components/Grid.tsx`
- Modify: `src/App.tsx`

**Step 1: Create the Grid component**

Create `src/components/Grid.tsx`:
```tsx
import { useMemo } from 'react'
import * as THREE from 'three'
import { GRID_SIZE, STUD_SIZE } from '../constants'

export function Grid() {
  const gridHelper = useMemo(() => {
    const size = GRID_SIZE * STUD_SIZE
    const divisions = GRID_SIZE
    const grid = new THREE.GridHelper(size, divisions, '#888888', '#CCCCCC')
    grid.position.set(size / 2, 0, size / 2)
    return grid
  }, [])

  return (
    <group>
      {/* Clickable ground plane for raycasting */}
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[GRID_SIZE / 2, -0.01, GRID_SIZE / 2]}
        name="ground"
      >
        <planeGeometry args={[GRID_SIZE, GRID_SIZE]} />
        <meshStandardMaterial transparent opacity={0} />
      </mesh>
      <primitive object={gridHelper} />
      {/* Baseplate visual */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[GRID_SIZE / 2, -0.02, GRID_SIZE / 2]}>
        <planeGeometry args={[GRID_SIZE, GRID_SIZE]} />
        <meshStandardMaterial color="#4A6741" roughness={0.8} />
      </mesh>
    </group>
  )
}
```

**Step 2: Create the Scene component**

Create `src/components/Scene.tsx`:
```tsx
import { Canvas } from '@react-three/fiber'
import { OrbitControls, Environment } from '@react-three/drei'
import { Grid } from './Grid'
import { GRID_SIZE } from '../constants'

export function Scene() {
  return (
    <Canvas
      camera={{
        position: [GRID_SIZE * 0.8, GRID_SIZE * 0.6, GRID_SIZE * 0.8],
        fov: 50,
        near: 0.1,
        far: 1000,
      }}
      shadows
    >
      <ambientLight intensity={0.6} />
      <directionalLight
        position={[GRID_SIZE, GRID_SIZE * 1.5, GRID_SIZE]}
        intensity={0.8}
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
      />
      <Grid />
      <OrbitControls
        makeDefault
        mouseButtons={{
          LEFT: undefined,
          MIDDLE: 2, // PAN
          RIGHT: 1,  // ORBIT
        }}
        minDistance={5}
        maxDistance={100}
        target={[GRID_SIZE / 2, 0, GRID_SIZE / 2]}
      />
      <Environment preset="city" environmentIntensity={0.3} />
    </Canvas>
  )
}
```

**Step 3: Wire Scene into App**

Replace `src/App.tsx`:
```tsx
import { Scene } from './components/Scene'
import './App.css'

function App() {
  return (
    <div className="app">
      <Scene />
    </div>
  )
}

export default App
```

Replace `src/App.css`:
```css
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

html, body, #root {
  width: 100%;
  height: 100%;
  overflow: hidden;
}

.app {
  width: 100%;
  height: 100%;
  display: flex;
}
```

**Step 4: Verify visually**

Run: `npm run dev`
Expected: 3D scene with green baseplate, gray grid lines, orbit controls (right-click drag), ambient lighting.

---

### Task 5: Brick Geometry Component

**Files:**
- Create: `src/components/BrickGeometry.tsx`
- Create: `src/components/BrickMesh.tsx`
- Test: `src/test/BrickGeometry.test.ts`

**Step 1: Write test for brick geometry generation**

Create `src/test/BrickGeometry.test.ts`:
```ts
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
```

**Step 2: Run test to verify it fails**

Run: `npm run test:run`
Expected: FAIL — module not found.

**Step 3: Implement brick geometry logic**

Create `src/components/BrickGeometry.tsx`:
```tsx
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
```

**Step 4: Create the BrickMesh visual component**

Create `src/components/BrickMesh.tsx`:
```tsx
import { useMemo } from 'react'
import * as THREE from 'three'
import type { BrickDefinition } from '../types'
import { createBrickGeometry, STUD_RADIUS, STUD_HEIGHT } from './BrickGeometry'

interface BrickMeshProps {
  definition: BrickDefinition
  color: string
  opacity?: number
}

export function BrickMesh({ definition, color, opacity = 1 }: BrickMeshProps) {
  const geo = useMemo(() => createBrickGeometry(definition), [definition])
  const isTransparent = opacity < 1

  const material = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color,
        roughness: 0.3,
        metalness: 0.0,
        transparent: isTransparent,
        opacity,
      }),
    [color, opacity, isTransparent]
  )

  return (
    <group>
      {/* Main body */}
      <mesh material={material} castShadow receiveShadow>
        <boxGeometry args={[geo.bodyWidth, geo.bodyHeight, geo.bodyDepth]} />
      </mesh>

      {/* Studs */}
      {geo.studs.map((stud, i) => (
        <mesh
          key={i}
          position={[stud.x, geo.bodyHeight / 2 + STUD_HEIGHT / 2, stud.z]}
          material={material}
          castShadow
        >
          <cylinderGeometry args={[STUD_RADIUS, STUD_RADIUS, STUD_HEIGHT, 16]} />
        </mesh>
      ))}

      {/* Slope face (if slope) */}
      {definition.category === 'slope' && (
        <mesh
          position={[0, 0, (geo.bodyDepth - 1) / 2 * 0.5]}
          rotation={[Math.atan2(geo.bodyHeight, (geo.bodyDepth - 1)), 0, 0]}
          material={material}
        >
          <planeGeometry args={[geo.bodyWidth, Math.hypot(geo.bodyHeight, geo.bodyDepth - 1)]} />
        </mesh>
      )}
    </group>
  )
}
```

**Step 5: Run tests to verify they pass**

Run: `npm run test:run`
Expected: All tests PASS.

---

### Task 6: Brick Placement — Raycasting & Ghost Preview

**Files:**
- Create: `src/components/BuildingSystem.tsx`
- Create: `src/components/GhostPreview.tsx`
- Create: `src/components/PlacedBricks.tsx`
- Create: `src/utils/gridSnap.ts`
- Test: `src/test/gridSnap.test.ts`

**Step 1: Write test for grid snapping utility**

Create `src/test/gridSnap.test.ts`:
```ts
import { describe, it, expect } from 'vitest'
import { snapToGrid, getStackHeight } from '../utils/gridSnap'
import type { PlacedBrick } from '../types'

describe('snapToGrid', () => {
  it('snaps position to nearest stud', () => {
    expect(snapToGrid(1.3, 2.7)).toEqual([1, 3])
  })

  it('snaps to 0 for negative values close to 0', () => {
    expect(snapToGrid(0.2, 0.4)).toEqual([0, 0])
  })

  it('clamps to grid bounds', () => {
    expect(snapToGrid(-5, 50)).toEqual([0, 31])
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
})
```

**Step 2: Run test to verify it fails**

Run: `npm run test:run`
Expected: FAIL.

**Step 3: Implement grid snapping**

Create `src/utils/gridSnap.ts`:
```ts
import { GRID_SIZE, BRICK_CATALOG } from '../constants'
import type { PlacedBrick } from '../types'

export function snapToGrid(x: number, z: number): [number, number] {
  const snappedX = Math.max(0, Math.min(GRID_SIZE - 1, Math.round(x)))
  const snappedZ = Math.max(0, Math.min(GRID_SIZE - 1, Math.round(z)))
  return [snappedX, snappedZ]
}

export function getStackHeight(
  bricks: PlacedBrick[],
  x: number,
  z: number,
  _definitionId: string
): number {
  let maxHeight = 0

  for (const brick of bricks) {
    const def = BRICK_CATALOG.find((d) => d.id === brick.definitionId)
    if (!def) continue

    const [bx, by, bz] = brick.position
    const halfW = def.width / 2
    const halfD = def.depth / 2

    // Check if the target stud position overlaps this brick's footprint
    if (x >= bx - halfW && x < bx + halfW && z >= bz - halfD && z < bz + halfD) {
      const topOfBrick = by + def.height
      if (topOfBrick > maxHeight) {
        maxHeight = topOfBrick
      }
    }
  }

  return maxHeight
}
```

**Step 4: Run tests to verify they pass**

Run: `npm run test:run`
Expected: All tests PASS.

**Step 5: Create GhostPreview component**

Create `src/components/GhostPreview.tsx`:
```tsx
import { BRICK_CATALOG } from '../constants'
import { BrickMesh } from './BrickMesh'
import { useStore } from '../store/useStore'

interface GhostPreviewProps {
  position: [number, number, number]
}

export function GhostPreview({ position }: GhostPreviewProps) {
  const selectedBrickType = useStore((s) => s.selectedBrickType)
  const selectedColor = useStore((s) => s.selectedColor)
  const rotation = useStore((s) => s.rotation)
  const definition = BRICK_CATALOG.find((b) => b.id === selectedBrickType)

  if (!definition) return null

  return (
    <group
      position={[position[0], position[1] + definition.height / 2, position[2]]}
      rotation={[0, (rotation * Math.PI) / 180, 0]}
    >
      <BrickMesh definition={definition} color={selectedColor} opacity={0.5} />
    </group>
  )
}
```

**Step 6: Create PlacedBricks component**

Create `src/components/PlacedBricks.tsx`:
```tsx
import { BRICK_CATALOG } from '../constants'
import { BrickMesh } from './BrickMesh'
import { useStore } from '../store/useStore'

export function PlacedBricks() {
  const bricks = useStore((s) => s.bricks)
  const mode = useStore((s) => s.mode)
  const removeBrick = useStore((s) => s.removeBrick)
  const paintBrick = useStore((s) => s.paintBrick)
  const selectedColor = useStore((s) => s.selectedColor)

  const handleClick = (id: string, e: React.MouseEvent) => {
    e.stopPropagation()
    if (mode === 'delete') {
      removeBrick(id)
    } else if (mode === 'paint') {
      paintBrick(id, selectedColor)
    }
  }

  return (
    <group>
      {bricks.map((brick) => {
        const def = BRICK_CATALOG.find((d) => d.id === brick.definitionId)
        if (!def) return null
        return (
          <group
            key={brick.id}
            position={[brick.position[0], brick.position[1] + def.height / 2, brick.position[2]]}
            rotation={[0, (brick.rotation * Math.PI) / 180, 0]}
            onClick={(e: any) => handleClick(brick.id, e)}
          >
            <BrickMesh definition={def} color={brick.color} />
          </group>
        )
      })}
    </group>
  )
}
```

**Step 7: Create BuildingSystem (raycasting + placement)**

Create `src/components/BuildingSystem.tsx`:
```tsx
import { useState, useCallback } from 'react'
import { useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { useStore } from '../store/useStore'
import { GhostPreview } from './GhostPreview'
import { PlacedBricks } from './PlacedBricks'
import { snapToGrid, getStackHeight } from '../utils/gridSnap'
import { BRICK_CATALOG } from '../constants'

export function BuildingSystem() {
  const [ghostPos, setGhostPos] = useState<[number, number, number] | null>(null)
  const mode = useStore((s) => s.mode)
  const addBrick = useStore((s) => s.addBrick)
  const bricks = useStore((s) => s.bricks)
  const selectedBrickType = useStore((s) => s.selectedBrickType)

  const handlePointerMove = useCallback(
    (e: any) => {
      if (mode !== 'build') {
        setGhostPos(null)
        return
      }
      e.stopPropagation()
      const point = e.point as THREE.Vector3
      const [sx, sz] = snapToGrid(point.x, point.z)
      const sy = getStackHeight(bricks, sx, sz, selectedBrickType)
      setGhostPos([sx, sy, sz])
    },
    [mode, bricks, selectedBrickType]
  )

  const handleClick = useCallback(
    (e: any) => {
      if (mode !== 'build' || !ghostPos) return
      e.stopPropagation()
      addBrick(ghostPos)
    },
    [mode, ghostPos, addBrick]
  )

  return (
    <group onPointerMove={handlePointerMove} onClick={handleClick}>
      <PlacedBricks />
      {ghostPos && mode === 'build' && <GhostPreview position={ghostPos} />}
    </group>
  )
}
```

**Step 8: Wire BuildingSystem into Scene**

Update `src/components/Scene.tsx` — add `<BuildingSystem />` as child of `<Canvas>`, after `<Grid />`:
```tsx
import { BuildingSystem } from './BuildingSystem'
// ... in the Canvas, after <Grid />:
<BuildingSystem />
```

**Step 9: Verify visually**

Run: `npm run dev`
Expected: Hovering over the grid shows a translucent ghost brick. Clicking places it. Bricks stack on top of each other.

---

### Task 7: Keyboard Shortcuts

**Files:**
- Create: `src/hooks/useKeyboardShortcuts.ts`
- Modify: `src/App.tsx`

**Step 1: Create keyboard shortcuts hook**

Create `src/hooks/useKeyboardShortcuts.ts`:
```ts
import { useEffect } from 'react'
import { useStore } from '../store/useStore'
import { BRICK_CATALOG } from '../constants'

export function useKeyboardShortcuts() {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Brick quick-select: 1-8
      const num = parseInt(e.key)
      if (num >= 1 && num <= BRICK_CATALOG.length) {
        useStore.getState().setSelectedBrickType(BRICK_CATALOG[num - 1].id)
        return
      }

      switch (e.key.toLowerCase()) {
        case 'r':
          useStore.getState().cycleRotation()
          break
        case 'b':
          useStore.getState().setMode('build')
          break
        case 'd':
          useStore.getState().setMode('delete')
          break
        case 'p':
          useStore.getState().setMode('paint')
          break
        case 'c':
          useStore.getState().setMode('camera')
          break
        case 'z':
          if (e.ctrlKey || e.metaKey) {
            e.preventDefault()
            if (e.shiftKey) {
              useStore.getState().redo()
            } else {
              useStore.getState().undo()
            }
          }
          break
        case 'y':
          if (e.ctrlKey || e.metaKey) {
            e.preventDefault()
            useStore.getState().redo()
          }
          break
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])
}
```

**Step 2: Add hook to App**

In `src/App.tsx`, import and call `useKeyboardShortcuts()` inside the `App` component.

**Step 3: Verify**

Run: `npm run dev`
Expected: Press `R` to rotate ghost, `1-8` to switch bricks, `Ctrl+Z` to undo.

---

### Task 8: UI — Toolbar

**Files:**
- Create: `src/components/ui/Toolbar.tsx`
- Create: `src/components/ui/Toolbar.css`
- Modify: `src/App.tsx`

**Step 1: Create Toolbar component**

Create `src/components/ui/Toolbar.tsx`:
```tsx
import { useStore } from '../../store/useStore'
import type { InteractionMode } from '../../types'
import './Toolbar.css'

const modes: { mode: InteractionMode; label: string; shortcut: string }[] = [
  { mode: 'build', label: 'Build', shortcut: 'B' },
  { mode: 'delete', label: 'Delete', shortcut: 'D' },
  { mode: 'paint', label: 'Paint', shortcut: 'P' },
  { mode: 'camera', label: 'Camera', shortcut: 'C' },
]

export function Toolbar() {
  const mode = useStore((s) => s.mode)
  const setMode = useStore((s) => s.setMode)
  const undo = useStore((s) => s.undo)
  const redo = useStore((s) => s.redo)
  const rotation = useStore((s) => s.rotation)
  const cycleRotation = useStore((s) => s.cycleRotation)
  const past = useStore((s) => s.past)
  const future = useStore((s) => s.future)

  return (
    <div className="toolbar">
      <div className="toolbar-group">
        <span className="toolbar-title">Lego Builder</span>
      </div>

      <div className="toolbar-group">
        {modes.map(({ mode: m, label, shortcut }) => (
          <button
            key={m}
            className={`toolbar-btn ${mode === m ? 'active' : ''}`}
            onClick={() => setMode(m)}
            title={`${label} (${shortcut})`}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="toolbar-group">
        <button className="toolbar-btn" onClick={cycleRotation} title="Rotate (R)">
          Rotate {rotation}°
        </button>
      </div>

      <div className="toolbar-group">
        <button
          className="toolbar-btn"
          onClick={undo}
          disabled={past.length === 0}
          title="Undo (Ctrl+Z)"
        >
          Undo
        </button>
        <button
          className="toolbar-btn"
          onClick={redo}
          disabled={future.length === 0}
          title="Redo (Ctrl+Shift+Z)"
        >
          Redo
        </button>
      </div>
    </div>
  )
}
```

**Step 2: Create Toolbar styles**

Create `src/components/ui/Toolbar.css`:
```css
.toolbar {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  height: 48px;
  background: #2D2D2D;
  display: flex;
  align-items: center;
  padding: 0 12px;
  gap: 16px;
  z-index: 100;
  box-shadow: 0 2px 8px rgba(0,0,0,0.3);
}

.toolbar-title {
  color: #F2CD37;
  font-weight: 700;
  font-size: 16px;
  letter-spacing: 0.5px;
}

.toolbar-group {
  display: flex;
  gap: 4px;
  align-items: center;
}

.toolbar-btn {
  background: #444;
  color: #EEE;
  border: 1px solid #555;
  border-radius: 6px;
  padding: 6px 12px;
  font-size: 13px;
  cursor: pointer;
  transition: background 0.15s;
}

.toolbar-btn:hover {
  background: #555;
}

.toolbar-btn.active {
  background: #F2CD37;
  color: #1B2A34;
  border-color: #F2CD37;
  font-weight: 600;
}

.toolbar-btn:disabled {
  opacity: 0.4;
  cursor: default;
}
```

**Step 3: Add Toolbar to App**

In `src/App.tsx`, import and render `<Toolbar />` above `<Scene />`. Adjust `.app` CSS to account for toolbar height (add `padding-top: 48px` or use flex layout).

**Step 4: Verify visually**

Run: `npm run dev`
Expected: Dark toolbar across top with mode buttons, rotation, undo/redo.

---

### Task 9: UI — Brick Palette Sidebar

**Files:**
- Create: `src/components/ui/BrickPalette.tsx`
- Create: `src/components/ui/BrickPalette.css`
- Modify: `src/App.tsx`

**Step 1: Create BrickPalette component**

Create `src/components/ui/BrickPalette.tsx`:
```tsx
import { useStore } from '../../store/useStore'
import { BRICK_CATALOG } from '../../constants'
import './BrickPalette.css'

export function BrickPalette() {
  const selectedBrickType = useStore((s) => s.selectedBrickType)
  const setSelectedBrickType = useStore((s) => s.setSelectedBrickType)

  return (
    <div className="brick-palette">
      <h3 className="palette-title">Bricks</h3>
      <div className="palette-grid">
        {BRICK_CATALOG.map((def, index) => (
          <button
            key={def.id}
            className={`palette-item ${selectedBrickType === def.id ? 'selected' : ''}`}
            onClick={() => setSelectedBrickType(def.id)}
            title={`${def.name} (${index + 1})`}
          >
            <div
              className="palette-preview"
              style={{
                width: `${Math.max(def.width, 1) * 20}px`,
                height: `${Math.max(def.depth, 1) * 12}px`,
              }}
            />
            <span className="palette-label">{def.name}</span>
            <span className="palette-shortcut">{index + 1}</span>
          </button>
        ))}
      </div>
    </div>
  )
}
```

**Step 2: Create BrickPalette styles**

Create `src/components/ui/BrickPalette.css`:
```css
.brick-palette {
  position: fixed;
  top: 48px;
  left: 0;
  bottom: 48px;
  width: 160px;
  background: #2D2D2D;
  overflow-y: auto;
  padding: 12px 8px;
  z-index: 90;
  box-shadow: 2px 0 8px rgba(0,0,0,0.2);
}

.palette-title {
  color: #CCC;
  font-size: 12px;
  text-transform: uppercase;
  letter-spacing: 1px;
  margin-bottom: 8px;
}

.palette-grid {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.palette-item {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px;
  background: #383838;
  border: 2px solid transparent;
  border-radius: 6px;
  cursor: pointer;
  color: #CCC;
  font-size: 12px;
  text-align: left;
  transition: border-color 0.15s;
}

.palette-item:hover {
  border-color: #666;
}

.palette-item.selected {
  border-color: #F2CD37;
  background: #444;
}

.palette-preview {
  background: #B40000;
  border-radius: 3px;
  min-width: 20px;
  min-height: 12px;
  flex-shrink: 0;
}

.palette-label {
  flex: 1;
}

.palette-shortcut {
  color: #888;
  font-size: 10px;
  background: #2D2D2D;
  padding: 2px 5px;
  border-radius: 3px;
}

@media (max-width: 768px) {
  .brick-palette {
    position: fixed;
    top: auto;
    left: 0;
    right: 0;
    bottom: 0;
    width: 100%;
    height: auto;
    max-height: 50vh;
    padding: 8px;
  }

  .palette-grid {
    flex-direction: row;
    flex-wrap: wrap;
  }

  .palette-item {
    flex: 0 0 auto;
  }
}
```

**Step 3: Add BrickPalette to App layout**

In `src/App.tsx`, render `<BrickPalette />` alongside the scene. Adjust CSS so the canvas takes remaining space (left margin 160px on desktop).

**Step 4: Verify visually**

Run: `npm run dev`
Expected: Left sidebar showing 8 brick types. Clicking selects, number shows in ghost preview.

---

### Task 10: UI — Color Picker Bottom Bar

**Files:**
- Create: `src/components/ui/ColorPicker.tsx`
- Create: `src/components/ui/ColorPicker.css`
- Modify: `src/App.tsx`

**Step 1: Create ColorPicker**

Create `src/components/ui/ColorPicker.tsx`:
```tsx
import { useStore } from '../../store/useStore'
import { LEGO_COLORS } from '../../constants'
import './ColorPicker.css'

export function ColorPicker() {
  const selectedColor = useStore((s) => s.selectedColor)
  const setSelectedColor = useStore((s) => s.setSelectedColor)
  const bricks = useStore((s) => s.bricks)

  return (
    <div className="color-picker">
      <div className="color-swatches">
        {LEGO_COLORS.map((c) => (
          <button
            key={c.hex}
            className={`color-swatch ${selectedColor === c.hex ? 'selected' : ''}`}
            style={{ backgroundColor: c.hex }}
            onClick={() => setSelectedColor(c.hex)}
            title={c.name}
          />
        ))}
      </div>
      <div className="brick-count">
        Bricks: {bricks.length}
      </div>
    </div>
  )
}
```

**Step 2: Create ColorPicker styles**

Create `src/components/ui/ColorPicker.css`:
```css
.color-picker {
  position: fixed;
  bottom: 0;
  left: 160px;
  right: 0;
  height: 48px;
  background: #2D2D2D;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 16px;
  z-index: 100;
  box-shadow: 0 -2px 8px rgba(0,0,0,0.3);
}

.color-swatches {
  display: flex;
  gap: 4px;
}

.color-swatch {
  width: 28px;
  height: 28px;
  border-radius: 4px;
  border: 2px solid #555;
  cursor: pointer;
  transition: transform 0.1s, border-color 0.15s;
}

.color-swatch:hover {
  transform: scale(1.15);
}

.color-swatch.selected {
  border-color: #FFF;
  transform: scale(1.2);
  box-shadow: 0 0 6px rgba(255,255,255,0.4);
}

.brick-count {
  color: #AAA;
  font-size: 13px;
}

@media (max-width: 768px) {
  .color-picker {
    left: 0;
    bottom: auto;
    top: 48px;
    height: 40px;
    padding: 0 8px;
  }

  .color-swatch {
    width: 22px;
    height: 22px;
  }
}
```

**Step 3: Add to App and verify**

Run: `npm run dev`
Expected: Bottom bar with 16 color swatches and brick count.

---

### Task 11: Save/Load System

**Files:**
- Create: `src/utils/storage.ts`
- Create: `src/components/ui/SaveLoadDialog.tsx`
- Create: `src/components/ui/SaveLoadDialog.css`
- Test: `src/test/storage.test.ts`
- Modify: `src/components/ui/Toolbar.tsx`

**Step 1: Write test for storage utilities**

Create `src/test/storage.test.ts`:
```ts
import { describe, it, expect, beforeEach } from 'vitest'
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
})
```

**Step 2: Run test to verify it fails**

Run: `npm run test:run`
Expected: FAIL.

**Step 3: Implement storage utilities**

Create `src/utils/storage.ts`:
```ts
import type { PlacedBrick, SavedProject } from '../types'

const DB_NAME = 'lego-builder'
const STORE_NAME = 'projects'
const DB_VERSION = 1

function openDB(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION)
    request.onupgradeneeded = () => {
      const db = request.result
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME, { keyPath: 'name' })
      }
    }
    request.onsuccess = () => resolve(request.result)
    request.onerror = () => reject(request.error)
  })
}

export async function saveProject(project: SavedProject): Promise<void> {
  const db = await openDB()
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readwrite')
    tx.objectStore(STORE_NAME).put(project)
    tx.oncomplete = () => resolve()
    tx.onerror = () => reject(tx.error)
  })
}

export async function loadProject(name: string): Promise<SavedProject | undefined> {
  const db = await openDB()
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readonly')
    const request = tx.objectStore(STORE_NAME).get(name)
    request.onsuccess = () => resolve(request.result)
    request.onerror = () => reject(request.error)
  })
}

export async function listProjects(): Promise<SavedProject[]> {
  const db = await openDB()
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readonly')
    const request = tx.objectStore(STORE_NAME).getAll()
    request.onsuccess = () => resolve(request.result)
    request.onerror = () => reject(request.error)
  })
}

export async function deleteProject(name: string): Promise<void> {
  const db = await openDB()
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readwrite')
    tx.objectStore(STORE_NAME).delete(name)
    tx.oncomplete = () => resolve()
    tx.onerror = () => reject(tx.error)
  })
}

export function serializeProject(
  name: string,
  bricks: PlacedBrick[],
  cameraPosition: [number, number, number],
  cameraTarget: [number, number, number]
): string {
  const project: SavedProject = {
    name,
    thumbnail: '',
    timestamp: Date.now(),
    bricks,
    cameraPosition,
    cameraTarget,
  }
  return JSON.stringify(project, null, 2)
}

export function deserializeProject(json: string): SavedProject {
  return JSON.parse(json) as SavedProject
}

export function exportProject(json: string, filename: string) {
  const blob = new Blob([json], { type: 'application/json' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  a.click()
  URL.revokeObjectURL(url)
}
```

**Step 4: Run tests to verify they pass**

Run: `npm run test:run`
Expected: All tests PASS.

**Step 5: Create SaveLoadDialog component**

Create `src/components/ui/SaveLoadDialog.tsx` — A modal dialog with:
- Text input for project name + "Save" button
- List of saved projects with "Load" and "Delete" buttons
- "Export" and "Import" buttons for `.lego.json` files
- Close button

Create `src/components/ui/SaveLoadDialog.css` — Modal overlay styling (centered, dark overlay, rounded card).

**Step 6: Add Save/Load button to Toolbar**

Add a "Save/Load" button to `src/components/ui/Toolbar.tsx` that toggles the dialog. Also add `Ctrl+S` handling to the keyboard shortcuts hook.

**Step 7: Verify**

Run: `npm run dev`
Expected: Save/Load dialog opens, can save and reload projects.

---

### Task 12: Guided Challenges — Data & Engine

**Files:**
- Create: `src/data/challenges.ts`
- Create: `src/store/useChallengeStore.ts`
- Test: `src/test/challenges.test.ts`

**Step 1: Write test for challenge validation**

Create `src/test/challenges.test.ts`:
```ts
import { describe, it, expect, beforeEach } from 'vitest'
import { CHALLENGES } from '../data/challenges'
import { useChallengeStore } from '../store/useChallengeStore'

describe('Challenges data', () => {
  it('has 5 MVP challenges', () => {
    expect(CHALLENGES).toHaveLength(5)
  })

  it('each challenge has required fields', () => {
    for (const c of CHALLENGES) {
      expect(c).toHaveProperty('id')
      expect(c).toHaveProperty('name')
      expect(c).toHaveProperty('difficulty')
      expect(c.steps.length).toBeGreaterThan(0)
    }
  })
})

describe('useChallengeStore', () => {
  beforeEach(() => {
    useChallengeStore.setState(useChallengeStore.getInitialState())
  })

  it('starts with no active challenge', () => {
    expect(useChallengeStore.getState().activeChallenge).toBeNull()
    expect(useChallengeStore.getState().currentStep).toBe(0)
  })

  it('can start a challenge', () => {
    useChallengeStore.getState().startChallenge(CHALLENGES[0])
    const state = useChallengeStore.getState()
    expect(state.activeChallenge).toBe(CHALLENGES[0])
    expect(state.currentStep).toBe(0)
  })

  it('can advance to next step', () => {
    useChallengeStore.getState().startChallenge(CHALLENGES[0])
    useChallengeStore.getState().nextStep()
    expect(useChallengeStore.getState().currentStep).toBe(1)
  })
})
```

**Step 2: Run test to verify it fails**

Run: `npm run test:run`
Expected: FAIL.

**Step 3: Create challenge data**

Create `src/data/challenges.ts` with 5 challenges, each with 3-8 steps. Each step specifies the brick definitions, positions, colors matching the design doc descriptions (Your First Wall, Simple Tower, Park Bench, Small House, Bridge).

**Step 4: Create challenge store**

Create `src/store/useChallengeStore.ts`:
```ts
import { create } from 'zustand'
import type { Challenge } from '../types'

interface ChallengeStore {
  activeChallenge: Challenge | null
  currentStep: number
  completed: boolean
  startChallenge: (challenge: Challenge) => void
  nextStep: () => void
  exitChallenge: () => void
}

export const useChallengeStore = create<ChallengeStore>()((set, get) => ({
  activeChallenge: null,
  currentStep: 0,
  completed: false,

  startChallenge: (challenge) => set({ activeChallenge: challenge, currentStep: 0, completed: false }),

  nextStep: () => {
    const { activeChallenge, currentStep } = get()
    if (!activeChallenge) return
    if (currentStep + 1 >= activeChallenge.steps.length) {
      set({ completed: true })
    } else {
      set({ currentStep: currentStep + 1 })
    }
  },

  exitChallenge: () => set({ activeChallenge: null, currentStep: 0, completed: false }),
}))
```

**Step 5: Run tests to verify they pass**

Run: `npm run test:run`
Expected: All tests PASS.

---

### Task 13: Guided Challenges — UI Components

**Files:**
- Create: `src/components/ui/ChallengeGallery.tsx`
- Create: `src/components/ui/ChallengePanel.tsx`
- Create: `src/components/ui/ChallengeGallery.css`
- Create: `src/components/ui/ChallengePanel.css`
- Create: `src/components/ChallengeGhosts.tsx`
- Modify: `src/components/Scene.tsx`
- Modify: `src/App.tsx`

**Step 1: Create ChallengeGallery**

A grid of challenge cards (name, difficulty badge, step count). Clicking a card calls `startChallenge()` and clears the brick world.

**Step 2: Create ChallengePanel**

Side panel shown during active challenge:
- Current step instruction text
- Progress bar (step N of M)
- Ghost bricks rendered in the 3D scene at target positions (translucent green)
- "Skip Step" button
- "Exit Challenge" button

**Step 3: Create ChallengeGhosts**

R3F component that renders translucent green ghost bricks at the target positions for the current step. Placed inside `<Canvas>`.

**Step 4: Wire challenge validation into BuildingSystem**

After placing a brick in build mode, check if it matches a challenge target. If all target bricks for the current step are placed, auto-advance.

**Step 5: Add challenge button to Toolbar and route**

Toolbar gets a "Challenges" button. ChallengeGallery renders as a modal overlay or full-screen view.

**Step 6: Verify**

Run: `npm run dev`
Expected: Can open challenge gallery, start a challenge, see ghost guides, complete steps, see completion screen.

---

### Task 14: Onboarding & Landing Screen

**Files:**
- Create: `src/components/ui/LandingScreen.tsx`
- Create: `src/components/ui/LandingScreen.css`
- Create: `src/components/ui/Tooltip.tsx`
- Create: `src/components/ui/Tooltip.css`
- Create: `src/hooks/useOnboarding.ts`
- Modify: `src/App.tsx`

**Step 1: Create onboarding hook**

Create `src/hooks/useOnboarding.ts` — reads `localStorage` for `onboarding-complete` flag. Exposes `showOnboarding`, `currentTip`, `nextTip`, `dismissOnboarding`.

**Step 2: Create Tooltip component**

Positioned tooltip with arrow, text, and "Next"/"Got it" button. Anchored to specific UI elements via CSS positioning.

**Step 3: Create LandingScreen**

Full-screen landing shown on first visit or when no project is loaded:
- App title "Lego Builder" with Lego-style typography
- Two big buttons: "Start Building" (sandbox) and "Try a Challenge"
- Simple mode / Advanced mode toggle
- Animate in on load

**Step 4: Wire into App**

Show LandingScreen on startup. After choosing, show the builder with onboarding tooltips (3 steps). Store completion in localStorage.

**Step 5: Verify**

Run: `npm run dev`
Expected: Landing screen on first visit, onboarding tooltips, then full builder.

---

### Task 15: Responsive Layout & Mobile Support

**Files:**
- Modify: `src/App.css`
- Modify: `src/components/ui/Toolbar.css`
- Modify: `src/components/ui/BrickPalette.css`
- Modify: `src/components/ui/ColorPicker.css`
- Create: `src/components/ui/MobileFAB.tsx`
- Create: `src/components/ui/MobileFAB.css`

**Step 1: Create MobileFAB (floating action button)**

Shown only on mobile (<768px). Circular button in bottom-right that expands to show mode buttons and a toggle to open the brick drawer.

**Step 2: Update all CSS with responsive breakpoints**

- Toolbar: collapse labels to icons at tablet, hide non-essential buttons on mobile
- BrickPalette: horizontal bottom drawer on mobile with swipe-up gesture
- ColorPicker: move to top bar area on mobile
- Canvas: full screen on mobile, reduced margins on tablet

**Step 3: Touch handling**

Ensure BuildingSystem works with touch events:
- Single tap = place brick
- R3F pointer events already handle touch
- Add a "Rotate" FAB button for mobile (no keyboard)

**Step 4: Verify on multiple viewports**

Run: `npm run dev`
Use browser DevTools responsive mode to test at 1440px, 768px, and 375px widths.

---

### Task 16: Performance — Instanced Meshes

**Files:**
- Create: `src/components/InstancedBricks.tsx`
- Modify: `src/components/PlacedBricks.tsx`

**Step 1: Create InstancedBricks component**

Group all placed bricks by `definitionId + color`. For each group, render a single `<instancedMesh>` with the brick geometry and a shared material. Set instance matrices from each brick's position and rotation.

```tsx
// Key pattern:
const groups = useMemo(() => {
  const map = new Map<string, PlacedBrick[]>()
  for (const brick of bricks) {
    const key = `${brick.definitionId}-${brick.color}`
    if (!map.has(key)) map.set(key, [])
    map.get(key)!.push(brick)
  }
  return map
}, [bricks])
```

**Step 2: Replace individual meshes with instanced rendering**

Update PlacedBricks to use InstancedBricks when brick count > 50, fallback to individual meshes for small counts (individual meshes support click events more easily).

**Step 3: Verify performance**

Run: `npm run dev`
Place 200+ bricks, verify smooth 60fps in browser performance tab.

---

### Task 17: Docker Setup & Production Build

**Files:**
- Modify: `Dockerfile`
- Create: `nginx.conf`
- Create: `docker-compose.yml`

**Step 1: Create nginx config**

Create `nginx.conf`:
```nginx
server {
    listen 80;
    root /usr/share/nginx/html;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }

    gzip on;
    gzip_types text/plain text/css application/json application/javascript text/xml;
}
```

**Step 2: Create docker-compose.yml**

```yaml
version: '3.8'
services:
  lego-builder:
    build: .
    ports:
      - "3000:80"
    restart: unless-stopped
```

**Step 3: Update Dockerfile to use nginx config**

Add `COPY nginx.conf /etc/nginx/conf.d/default.conf` to the Dockerfile.

**Step 4: Build and test**

Run: `docker compose build && docker compose up -d`
Expected: App accessible at `http://localhost:3000`.

**Step 5: Verify production build**

Run: `npm run build`
Expected: Clean build in `dist/`, no TypeScript errors.

---

### Task 18: Final Polish & Visual Refinement

**Files:**
- Modify: `src/components/Scene.tsx` (environment, shadows)
- Modify: `src/components/BrickMesh.tsx` (material polish)
- Create: `src/styles/global.css` (fonts, reset)
- Modify: `index.html` (favicon, title, font import)

**Step 1: Polish brick materials**

Update BrickMesh to use environment map reflections and slightly glossy finish for authentic Lego plastic look. Tweak roughness/metalness values.

**Step 2: Add subtle shadows**

Ensure directional light shadow map covers the entire grid. Add contact shadows via `<ContactShadows>` from drei.

**Step 3: Global styles**

Set up font (Inter or system font stack), base reset, scrollbar styling, selection color matching Lego yellow.

**Step 4: Meta tags and favicon**

Update `index.html` with proper title "Lego Builder", meta description, and a simple Lego-brick favicon.

**Step 5: Final verification**

Run: `npm run dev`
Full walkthrough: landing → sandbox build → save → load → challenge → complete → export. Verify all features work.

---

## Summary

| Task | Description | Test Coverage |
|------|------------|--------------|
| 1 | Project scaffolding | Build verification |
| 2 | Types & constants | Unit tests |
| 3 | Zustand store | Unit tests (add, remove, paint, undo/redo) |
| 4 | 3D scene, grid, lighting | Visual verification |
| 5 | Brick geometry | Unit tests |
| 6 | Raycasting & placement | Unit tests (grid snap) + visual |
| 7 | Keyboard shortcuts | Visual verification |
| 8 | Toolbar UI | Visual verification |
| 9 | Brick palette sidebar | Visual verification |
| 10 | Color picker bar | Visual verification |
| 11 | Save/load system | Unit tests (serialization) |
| 12 | Challenge data & engine | Unit tests |
| 13 | Challenge UI | Visual verification |
| 14 | Onboarding & landing | Visual verification |
| 15 | Responsive layout | Multi-viewport verification |
| 16 | Performance (instancing) | Performance profiling |
| 17 | Docker deployment | Build & run verification |
| 18 | Visual polish | Full walkthrough |
