# Project Status — Alpha 0.4

**Milestone:** First true 3D scene and Blood-owned discrete sand-grain volume.  
**Repository:** goodselldartangan-star/Sand_game.github.io.  
**Gameplay/simulation:** Blood 0.0.26 via WebAssembly.  
**3D renderer:** Three.js 0.188.0 ES module, pinned through the browser import map.

## Implemented in this branch

- [x] Three.js WebGL perspective scene with first-person camera, beach ground, Field Buyer station, and instanced low-poly grain particles.
- [x] Fixed 96 × 48 × 96 voxel occupancy volume stored in Blood WASM linear memory.
- [x] Blood world generation, occupancy count, exact coordinate removal, one adjacent shovel grain, bounded local gravity/diagonal settling, and surface-height query.
- [x] Crosshair ray-march to pick an occupied voxel; JavaScript sends the selected coordinate to Blood.
- [x] Version 4 saves persist the voxel bytes; v1/v2/v3 saves keep their economy but start a new 3D volume.
- [x] Existing movement, desktop mouse look, touch pad, DIG, SPRINT, and Field Buyer UI connected to the 3D scene.

## Automated verification

GitHub Actions run [#52679833588](https://github.com/goodselldartangan-star/Sand_game.github.io/actions/runs/52679517074) passed on commit 5f6749e7be8fc89da034c738c4701e1ad60c3520:

- JavaScript syntax checks passed.
- Blood 0.0.26 blood check passed; lint reported 0 findings.
- Blood tests: 11 passed, 0 failed.
- Blood WebAssembly module compiled successfully.
- JavaScript and compiled-WASM integration suite: 12 passed, 0 failed. The real module test covered economy rules, world generation, exact grain removal, shovel removal, occupancy count, and volume restore.

## Verification still needed

- Browser/WebGL visual smoke test and direct grain-targeting check remain open. The development environment could not resolve the pinned jsDelivr host, so I did not claim a browser render test.
- Physical laptop and Android testing remain outstanding: frame rate, memory, heat, orientation, and multi-touch feel.

## Prototype limits

- Each grain is a visible enlarged gameplay particle represented by one occupied voxel, not a literal 1–2 mm physical sand grain.
- The current granular model is a bounded grid with local falling/sliding; it is not yet a full discrete-element physics solver.
- The renderer imports pinned Three.js 0.188.0 from jsDelivr, so runtime needs access to that CDN.
- The active world is a finite 96 × 48 × 96 volume; chunked world expansion remains future work.
