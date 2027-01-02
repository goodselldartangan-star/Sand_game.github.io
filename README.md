# SAND REMOVE

A first-person 3D sand-removal incremental browser game. Android touch is the primary target, and desktop is supported for play and development.

## Play

**Live game:** https://goodselldartangan-star.github.io/Sand_game.github.io/

The site is built and deployed by GitHub Actions. The pipeline checks Blood, builds the real WebAssembly gameplay module, runs compiled-WASM integration tests, then smoke-tests the desktop and portrait WebGL scenes before publishing.

## Current direction — Alpha 0.6

The opening experience is a beach: ocean and shoreline ahead, an individually targetable sand bank, first-person bare hands, a one-grain starting bag, and a small Field Buyer kiosk visible off the main crosshair. Selling sand funds the first bag upgrade and shovel. Desktop keyboard/mouse and mobile touch controls are both supported.

## Project layout

- `game/` — playable browser game, authoritative Blood gameplay/simulation source, tests, and generated WebAssembly output.
- `description/` — project direction, decisions, studies, task board, work log, and next-GPT handoff.
- `coordination/` — editable GPT project rules, workflow, role definitions, startup messages, changelog, and research register.
- `.github/workflows/` — automated Blood checks, WASM build, desktop/mobile WebGL smoke tests, and Pages deployment.

## Language and engine boundary

Blood 0.0.26 owns inventory, money, grain-volume generation, voxel occupancy, exact grain removal, and local settling. Three.js 0.188.0 renders the 3D scene and instanced grain particles. Browser JavaScript handles camera/input, HUD, save transport, and the WebAssembly adapter.

The current volume is 128 × 40 × 240 cells at 0.045 m per cell. Each occupied cell is one gameplay grain. The grains are deliberately enlarged to make targeting possible on a phone; these are not millimetre-scale real sand particles.

## Next priority

Owner acceptance on a real computer and Android phone, then profile FPS/memory/heat and improve granular avalanches. Water waves are animated, but tide-level changes and wet-sand interaction are not implemented yet. See `description/NEXT_GPT_HANDOFF.md`.

## GPT coordination and research

Start with [coordination/README.md](coordination/README.md). The project owner can edit role definitions and startup messages there. The [research register](coordination/RESEARCH_REGISTER.md) tracks public code, papers, gameplay references, licenses, physics questions, and proposed validation experiments.
