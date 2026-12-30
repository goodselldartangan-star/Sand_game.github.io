# Task Board

Use OPEN, IN PROGRESS, BLOCKED, or DONE. Update owner and evidence when changing status.

## Complete — Alpha 0.2 / 0.2.1

- [x] BLOOD-001 — pin Blood 0.0.26 and implement gameplay transitions.
- [x] BLOOD-002 — Blood gameplay rule tests.
- [x] WASM-001 — compile Blood gameplay to WebAssembly.
- [x] WASM-002 — integration test the actual compiled module.
- [x] DESKTOP-001 — keyboard/mouse desktop controls and pointer lock.
- [x] TOUCH-001 — touch movement pad, look-drag, and hold DIG.
- [x] GAME-001 — $5 shovel progression.
- [x] MOVE-001 — camera-relative movement math and regression tests.
- [x] MOVE-002 — visible world-anchored beach cues and distance readout.
- [x] PLAY-MOVE-001 — Chromium smoke test for visible desktop movement.
- [x] HANDOFF-001 — multi-GPT handoff and work log.

## Complete — Alpha 0.3 controls baseline

- [x] TOUCH-002 — hold-to-sprint, pointer cancellation cleanup, safe-area and dynamic viewport sizing.

## In progress — Alpha 0.4 real 3D and discrete grains

- [ ] REAL3D-001 — replace 2D perspective canvas with a Three.js WebGL 3D scene.
- [ ] GRAIN-001 — Blood-owned 3D occupancy volume with exact voxel removal and shovel neighbor removal.
- [ ] GRAIN-002 — bounded local gravity and diagonal-slide settling in Blood.
- [ ] SAVE-004 — persist/restore the Blood voxel volume while retaining old economy saves.
- [ ] TEST-3D-001 — compiled Blood WASM tests for world generation, exact removal, shovel yield, and settling; browser smoke test for actual 3D rendering.

## P0 — owner acceptance testing

- [ ] PLAY-001 — owner confirm desktop camera movement, grain targeting, dig, pointer lock, and buyer interactions.
- [ ] ANDROID-001 — physical Android Chrome: joystick/look/dig/sprint multi-touch, safe areas, FPS, memory, portrait/landscape.

## P1 — deeper physical feel

- [ ] GRAIN-003 — improve grain avalanches/heap stability, contact support, and tool-shaped excavation.
- [ ] PERF-001 — profile particle counts, frame times, save/load cost, and thermal behavior on phones.
- [ ] GAME-002 — first contract/challenge with Blood-owned reward logic.
- [ ] WATER-001 — shoreline/tides/wet sand interacting with the grain volume.
- [ ] SAVE-005 — save migration, recovery/export, and corrupted-volume repair tests.

## P2 — expansion

- [ ] BUILD-001 — foundations/placeables interacting with removable sand.
- [ ] AREA-001 — beach expansion unlocked by money and removed-grain milestones.
- [ ] AUTO-001 — prototype one owned helper machine.