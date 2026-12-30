# Next GPT Handoff — Alpha 0.4

**Project:** SAND REMOVE
**Repository:** https://github.com/goodselldartangan-star/Sand_game.github.io
**Default branch:** main
**Current working branch:** work/gameplay-heightfield-mobile
**Current source milestone:** Alpha 0.4
**Gameplay language:** Blood 0.0.26
**Live website:** https://goodselldartangan-star.github.io/Sand_game.github.io/

## Current direction

The project is moving from a 2D heightfield prototype to a real 3D scene with individually addressable gameplay grains. Prefer Blood for authoritative simulation, inventory, voxel occupancy, removal, and settling. Browser JavaScript is for Three.js rendering, camera/input, save transport, and UI.

## Key files

- game/blood/sand_core.blood — economy plus 3D voxel world generation, removal, settling, and surface queries.
- game/blood/package.blood — explicit FFI symbol allowlist.
- game/src/blood-core.mjs — ABI adapter and Blood-owned voxel-volume memory.
- game/src/renderer3d.mjs — Three.js scene, instanced grain rendering, and crosshair ray-march.
- game/src/world-config.mjs — volume dimensions and visible grain scale.
- game/src/main.mjs — controls, game loop, save migration, shop, and browser-to-Blood coordination.

## Current model

- 96 × 48 × 96 grid, one byte per cell; 1 means one grain exists, 0 means empty.
- The camera ray marches the voxel buffer to select the first occupied cell under the crosshair.
- Blood removes the targeted grain; the shovel can remove one touching neighbor if there is remaining bag space.
- Blood applies a small, bounded falling/diagonal-slide pass around the dig point.
- Three.js draws the cells as one instanced mesh, not one scene object per grain.
- The particles are deliberately enlarged gameplay grains, not literal millimetre sand.
- Save version 4 stores the voxel byte volume. Older 2D saves retain economy but regenerate the 3D terrain.

## Test and finish gate

1. Run npm run check and npm test.
2. Run blood check, blood lint, blood test, and compile the real WASM.
3. Run REQUIRE_BLOOD_WASM=1 npm test.
4. Verify WebGL startup and grain targeting in Chromium at desktop and mobile viewport sizes.
5. Do not claim Android FPS/heat or touch validation until physically tested.

## Known risks

- The Blood slice ABI has changed and must be verified against the pinned 0.0.26 compiler.
- Three.js is loaded from a pinned CDN import; the browser needs that network dependency.
- The voxel simulation is a first coarse grain prototype, not a complete granular physics solver.
- The earlier heightfield module is no longer the active gameplay terrain.