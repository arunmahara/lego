# Lego Builder — Design Document

**Date:** 2026-02-17
**Status:** Approved

## Overview

A web-based 3D Lego building game for all ages. Users build structures in a sandbox mode or follow guided step-by-step challenges. Local-only persistence, self-hosted via Docker.

## Tech Stack

- **React 18** — UI framework
- **React Three Fiber (R3F)** — React renderer for Three.js
- **@react-three/drei** — Helpers (OrbitControls, shadows, environment)
- **Zustand** — State management (world state, UI state, undo/redo)
- **Vite** — Build tool
- **TypeScript** — Type safety
- **Docker** — Self-hosted deployment

## Architecture

Single-page app with two zones:

```
┌─────────────────────────────────────────────┐
│  Top Toolbar (undo/redo, save/load, mode)   │
├──────────┬──────────────────────────────────┤
│          │                                  │
│  Brick   │       3D Canvas (R3F)            │
│  Palette │   - Grid plane                   │
│  Sidebar │   - Placed bricks                │
│          │   - Ghost preview                │
│          │   - OrbitControls                │
│          │                                  │
├──────────┴──────────────────────────────────┤
│  Bottom Bar (brick info, color picker)      │
└─────────────────────────────────────────────┘
```

On mobile, the sidebar collapses to a bottom drawer and the toolbar becomes a floating action menu.

### State Shape (Zustand)

- `bricks[]` — placed bricks (type, position, rotation, color)
- `selectedBrickType` — current brick from palette
- `selectedColor` — current color
- `mode` — `"build" | "delete" | "paint" | "camera"`
- `history[]` — undo/redo stack
- `challenges[]` — available guided challenges

## 3D Brick System

### Grid System

- Base unit = 1 Lego stud (8mm real-world, 1 unit in 3D space)
- Brick height = 1.2 units (real Lego proportions)
- Plates = 0.4 units tall (1/3 of a brick)
- Baseplate = 32x32 stud grid (expandable)

### Brick Geometry

Each brick is a reusable R3F component with:
- Box geometry for the body
- Cylinder geometries for studs on top
- Hollow underside tubes (visual only)
- All generated procedurally from a definition (width, depth, height, stud pattern)

### Brick Catalog

**Phase 1 (MVP):**

| Brick | Dimensions | Notes |
|-------|-----------|-------|
| Brick 1x1 | 1x1x1.2 | Basic unit |
| Brick 1x2 | 1x2x1.2 | |
| Brick 2x2 | 2x2x1.2 | |
| Brick 2x4 | 2x4x1.2 | Classic brick |
| Plate 1x1 | 1x1x0.4 | Thin brick |
| Plate 2x4 | 2x4x0.4 | |
| Slope 1x2 | 1x2x1.2 | 45-degree top |
| Slope 2x2 | 2x2x1.2 | Corner slope |

**Phase 2:** Windows, doors, wheels, arches, round bricks, Technic beams
**Phase 3:** Minifig parts, custom decals, flexible tubes

### Color Palette

16 classic Lego colors: red, blue, yellow, green, white, black, orange, lime, dark blue, dark green, brown, tan, light gray, dark gray, pink, purple.

## Building Mechanics

### Placement Flow

1. User selects brick type + color from palette
2. Mouse raycast hits grid plane or top face of existing brick
3. Ghost preview (translucent) snaps to nearest valid stud position
4. Click to place — brick added to state, undo history pushed
5. Bricks attach to grid or on top of other bricks (stud-to-stud)

### Rotation

`R` key (or button) cycles 0/90/180/270 degrees on Y-axis.

### Interaction Modes

- **Build** (default) — place bricks
- **Delete** — click to remove
- **Paint** — click to recolor
- **Camera** — free orbit/pan/zoom (build raycasts disabled)

## Guided Challenges

### Challenge Format

```json
{
  "name": "Red House",
  "difficulty": "beginner",
  "steps": [
    {
      "instruction": "Place a 2x4 red brick at the center",
      "bricks": [{ "type": "2x4", "color": "red", "position": [0,0,0], "rotation": 0 }]
    }
  ]
}
```

### Challenge Flow

1. User picks challenge from gallery
2. Step-by-step instructions in a side panel
3. Target bricks shown as translucent green ghosts
4. Correct placement completes the step with animation
5. Wrong placement gives a gentle nudge
6. Completion screen with confetti, option to free-edit or start new

### MVP Challenges (5)

1. **Your First Wall** (beginner) — basic placement
2. **Simple Tower** (beginner) — vertical stacking
3. **Park Bench** (beginner) — plates and color
4. **Small House** (intermediate) — walls + slope roof
5. **Bridge** (intermediate) — gaps and spans

## Onboarding

- 3-step interactive tooltip tour on first visit:
  1. "Pick a brick from the sidebar"
  2. "Hover to preview, click to place"
  3. "Right-click to orbit, scroll to zoom"
- Stored in localStorage, shown once
- Landing prompt: "Start with a challenge?" vs "Jump into sandbox"

### Age-Layered UI

- **Simple mode** (default): fewer bricks visible, larger buttons, challenge-first landing
- **Advanced mode** (toggle): full catalog, keyboard shortcuts, grid size controls
- Preference saved to localStorage

## Save/Load

- **Auto-save** every 30 seconds to IndexedDB
- **Manual save slots** — up to 10 named projects storing:
  - Name, thumbnail (canvas screenshot), timestamp
  - Full brick array, camera position
- **Export/Import** — `.lego.json` files

## Camera Controls

- **Orbit** — right-click drag / two-finger rotate
- **Pan** — middle-click drag / two-finger drag
- **Zoom** — scroll wheel / pinch
- **Snap views** — front/back/left/right/top/iso buttons
- **Auto-frame** — double-click empty space centers on all bricks

## Undo/Redo

- Zustand middleware tracking every brick add/remove/recolor
- Stack-based, up to 100 actions
- `Ctrl+Z` / `Ctrl+Shift+Z`, buttons always visible

## Responsive Breakpoints

| Breakpoint | Layout |
|-----------|--------|
| Desktop (>1024px) | Sidebar left, toolbar top, info bar bottom |
| Tablet (768-1024px) | Sidebar collapses to icons, bottom drawer for palette |
| Mobile (<768px) | Full-screen canvas, FAB for palette drawer, minimal toolbar |

## Performance

- **Instanced meshes** — same type+color bricks as single `InstancedMesh`
- **Frustum culling** — R3F default
- **Level of detail** — studs simplified when zoomed out
- **Target:** 60fps with 500+ bricks on mid-range hardware

## Visual Polish

- Soft ambient occlusion on brick material
- Subtle environment map for plastic reflections
- Optional click/place sound effects
- Single directional light shadow
- Clean minimal UI with Lego-inspired color accents

## Keyboard Shortcuts (Advanced Mode)

| Key | Action |
|-----|--------|
| `1-8` | Quick-select brick type |
| `R` | Rotate brick |
| `B/D/P/C` | Switch mode |
| `Ctrl+Z/Y` | Undo/Redo |
| `Ctrl+S` | Save |
| `Delete` | Delete hovered brick |
