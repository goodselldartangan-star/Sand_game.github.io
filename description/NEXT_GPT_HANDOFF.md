# Next GPT Handoff — Read This First

**Project:** SAND REMOVE  
**Repository:** https://github.com/goodselldartangan-star/Sand_game.github.io  
**Default branch:** `main`  
**Current source milestone:** Alpha 0.3  
**Gameplay language:** Blood `0.0.26`  
**Live website:** https://goodselldartangan-star.github.io/Sand_game.github.io/

## Most recent owner feedback and fix

Owner reported: looking up/down worked, but WASD movement was not visible. Diagnosis: world coordinates did update, but the canvas beach was too featureless; its few fixed-Z guide lines ran out as the player moved. The updated renderer now has world-anchored ripples, pebble/shell details, repeating boundary flags, subtle walk bob, and a walked-distance display. Movement calculation now lives in `game/src/movement.mjs` and has unit coverage.

## Verified movement result

- `npm run check`: passed.
- `npm test`: 10 passed, including genuine Blood-WASM integration and five movement-vector tests.
- Chromium 1440×900 using the genuine Blood WebAssembly: held W moved approximately 5.8m and the distance HUD reached 5.8m; S moved backward; D strafed right; the canvas screenshot changed after moving; no page errors or console errors.
- This is automated browser verification, not physical owner-device confirmation.

## Current architecture

- `game/blood/` — authoritative Blood gameplay and economy rules.
- `game/src/blood-core.mjs` — Blood WebAssembly ABI adapter.
- `game/src/movement.mjs` — camera-relative WASD/arrow and touch-stick movement vector.
- `game/src/main.mjs` — input, camera, HUD, save transport, game loop.
- `game/src/renderer.mjs` — beach rendering with heightfield projection, excavation patches, and world-anchored movement cues.
- `game/src/terrain.mjs` — sparse edited heightfield, scoop deformation, bounded settling, and save snapshots.
- `game/tests/` — Blood adapter/WASM tests and movement math tests.
- `description/` — status, task board, architecture, decisions, work log, and this handoff.

## First action

Ask the owner to refresh the live page (hard refresh if it is cached) and hold W for a few seconds. Confirm the ripples/flags scroll, the Field Buyer changes screen position, and the upper-right distance counter rises. Ask whether movement now feels obvious, too fast, or too slow.

## Owner feedback to request

1. Computer OS and browser.
2. Does holding W visibly move the world? Does S reverse? Do A/D strafe?
3. Does the distance counter increase while walking?
4. Does the movement feel too fast, too slow, or about right?
5. Does mouse look work while pointer lock is active, and does Esc release it?
6. Any stutter, control lockups, or other visual problem? Steps to reproduce.
7. On Android: phone model, Chrome version, touch pad/look feel, and portrait/landscape behavior.

## Next development milestone

After owner confirmation, start `TERRAIN-001`: compare heightfield, sparse-voxel, and hybrid terrain representations with measurable deformation, memory, and frame-time tests. Current ground is still a canvas placeholder, not granular physics.

## Rules

- GitHub is the source of truth. Fetch the latest branch and files before editing.
- Blood remains the gameplay source of truth; do not duplicate economy rules in JavaScript.
- Keep the 20-byte five-`u32` WASM ABI stable unless the integration tests and docs are updated together.
- Distinguish browser automation from physical-device testing.
- Update project status, task board, work log, and handoff for every meaningful milestone.


## Alpha 0.3 implementation handoff

- Each scoop now excavates a persistent heightfield bowl with a lower displaced-sand rim; a conservative local settling step moves steep edges.
- Terrain save schema is v3; v1/v2 save data remains supported and loads with flat terrain.
- Touch now has hold-to-sprint, pointer-aware joystick cleanup, visual viewport/orientation resizing, and a lower coarse-pointer canvas DPR cap.
- Four terrain tests pass locally. The full CI result must be checked on branch `work/gameplay-heightfield-mobile`.
- Next work: review automated integration/build results, test the branch in a browser, then ask the owner to accept the laptop controls and physically test Android Chrome. Do not claim phone performance is validated until the actual device is exercised.
