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
