# Lego Builder

A web-based 3D Lego builder where you can place, paint, and delete bricks on an interactive grid.

Built with React, Three.js (via React Three Fiber), Zustand, and TypeScript.

## Features

- **Build mode** — Place bricks on a 32x32 grid with snap-to-grid alignment
- **Delete mode** — Remove placed bricks
- **Paint mode** — Recolor existing bricks
- **Camera mode** — Orbit, zoom, and pan the 3D scene
- **8 brick types** with 16 colors
- **Undo/Redo** support (up to 100 steps)
- **Save/Load** projects via IndexedDB with JSON export
- **Guided challenges** with step-by-step ghost previews
- **Responsive** — mobile layout with FAB controls

## Getting Started

### Prerequisites

- Node.js 18+
- npm

### Install & Run

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Docker

```bash
docker compose up --build
```

Serves on [http://localhost:3000](http://localhost:3000).

## Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start Vite dev server |
| `npm run build` | TypeScript check + production build |
| `npm run lint` | Run ESLint |
| `npm run test` | Run Vitest in watch mode |
| `npm run test:run` | Run Vitest once (CI) |

## Tech Stack

- **React 19** + **TypeScript**
- **Three.js** / **React Three Fiber** / **Drei** — 3D rendering
- **Zustand** — State management
- **Vite** — Build tool
- **Vitest** + **React Testing Library** — Testing

## Project Structure

```
src/
  components/       # 3D scene and UI components
    ui/             # Toolbar, palette, dialogs
  store/            # Zustand stores (bricks, challenges)
  utils/            # Grid snapping, storage helpers
  constants.ts      # Grid dimensions, brick sizes
  types.ts          # Core TypeScript types
  test/             # Unit tests
```
