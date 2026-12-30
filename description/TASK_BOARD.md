# Task Board

Use `OPEN`, `IN PROGRESS`, `BLOCKED`, or `DONE`. Update owner and evidence when changing status.

## Complete — Alpha 0.2 source and runtime

- [x] ALPHA-001 — establish `game/` and `description/` project structure.
- [x] ALPHA-002 — first collection / bag / buyer / sale / capacity loop.
- [x] BLOOD-001 — pin Blood `0.0.26` and implement exported gameplay transitions.
- [x] BLOOD-002 — Blood rule tests.
- [x] BLOOD-003 — declare the required FFI export-symbol allowlist.
- [x] WASM-001 — build the Blood `cdylib` for `wasm32-unknown-unknown`.
- [x] WASM-002 — test the actual compiled WASM exports and state mutations.
- [x] DESKTOP-001 — WASD/arrows, mouse-look/pointer lock, Esc release, drag fallback, F dig, E buyer, Shift sprint.
- [x] GAME-001 — add $5 shovel progression (up to two grains per scoop).
- [x] HANDOFF-001 — add next-GPT handoff and coordination instructions.
- [x] CI-001 — GitHub Actions for JS/Blood checks, WASM, integration tests, and Pages.
- [x] CI-VERIFY-001 — successful GitHub Actions run #1.
- [x] WASM-VERIFY-001 — actual Blood WASM integration passed.
- [x] PAGES-VERIFY-001 — Pages deployment succeeded; artifact contains `game/wasm/sand_core.wasm`.
- [x] PLAY-SMOKE-001 — Chromium desktop and touch-emulated mobile smoke tests with actual Blood-built WASM.

## P0 — owner acceptance testing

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
