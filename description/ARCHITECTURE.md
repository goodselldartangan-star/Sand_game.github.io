# Architecture — Alpha 0.3

## Layers

1. Browser shell — `game/index.html`, `game/styles.css`.
2. Browser host — `game/src/main.mjs`: input, camera, HUD, shop, and save transport.
3. Movement math — `game/src/movement.mjs`: camera-relative WASD/arrows, analog stick, and sprint.
4. Terrain model — `game/src/terrain.mjs`: sparse heightfield, excavation brush, settling pass, sampling, and save snapshots.
5. Rendering — `game/src/renderer.mjs`: perspective beach view, terrain-height projection, local excavation patches, and world-anchored landmarks.
6. Blood bridge — `game/src/blood-core.mjs`: WebAssembly ABI adapter.
7. Gameplay authority — `game/blood/sand_core.blood`: inventory, digging yield, sale, upgrades, and shovel.

## Terrain

The beach begins as an implicit flat surface. Only edited grid points are stored in a sparse map; the active set is bounded to 6,000 points. A scoop applies a smooth bowl-shaped height change and a smaller raised rim. A conservative talus pass transfers height between steep neighboring points, preserving the sum of height changes. The renderer samples the heightfield for ground projection and paints the modified cells. This is a controllable heightfield prototype, not individual-grain physics.

Gameplay inventory and cash remain in Blood. Terrain shape is representative visual/world state and is stored separately in save schema version 3. Version 1 and 2 economy saves migrate with a flat terrain.

## Phone and desktop input

- Desktop: WASD/arrows, pointer-lock mouse-look with Esc release, drag-look fallback, F dig, E buyer, Shift sprint.
- Touch: pointer-tracked movement pad, drag-look, hold DIG, hold SPRINT, and tap the buyer button when in range.
- Viewport dimensions follow `visualViewport` where available; resize and orientation changes update the canvas.
- Coarse-pointer displays cap device pixel ratio lower to reduce pixel fill work.
- Focus loss and page hiding clear held movement/dig/sprint states.

## Performance boundaries

- Avoid one object per grain.
- The terrain stores only changed cells and caps them at 6,000.
- Renderer work for terrain is proportional to visible modified cells, not the whole beach.
- Real Android FPS, memory, and heat benchmarks are still outstanding.
