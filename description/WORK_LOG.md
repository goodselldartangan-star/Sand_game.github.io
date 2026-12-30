# Work Log

## Alpha 0.2.1 — visible movement fix

- Owner reported that looking up/down worked but WASD movement was not visible.
- Root cause: keyboard movement already updated world coordinates, but the renderer drew a mostly featureless beach and a short set of lines at fixed world Z values. Once the view passed those lines, the scene had no continuous nearby landmarks to communicate travel.
- Added `game/src/movement.mjs` to isolate camera-relative WASD/arrow and joystick movement. Added unit tests for W/S, A/D, yaw-relative travel, diagonal speed normalization, and partial analog input.
- Reworked the ground renderer to draw continuous world-anchored ripple grooves, shell/pebble details, and repeating beach boundary flags. Added a subtle movement bob.
- Added a walked-distance readout to the beach label and save state, and updated the on-screen help text to mention WASD movement.
- `npm run check`: passed. `npm test`: 10 passed, including the real Blood-built WASM integration.
- Chromium at 1440×900 with genuine Blood WASM: held W for about 1.1 seconds moved approximately 5.8m; the distance label advanced to 5.8m; S moved backward; D strafed right; canvas screenshot changed after movement; no console/page errors.
- Physical desktop confirmation is still required from the owner.


## Alpha 0.3 — playable terrain and phone controls

- Added `game/src/terrain.mjs`, a sparse 0.5m heightfield with a bounded 6,000-cell edit set.
- Dig actions now lower the beach locally, create a small displaced-sand lip, and run a conservative settling pass; the renderer samples the changed surface and shades the edited cells.
- Save schema advanced to v3 with terrain snapshots. Existing v1 and v2 saves migrate to a flat terrain while preserving their economy/world state.
- Added hold-to-sprint on touch, pointer-specific joystick release handling, page-visibility/focus cleanup, dynamic visual viewport/orientation resizing, and a lower coarse-pointer canvas pixel-ratio cap.
- Added four terrain tests for craters/berms, shovel depth/repeat scoops, settling conservation, and save/load; added a touch-sprint movement test.
- Remaining verification: full repository CI/browser checks and owner testing on a real laptop and Android phone.
