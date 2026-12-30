# SAND REMOVE — Alpha 0.2.1

A first-person-style sand-removal incremental browser game. Blood owns gameplay rules through WebAssembly; the browser host handles input, camera, rendering, menus, and local save transport.

## Play
https://goodselldartangan-star.github.io/Sand_game.github.io/

For local play:
```sh
python3 -m http.server 8000
```
Open `http://localhost:8000/`.

## Computer controls
- **W / A / S / D** or **arrow keys** — walk and strafe.
- **Mouse** — look around. Click the beach to capture the mouse; **Esc** releases it. Drag-look is the fallback.
- **Hold F** or **hold DIG** — collect sand.
- **E** or **USE BUYER** — open the Field Buyer when close.
- **Shift** — sprint.

The top-right beach label shows distance walked. Continuous world-anchored sand ripples and repeating beach markers move through the view as you travel, so movement is visible even when no nearby machine is in frame.

## Touch controls
Use the left movement pad to walk, drag the beach to look, and hold DIG to collect. Approach the buyer station and use the on-screen button to open it.

## Gameplay loop
1. Start with bare hands and exactly one grain of bag capacity.
2. First successful scoop collects exactly one grain; a full bag blocks collection.
3. Return to the Field Buyer and dump the bag for one credit per grain.
4. The first bag upgrade costs one credit and increases capacity to five.
5. Earn five credits and buy the shovel. It collects up to two grains per scoop, limited by remaining bag space.

## Blood build
Blood `0.0.26` is pinned in `blood/package.blood`. The exported ABI is a 20-byte record of five `u32` fields in this order: `grains`, `capacity`, `cash`, `removed`, `tool_level`. GitHub Actions checks, tests, compiles, integration-tests, and deploys the Blood WebAssembly module.

## Tests
```sh
npm run check
npm test
```
Movement vector tests cover W/S, A/D, camera-relative direction, diagonal normalization, and partial joystick input. The real Blood WebAssembly integration test is included.

## Current limitations
- The beach is a lightweight canvas perspective scene, not a full 3D engine or physically simulated sand.
- No physical Android performance test has been completed.
