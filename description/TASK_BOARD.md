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
- [x] MOVE-001 — extract camera-relative movement math and test W/S, A/D, diagonal normalization, and analog stick magnitude.
- [x] MOVE-002 — fix invisible movement cues with continuous world-anchored sand ripples, repeatable beach markers, subtle walk bob, and distance readout.
- [x] PLAY-MOVE-001 — Chromium smoke test with genuine Blood WASM: W forward, S backward, D strafe, visible canvas change.
- [x] HANDOFF-001 — update multi-GPT handoff and work log.

## P0 — owner acceptance testing

- [ ] PLAY-001 — owner confirm WASD is now visibly moving the world; test mouse capture/release and shop interactions.
- [ ] ANDROID-001 — owner test physical Android Chrome: joystick, look drag, hold DIG, safe areas, FPS, memory, portrait/landscape.

## P1 — terrain and game feel

- [ ] TERRAIN-001 — side-by-side heightfield, sparse voxel, and hybrid terrain prototypes.
- [ ] TERRAIN-002 — local crater deformation, grain slide, settling, and collapse.
- [ ] WATER-001 — tides, shoreline, wet sand, hole flooding.
- [ ] GAME-002 — first contract/challenge with Blood-owned reward logic.
- [ ] SAVE-001 — save schema migration tests and recovery/export path.
- [ ] PERF-001 — low/medium/high quality settings and phone benchmarks.

## P2 — expansion

- [ ] BUILD-001 — placeable foundations on deformable terrain.
- [ ] AREA-001 — first beach expansion unlocked by money and removed-sand milestones.
- [ ] AUTO-001 — prototype one owned helper machine.
