# Task Board

Use OPEN, IN PROGRESS, BLOCKED, or DONE. Update owner and evidence when changing status.

## Complete — Alpha 0.2 to 0.4 foundation

- [x] Blood 0.0.26 inventory/economy and WebAssembly runtime.
- [x] Three.js first-person WebGL scene and Blood-owned individual voxel grains.
- [x] Crosshair grain targeting, exact removal, shovel neighbor removal, and bounded settling.
- [x] Desktop WASD/mouse and mobile movement/look/dig/sprint controls.
- [x] Save schemas v1–v4 migration baseline.

## Alpha 0.5 — vision alignment (working branch)

- [x] BEACH-001 — textured beach, visible ocean, wet-sand strip, animated shoreline foam, sky gradient.
- [x] VIEWMODEL-001 — visible bare hand, held-grain feedback, and equipped shovel view model.
- [x] START-001 — move buyer outside spawn interaction radius and establish a beach-first start.
- [x] GRAIN-VIS-001 — reduce and vary grain geometry while keeping individual targeting.
- [x] WORLD-001 — expand the finite test beach to 144 × 64 × 216 cells.
- [x] SAVE-005 — schema v5 migration from Alpha 0.4 volume while preserving economy.
- [x] UI-001 — singular/plural grammar for grain counters.
- [x] PERF-001 — update instanced grains only in the local excavation/settling neighborhood.
- [x] PERF-002 — render only surface-exposed grains; keep hidden interior occupancy in Blood and add particles when newly exposed.
- [x] TEST-VISUAL-001 — Playwright assertions for ocean, beach, hand, grain-in-hand, buyer distance, mobile controls, and local update bounds.
- [ ] CI-VERIFY-005 — pass Blood/WASM/Node/WebGL CI and inspect screenshots.
- [ ] MERGE-005 — merge Alpha 0.5 after CI succeeds and verify Pages deployment.

## P0 — owner acceptance

- [ ] PLAY-001 — owner test computer controls, pointer capture/release, visible hand/grain, buyer distance, digging, and selling.
- [ ] ANDROID-001 — physical Android Chrome: joystick/look/DIG/SPRINT multi-touch, safe areas, FPS, memory, heat, portrait/landscape.

## P1 — original sand-removal vision

- [ ] WORLD-002 — chunked voxel terrain so the destructible beach can expand beyond the current 6.48 m × 9.72 m × 2.88 m test section and allow deeper excavation.
- [ ] GRAIN-003 — improve avalanches, contact/support, and tool-shaped excavation.
- [ ] WATER-001 — tide, waves, wet-sand cohesion, and flooding that changes digging behavior.
- [ ] TREASURE-001 — occasional buried discoveries.
- [ ] GAME-002 — first contract/challenge and Blood-owned reward logic.
- [ ] PERF-002 — Android device profiles and scalable grain/mesh quality tiers.

## P2 — expansion

- [ ] BUILD-001 — placeable structures/foundations interacting with removable sand.
- [ ] AREA-001 — unlock expanding beach areas with money and removed-sand milestones.
- [ ] AUTO-001 — prototype one owned helper machine.
- [ ] PRESTIGE-001 — design rebirth and permanent progression.
