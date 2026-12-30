# Project Status — Alpha 0.2.1

**Milestone:** Blood gameplay runtime with visible desktop movement cues and WASD regression coverage.  
**Repository:** `goodselldartangan-star/Sand_game.github.io`, default branch `main`.  
**Blood pin:** `0.0.26` in `game/blood/package.blood`.  
**Live website:** https://goodselldartangan-star.github.io/Sand_game.github.io/

## Implemented

- [x] Blood owns inventory, collection yield, sale, cash, bag upgrades, shovel purchase, and state validation.
- [x] Compiled Blood gameplay core to WebAssembly.
- [x] Desktop WASD/arrows, mouse look, pointer-lock release, drag-look fallback, F dig, E buyer, Shift sprint.
- [x] Touch movement pad, drag-look, and hold DIG.
- [x] Visible world-anchored sand ripples and repeating beach boundary flags that scroll with player movement.
- [x] Distance-walked readout in the beach label.
- [x] Movement isolated in `game/src/movement.mjs` with unit tests for W/S, A/D, camera-relative movement, diagonal normalization, and analog stick magnitude.
- [x] Existing Blood/WASM core, save migration, shovel progression, GitHub Actions, and GPT handoff.

## Movement fix verification in this work session

- `npm run check` — passed.
- `npm test` — **10 passed, 0 failed** (includes real Blood-WASM integration and five movement tests).
- Chromium desktop test at 1440×900 with genuine Blood WASM: held W moved forward 5.8m, distance HUD advanced to 5.8m, S moved backward, D strafed right, and the rendered canvas image changed after forward travel. No browser exceptions or console errors.
- This test reproduces the rendering/input path in a browser harness; physical computer testing remains with the owner.

## Owner testing still needed

- [ ] Confirm W/A/S/D motion is now clearly visible on the owner's computer.
- [ ] Confirm pointer lock and mouse look still feel correct.
- [ ] Test on physical Android Chrome: joystick, look drag, portrait/landscape, FPS, memory, and heat.

## Current gameplay loop

Start with bare hands and capacity one. Collect one grain, sell it for $1, upgrade capacity to five, earn $5, then buy the shovel for up to two grains per scoop.

## Next milestone

After owner feedback, compare heightfield, sparse-voxel, and hybrid terrain prototypes. The current beach renderer is still a lightweight perspective canvas scene, not granular physics.
