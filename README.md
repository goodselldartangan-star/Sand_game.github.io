# SAND REMOVE

A first-person 3D sand-removal incremental browser game. Android touch is the primary target, and desktop browsers are supported.

## Play

https://goodselldartangan-star.github.io/Sand_game.github.io/

The site is built by GitHub Actions. The workflow checks and tests the pinned Blood gameplay module, compiles WebAssembly, tests the real module, then publishes the static website.

## Project layout

- game/ — playable 3D browser game, authoritative Blood gameplay/simulation source, tests, and generated WebAssembly output.
- description/ — project direction, decisions, studies, task board, work log, and handoff.
- .github/workflows/ — automated Blood checks, build, CI, and Pages deployment.

## Language and engine boundary

Blood 0.0.26 owns inventory, economy, grain-volume generation, individual voxel occupancy, grain removal, and local settling. Three.js provides the 3D scene and instanced grain renderer. Browser JavaScript handles camera/input, UI, local saves, and the WebAssembly adapter.

Three.js is pinned to 0.188.0 in the browser import map. The grain volume is stored in Blood WebAssembly linear memory; the browser does not own authoritative grain creation or removal.

## Start work / handoff

Read description/NEXT_GPT_HANDOFF.md, PROJECT_STATUS.md, TASK_BOARD.md, ARCHITECTURE.md, and MULTI_GPT_WORKFLOW.md.

Current priority: test the Three.js renderer and grain targeting in a real browser, then measure FPS, memory, and thermal behavior on Android hardware.
