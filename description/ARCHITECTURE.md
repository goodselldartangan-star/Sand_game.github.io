# Architecture — Alpha 0.4

## Layers

1. Browser shell — game/index.html, game/styles.css; pinned Three.js import map.
2. Browser host — game/src/main.mjs: input, camera/player state, HUD, shop, save transport.
3. World configuration — game/src/world-config.mjs: fixed voxel dimensions and grain scale.
4. 3D renderer — game/src/renderer3d.mjs: Three.js perspective scene, instanced grain rendering, crosshair ray-march.
5. Movement math — game/src/movement.mjs: camera-relative desktop/touch movement and sprint.
6. Blood bridge — game/src/blood-core.mjs: WASM ABI, state record, and Blood-owned voxel volume in linear memory.
7. Gameplay and simulation authority — game/blood/sand_core.blood: inventory, economy, voxel generation, grain removal, settling, surface queries.

## Grain world

The current prototype uses a 96 × 48 × 96 u8 occupancy grid. A value of one means one gameplay grain exists at that cell; zero means the cell is empty. The volume is allocated in Blood's WebAssembly linear memory and is mutated only by Blood exports.

The camera renderer uses instanced low-poly particle geometry. It reads occupancy bytes to refresh visible instance transforms/colors, but does not create, remove, or simulate grains. Crosshair ray marching returns an occupied voxel coordinate; Blood performs the removal and inventory transaction. A local, bounded Blood settling pass moves grains down or diagonally into empty cells. The browser uses a Blood surface-height query to keep the camera above the top surface.

The current cells are intentionally larger than physical beach sand grains so individual gameplay particles are visible and can be selected on phone screens. The simulation is a coarse discrete-grain prototype, not a million-particle fluid/DEM solver.

## Phone and desktop input

- Desktop: WASD/arrows, pointer-lock mouse-look with Esc release, drag-look fallback, F dig, E buyer, Shift sprint.
- Touch: pointer-tracked movement pad, drag-look, hold DIG, hold SPRINT; independent pointer IDs allow simultaneous movement and digging.
- Viewport dimensions follow visualViewport; resize and orientation changes update the WebGL renderer.
- Coarse-pointer displays cap device pixel ratio lower to reduce fill cost.
- Focus loss and page hiding clear held movement/dig/sprint states.

## Save model

Save schema v4 stores voxel occupancy as Base64 plus economy/player state. Alpha 0.2/0.3 saves retain money, inventory, upgrades, and removed-grain totals but generate a fresh 3D volume; the old 2D heightfield cannot map one-to-one to 3D occupied cells.

## Performance boundaries

- One instanced draw call renders the grain set; do not create a scene object per grain.
- Blood uses a fixed-size byte volume, bounded at 96 × 48 × 96 cells.
- Grain settling is restricted to a small radius around the scoop and a few passes.
- Rendering resolution is capped lower on coarse-pointer devices.
- Real Android FPS, memory, heat, and browser testing are still outstanding.