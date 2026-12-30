# SAND REMOVE

A first-person 3D beach sand-removal incremental browser game. Android touch is the primary target, with desktop keyboard and mouse supported.

## Play

https://goodselldartangan-star.github.io/Sand_game.github.io/

The main branch is deployed by GitHub Actions after the pinned Blood source, WebAssembly integration, and browser smoke tests pass.

## Project layout

- `game/` — playable game, Blood simulation source, Three.js renderer, tests, generated WebAssembly.
- `description/` — project direction, architecture, decisions, studies, status, task board, work log, and multi-GPT handoff.
- `.github/workflows/` — automated Blood checks, WASM build, desktop/mobile browser testing, and Pages deployment.

## Language and engine boundary

Blood 0.0.26 owns inventory, economy, voxel occupancy, grain generation/removal, and local settling. Three.js 0.188.0 renders the scene with an instanced mesh. JavaScript handles camera/input, interface, local persistence, and the WASM bridge.

## Current prototype boundaries

The active destructible test beach is a finite 144 × 64 × 216 voxel region. The surrounding decorative beach plane is not yet destructible. Gameplay cells are 4.5 cm macro-grains for mobile targeting, not natural millimetre-scale sand. Chunked world streaming, deeper excavation, full granular contact physics, and tide-driven sand interaction remain future work.

Read `description/NEXT_GPT_HANDOFF.md`, `PROJECT_STATUS.md`, `TASK_BOARD.md`, `ARCHITECTURE.md`, and `MULTI_GPT_WORKFLOW.md` before contributing.
