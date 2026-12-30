# Work Log

## Alpha 0.3 — playable terrain and phone controls

- Added the sparse heightfield and touch sprint controls.
- Alpha 0.3 tests and Blood/WASM CI passed before beginning the 3D replacement.

## Alpha 0.4 — real 3D and discrete grains

- Replaced the browser's canvas-perspective renderer with a Three.js WebGL scene and an instanced grain mesh.
- Added Blood exports for a 3D u8 occupancy volume, world generation, grain counts, exact hand/shovel removal, bounded local gravity/diagonal settling, and surface-height queries.
- Expanded the Blood WebAssembly adapter to allocate the volume in module memory and persist/copy it as a save payload.
- Replaced the old heightfield interaction with crosshair ray-marching to an occupied cell; Blood is authoritative for removing grains and changing inventory.
- Updated the game shell, controls text, and save schema to v4. Legacy economy state is retained, while the old 2D terrain is regenerated as a new 3D volume.
- Added Blood world tests and compiled-WASM integration coverage.
- GitHub Actions run #52679517074 passed: Blood 0.0.26 check passed, 0 lint findings, 11 Blood tests passed, WebAssembly built, and all 16 JavaScript/compiled-WASM tests passed.
- Browser/WebGL visual smoke testing was not completed because the current development environment could not resolve jsDelivr. Real laptop and Android testing also remains open.
