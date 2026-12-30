# Task Board

Use `OPEN`, `IN PROGRESS`, `BLOCKED`, or `DONE`. Update owner and evidence when changing status.

## Complete — Alpha 0.2 / 0.2.1

- [x] BLOOD-001 — pin Blood `0.0.26` and implement gameplay transitions.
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

## Complete — Alpha 0.3 gameplay foundation

- [x] TERRAIN-001H — sparse local heightfield prototype with persistent scoop craters, displaced-sand lips, bounded settling, and save migration.
- [x] TOUCH-002 — hold-to-sprint control, pointer cancellation cleanup, safe-area and dynamic viewport sizing, and reduced mobile canvas pixel ratio.
- [x] TEST-TERRAIN-001 — excavation, shovel depth, settling conservation, and terrain save/load tests.

## P0 — owner acceptance testing

- [ ] PLAY-001 — owner confirm visible WASD motion, mouse capture/release, and shop interactions.
- [ ] ANDROID-001 — physical Android Chrome: joystick, look drag, DIG/SPRINT holds, safe areas, FPS, memory, portrait/landscape.

## P1 — terrain and game feel

- [ ] TERRAIN-001 — compare heightfield, sparse-voxel, and hybrid terrain approaches against memory, frame time, collision, and deformation criteria.
- [ ] TERRAIN-002 — richer grain slide, settling, collapse, and excavation-tool response.
- [ ] WATER-001 — tides, shoreline, wet sand, hole flooding.
- [ ] GAME-002 — first contract/challenge with Blood-owned reward logic.
- [ ] SAVE-001 — expanded migration/recovery/export tests.
- [ ] PERF-001 — low/medium/high quality settings and physical phone benchmarks.

## P2 — expansion

- [ ] BUILD-001 — placeable foundations on deformable terrain.
- [ ] AREA-001 — first beach expansion unlocked by money and removed-sand milestones.
- [ ] AUTO-001 — prototype one owned helper machine.
