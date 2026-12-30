# Project Status — Alpha 0.6

**Milestone:** Beach scene and buyer composition visually checked on desktop and portrait; Blood/WebAssembly pipeline deployed.  
**Repository:** `goodselldartangan-star/Sand_game.github.io`, default branch `main`.  
**Gameplay/simulation:** Blood 0.0.26 via WebAssembly.  
**3D renderer:** Three.js 0.188.0.  
**Live website:** https://goodselldartangan-star.github.io/Sand_game.github.io/

## Implemented

- [x] First-person Three.js beach scene with sand bank, ocean, shoreline foam, sky, and animated water waves.
- [x] Blood-owned 128 × 40 × 240 `u8` voxel volume; one occupied cell equals one gameplay grain (0.045 m grid pitch, intentionally enlarged).
- [x] Individual crosshair targeting, exact Blood grain removal, shovel neighbour removal, and bounded local gravity/diagonal settling.
- [x] Bare-hands viewmodel at start; shovel appears in hands after purchase.
- [x] Starting capacity exactly one; full bag blocks further removal; Field Buyer pays one credit per grain.
- [x] First bag upgrade 1 → 5 for $1 and $5 shovel upgrade.
- [x] Buyer kiosk is in the opening desktop/portrait field of view but offset from the center grain target.
- [x] Mobile help hint no longer overlaps the bag/cash HUD; desktop keyboard/mouse and mobile touch controls remain available.
- [x] Save schema v6 preserves progression from prior schemas and regenerates terrain when grid dimensions/representation change.
- [x] GitHub Actions Blood/WASM pipeline plus desktop and portrait browser/WebGL smoke tests.

## Verified in GitHub Actions

Run [#52796286426](https://github.com/goodselldartangan-star/Sand_game.github.io/actions/runs/52796286426) completed successfully:
- JavaScript syntax/tests passed.
- Blood 0.0.26 check/lint/tests passed.
- Blood module compiled to WebAssembly.
- Compiled-WASM integration tests passed against the real Blood artifact.
- Desktop and portrait Chromium/WebGL smoke tests passed. Assertions include shoreline and water, visible first-person hands, buyer visibility with safe framing margin, mobile HUD non-overlap, crosshair selection of an occupied grain, and exact grain removal.
- GitHub Pages artifact prepared and deployment succeeded.

The screenshots are stored in the run's `3d-browser-smoke-screenshots` artifact.

## Not yet verified

- [ ] Physical desktop/laptop testing by the owner.
- [ ] Physical Android Chrome testing: actual device FPS, memory, temperature, touch latency, orientation, and multi-touch comfort.
- [ ] Real-world performance at long session length and lower-end devices.

## Prototype limits

- Grains are enlarged gameplay voxels, not real millimetre-scale particles.
- Settling is local and bounded, not a full granular/DEM simulation.
- The water surface has waves/foam, but no tide-level changes, wet-sand cohesion, or flooding interaction.
- The current voxel volume is finite; chunked expanding beach and full underground/overhang excavation remain future work.
- Freely placeable buildings, contracts, automation, and larger-area progression are not yet implemented.

## Next milestone

First collect owner desktop and Android play feedback. Then profile the current scene and improve local grain avalanches/support before adding tide interaction and a chunked world.
