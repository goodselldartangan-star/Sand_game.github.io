# Project Status — Alpha 0.5 (vision alignment)

**Working branch:** `work/vision-alignment-alpha-0-5`  
**Base:** Alpha 0.4, commit `1e9331460586f9a16418af1bddfef073c7f72190`  
**Runtime:** Blood 0.0.26 WebAssembly + Three.js 0.188.0.

## Vision-alignment changes in this branch

- [x] Beach composition: textured dry sand, darker wet-sand band, visible ocean plane, animated foam/shoreline, sky gradient.
- [x] First-person bare hand visible from spawn; collected grain appears in hand.
- [x] Shovel visible in the player's hand after purchase.
- [x] Field Buyer moved outside spawn interaction radius.
- [x] Smaller and more varied grain meshes.
- [x] Expanded test beach to 144 × 64 × 216 cells (6.48 m × 9.72 m × 2.88 m at 4.5 cm/cell).
- [x] Save schema v5; preserves Alpha 0.4 economy while regenerating the smaller terrain volume.
- [x] Singular/plural grammar for one-grain counters.
- [x] Surface-only InstancedMesh: only grains with an empty six-axis neighbor are drawn; Blood retains all interior cells.
- [x] Incremental radius-8 instance synchronization around the radius-6 excavation/settling region.
- [x] Desktop/mobile Playwright checks for beach/shoreline, hand, held grain, buyer distance, mobile controls, and local update bounds.

## Rendering and performance model

The full Blood voxel volume remains authoritative. Three.js submits only surface-exposed macro-grains, so hidden interior grains do not consume GPU instances. A radius-8 local sync covers the radius-6 Blood settle sweep plus one-cell slide destinations and newly exposed neighbors.

## Remaining prototype limits

- Active 3D terrain is finite, not an infinite/chunked beach. Decorative ground outside the voxel volume is not destructible.
- Each gameplay cell is a 4.5 cm macro-grain for targeting, not physical millimetre-scale sand.
- Settling is bounded local gravity/diagonal-slide, not a full granular contact solver.
- Ocean and foam are visual; tides do not yet alter the sand or holes.
- Physical laptop/Android acceptance is still needed for FPS, memory, heat, orientation, and multi-touch feel.

## CI status

Alpha 0.4 baseline is green. Alpha 0.5 changes are on the working branch and must pass Blood, WASM, Node, and WebGL browser CI before merge. The browser test captures desktop and mobile screenshots.

## Next milestones

1. Pass Alpha 0.5 CI and inspect the screenshots.
2. Owner acceptance on desktop and physical Android Chrome.
3. Build chunked terrain streaming beyond the current test section.
4. Improve local avalanches, cohesive wet sand, and tool-shaped excavation.
5. Add tide-driven water interaction.
