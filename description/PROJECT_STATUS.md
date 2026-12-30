# Project Status — Alpha 0.3

**Milestone:** Persistent local sand excavation, a bounded heightfield with settling, and improved phone controls.  
**Repository:** `goodselldartangan-star/Sand_game.github.io`, default branch `main`.  
**Gameplay rules:** Blood `0.0.26` via WebAssembly.  
**Live website:** https://goodselldartangan-star.github.io/Sand_game.github.io/

## Implemented

- [x] Blood owns inventory, collection yield, sale, cash, bag upgrades, shovel purchase, and state validation.
- [x] Compiled Blood gameplay core to WebAssembly.
- [x] Desktop WASD/arrows, mouse look, pointer-lock release, drag-look fallback, F dig, E buyer, Shift sprint.
- [x] Touch movement pad, drag-look, hold DIG, and hold SPRINT.
- [x] Dynamic viewport/orientation resizing, safe-area-aware controls, and a lower coarse-pointer canvas pixel-ratio cap.
- [x] Sparse local heightfield: each dig creates an excavated bowl and a small displaced-sand rim; steep edges slump gradually.
- [x] Terrain snapshots persist in save schema v3; v1 and v2 saves remain readable.
- [x] Movement vector tests and deterministic terrain excavation/settling/save-load tests.

## Verification status

- New terrain unit tests: **4 passed** locally (dig bowl/berm, tool depth and repeated scoops, conservative settling, snapshot restore).
- Existing Blood and movement suites are included in the GitHub Actions check for this branch.
- Automated browser/device rendering checks must be reviewed separately from unit tests.
- Physical Android Chrome and owner laptop acceptance are still required; source-level tests cannot validate device heat, FPS, touch feel, or browser-specific behavior.

## Current gameplay loop

Start with bare hands and capacity one. Scoop one grain, return to the Field Buyer and sell for $1, upgrade the bag to five, earn $5, and buy a shovel that collects up to two grains per scoop. Each successful scoop now changes the nearby terrain rather than only drawing a decal.

## Known limitations

- The terrain is a sparse heightfield prototype, not a complete granular simulation. It cannot form caves or overhangs.
- The renderer remains a lightweight canvas perspective scene; graphics polish is intentionally secondary.
- Android real-device profiling and laptop owner acceptance remain open.
- Terrain comparison against sparse voxels/hybrid approaches, tides, contracts, and deeper collapse behavior remain future work.
