# Project Status — Alpha 0.4

**Milestone:** First true 3D scene and Blood-owned discrete sand-grain volume.
**Repository:** goodselldartangan-star/Sand_game.github.io.
**Gameplay/simulation:** Blood 0.0.26 via WebAssembly.
**3D renderer:** Three.js 0.188.0 ES module, pinned through the browser import map.

## Implemented in this branch

- [x] Three.js WebGL perspective scene with first-person camera, beach ground, field buyer station, and instanced low-poly grain particles.
- [x] A fixed 96 × 48 × 96 voxel occupancy volume stored in Blood WASM linear memory.
- [x] Blood world generation, occupancy count, exact coordinate removal, one adjacent shovel grain, bounded local gravity/diagonal settling, and surface-height query.
- [x] Crosshair ray-march to pick an occupied voxel; JavaScript sends the selected coordinate to Blood.
- [x] Version 4 saves persist the voxel bytes; v1/v2/v3 saves keep their economy but start a new 3D volume.
- [x] Existing movement, desktop mouse look, touch pad, DIG, SPRINT, and Field Buyer UI are connected to the 3D scene.

## Verification status

The JavaScript files, Blood compiler checks, Blood tests, compiled-WASM integration, and browser rendering smoke test must pass on this branch before the milestone is marked complete. A green earlier Alpha 0.3 run is not evidence for these new exports or renderer.
Physical laptop/Android testing remains outstanding.

## Prototype limits

- Each grain is a visible enlarged gameplay particle represented by one occupied voxel, not a literal 1–2 mm physical sand grain.
- The current granular model is a bounded grid with local falling/sliding; it is not yet a full discrete-element physics solver.
- The renderer uses a pinned CDN import for Three.js; it requires network access to load that module.
- Real Android performance and touch feel have not been measured.