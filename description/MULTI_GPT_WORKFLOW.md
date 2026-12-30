# Multi-GPT Contribution Workflow

This repository is the shared source of truth: `goodselldartangan-star/Sand_game.github.io`.

## Start each task

1. Read `NEXT_GPT_HANDOFF.md`, `PROJECT_STATUS.md`, `TASK_BOARD.md`, `ARCHITECTURE.md`, and `DECISIONS.md`.
2. Fetch the latest branch/tree before editing.
3. Claim one task, state intended files, and use a focused branch/PR for material changes.
4. Never overwrite concurrent changes or force-push.

## Ownership

- `game/blood/`: gameplay and simulation authority.
- `game/src/blood-core.mjs`: WebAssembly adapter only.
- `game/src/renderer3d.mjs`: Three.js scene, view model, instancing, visual sync.
- `game/src/main.mjs`: controls, camera, HUD/shop, save transport.
- `game/src/world-config.mjs`: active world dimensions and grain scale.
- `game/tests/`: browser and Blood integration checks.
- `description/`: plans, decisions, studies, status and handoff.
- `.github/workflows/`: toolchain, tests, build and deployment.

## Done means

- Blood remains authoritative for economy, grain occupancy/removal and settling.
- Run JavaScript check/tests, Blood check/lint/tests, compile the pinned WASM, and run the compiled-WASM integration tests.
- Run Playwright WebGL smoke and inspect screenshots.
- Update status, task board, work log and next-GPT handoff with exact test/commit evidence.
- Distinguish automated emulation from physical device testing.
