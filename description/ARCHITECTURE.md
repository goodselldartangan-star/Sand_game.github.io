# Architecture — Alpha 0.5

## Layers

1. Browser shell — `game/index.html`, `game/styles.css`; responsive controls and game HUD.
2. Browser host — `game/src/main.mjs`; camera, player movement, controls, HUD, shop, save transport and WASM coordination.
3. World config — `game/src/world-config.mjs`; dimensions 144 × 64 × 216 and 4.5 cm macro-grain spacing.
4. Three.js scene — `game/src/renderer3d.mjs`; textured beach, wet strip, water, foam, sky, buyer, first-person hands/tools and instanced grains.
5. Blood bridge — `game/src/blood-core.mjs`; memory-safe WASM state and voxel-volume adapters.
6. Gameplay/simulation authority — `game/blood/sand_core.blood`; economy, voxel generation, removal and local settling.
7. Tests/deployment — `game/tests/` and `.github/workflows/build-and-deploy.yml`.

## Grain rendering

Each occupied byte is one gameplay macro-grain. Blood keeps the full occupancy. Three.js draws only cells that have at least one empty six-axis neighbor through one InstancedMesh; hidden interior cells do not consume GPU instances and are added when excavation/settling exposes them. The renderer maintains voxel-to-instance and instance-to-voxel maps. After a dig, it snapshots visibility changes in a radius-8 x/z region (Blood's settle source radius is 6, with one-cell slide/neighbor exposure) then uses swap-delete to remove or append surface instances.

The active volume is 144 × 64 × 216 bytes (1,990,656 cells). At 4.5 cm spacing the test section is 6.48 m × 9.72 m × 2.88 m. Cells are larger than natural sand grains for reliable mobile targeting.

## Beach and view model

The dry beach plane ends at the waterline; a darker wet-sand band, water plane, foam lines, and sky gradient establish a visible seaside composition. A simple first-person hand is attached to the camera; a collected grain appears in the palm, and the shovel view model replaces the hand/tool pose after purchase.

## Interaction

- Desktop: WASD/arrows, pointer-lock mouse-look, Esc release, F dig, E buyer, Shift sprint.
- Touch: pointer-tracked movement pad, drag-look, hold DIG, hold SPRINT.
- The buyer is outside the initial interaction radius. Players start on the beach and must travel to it.
- Crosshair ray marching selects a voxel. Blood performs all authoritative removal/inventory mutations and local settle.

## Saves

Schema v5 persists economy/player state and voxel bytes. Alpha 0.4 v4 preserves its economy/progression but regenerates its smaller terrain volume at the new dimensions. Older v1/v2/v3 saves preserve the economy and start a new 3D terrain section.

## Explicit limits

The voxel world is still finite. The decorative beach outside the active voxel section is not destructible. The local settle model is not a complete granular contact/DEM solver. Water/foam are currently visual and tide does not yet change sand physics. World chunking, deeper expansion, treasure, contracts and facilities are future milestones.
