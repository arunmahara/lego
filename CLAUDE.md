# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev          # Vite dev server (port 5173)
npm run build        # TypeScript check + production build
npm run lint         # ESLint
npm run test         # Vitest in watch mode
npm run test:run     # Vitest single run (CI)
npx vitest run src/test/store.test.ts  # Run a single test file
```

Docker: `docker compose up --build` serves on port 3000.

## Architecture

Web-based 3D Lego builder using **React 19 + React Three Fiber + Three.js + Zustand + TypeScript**, built with Vite.

### State Management (Zustand)

- `src/store/useStore.ts` — Main store: placed bricks array, selected brick type/color, interaction mode (`build`/`delete`/`paint`/`camera`), undo/redo history (max 100 entries via past/future stacks)
- `src/store/useChallengeStore.ts` — Challenge state: active challenge, current step, completion tracking

### 3D System (`src/components/`)

- `Scene.tsx` — R3F Canvas wrapper with lighting, OrbitControls, environment
- `BuildingSystem.tsx` — Raycasting for brick placement, handles pointer events and ghost preview
- `BrickGeometry.ts` — Procedural geometry: box body + cylinder studs
- `InstancedBricks.tsx` — Performance: groups bricks by definition+color into instanced meshes
- `PlacedBricks.tsx` / `GhostPreview.tsx` / `ChallengeGhosts.tsx` — Brick rendering variants

### Grid & Coordinates

Defined in `src/constants.ts`. STUD_SIZE=1, BRICK_HEIGHT=1.2, PLATE_HEIGHT=0.4, GRID_SIZE=32. Grid snapping logic lives in `src/utils/gridSnap.ts` — handles position quantization and stack height calculation.

### UI Components (`src/components/ui/`)

Toolbar, BrickPalette (8 brick types), ColorPicker (16 colors), ChallengePanel, SaveLoadDialog, LandingScreen, MobileFAB, Tooltip. Each component has a co-located CSS file.

### Types

All core types in `src/types.ts`: `BrickDefinition`, `PlacedBrick`, `LegoColor`, `InteractionMode`, `SavedProject`, `Challenge`, `ChallengeStep`.

### Persistence

`src/utils/storage.ts` — IndexedDB for save/load with JSON serialization and export support.

### Styling

Co-located CSS per component. Dark theme (#2D2D2D background, #F2CD37 Lego yellow accent). Responsive at 768px breakpoint — mobile uses FAB controls and full-screen canvas.

### Testing

Vitest with jsdom environment and React Testing Library. Setup in `src/test/setup.ts`. Tests in `src/test/` cover store logic, constants, brick geometry, grid snapping, storage, and challenges.

## Workflow

### Planning & Execution

Use `/superpowers` skills for all feature development and bug fixes:

- **Brainstorming** (`/superpowers brainstorming`) — Before any creative work: creating features, building components, adding functionality, or modifying behavior.
- **Writing Plans** (`/superpowers writing-plans`) — When you have a spec or requirements for a multi-step task, before touching code.
- **Test-Driven Development** (`/superpowers test-driven-development`) — When implementing any feature or bugfix, before writing implementation code.
- **Systematic Debugging** (`/superpowers systematic-debugging`) — When encountering any bug, test failure, or unexpected behavior, before proposing fixes.
- **Verification Before Completion** (`/superpowers verification-before-completion`) — Before claiming work is complete, fixed, or passing.

### UI/UX & Frontend

Use `/frontend-design` for any UI component creation, styling, or frontend design work. This ensures distinctive, production-grade interfaces with high design quality rather than generic output.
