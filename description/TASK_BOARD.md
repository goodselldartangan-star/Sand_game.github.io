# Task Board

Use `OPEN`, `IN PROGRESS`, `BLOCKED`, or `DONE`. Update owner and evidence when changing status.

## Implemented in Alpha 0.2 source

- [x] ALPHA-001 — establish `game/` and `description/` project structure.
- [x] ALPHA-002 — first collection / bag / buyer / sale / capacity loop.
- [x] BLOOD-001 — pin Blood `0.0.26` and implement exported gameplay transitions.
- [x] BLOOD-002 — add Blood tests for collection, sale, bag upgrade, shovel, and state validation.
- [x] DESKTOP-001 — WASD/arrows, mouse-look/pointer lock, Esc release, drag fallback, F dig, E buyer, Shift sprint.
- [x] GAME-001 — add $5 shovel progression (up to two grains per scoop).
- [x] HANDOFF-001 — add next-GPT handoff and coordination instructions.
- [x] CI-001 — add GitHub Actions workflow for Blood, WASM, JS integration tests, and Pages deployment.

## P0 — verify the source milestone

- [ ] CI-VERIFY-001 — inspect the first GitHub Actions run; fix Blood syntax, lint, test, linker, or Pages issues.
- [ ] WASM-VERIFY-001 — confirm the built module exports all expected functions and passes `blood-wasm.test.mjs` using actual Blood output.
- [ ] PAGES-VERIFY-001 — confirm published site and network-load of `game/wasm/sand_core.wasm`.
- [ ] PLAY-001 — owner play-test on a desktop browser: mouse capture/release, movement, F hold, buyer, sale, upgrade, shovel.
- [ ] ANDROID-001 — owner test on physical Android Chrome: joystick, look drag, hold DIG, safe areas, FPS, memory, portrait/landscape.

## P1 — terrain and game feel

- [ ] TERRAIN-001 — side-by-side heightfield, sparse voxel, and hybrid prototypes.
- [ ] TERRAIN-002 — local crater deformation, grain slide, settling, and collapse.
- [ ] WATER-001 — tides, shoreline, wet sand, hole flooding.
- [ ] GAME-002 — first contract/challenge with Blood-owned reward logic.
- [ ] SAVE-001 — save version migration tests and recovery/export path.
- [ ] PERF-001 — low/medium/high quality settings and phone benchmarks.

## P2 — expansion

- [ ] BUILD-001 — placeable foundations on deformable terrain.
- [ ] AREA-001 — first beach expansion unlocked by money and removed-sand milestones.
- [ ] AUTO-001 — prototype one owned helper machine.

## Task template

- ID / title:
- Owner:
- Status:
- Files to edit:
- Acceptance criteria:
- Test / evidence:
- Handoff notes:
