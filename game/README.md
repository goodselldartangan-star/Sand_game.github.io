# SAND REMOVE — Alpha 0.3

A first-person-style sand-removal incremental browser game. Blood owns inventory and economy rules through WebAssembly; the browser host handles input, terrain, camera, rendering, menus, and local save transport.

## Play

https://goodselldartangan-star.github.io/Sand_game.github.io/

For local play:

```sh
cd game
npm run serve
```

Open `http://localhost:8000/`.

## Computer controls

- **W / A / S / D** or **arrow keys** — walk and strafe.
- **Mouse** — look around. Click the beach to capture the mouse; **Esc** releases it. Drag-look remains available.
- **Hold F** or **hold DIG** — collect sand and excavate the beach.
- **E** or **USE BUYER** — open the Field Buyer when close.
- **Shift** — sprint.

## Phone and tablet controls

Use the left movement pad to walk, drag the beach to look, and hold **DIG** to excavate. The joystick and DIG use independent touch pointers, so moving and digging can happen at the same time. Hold **SPRINT** for faster movement. Approach the buyer and tap **USE BUYER**. The controls respect display safe areas and resize with mobile browser viewport/orientation changes.

## Gameplay loop

1. Start with bare hands and exactly one grain of bag capacity.
2. A successful scoop collects one grain; a full bag blocks collection.
3. Return to the Field Buyer and dump the bag for one credit per grain.
4. The first bag upgrade costs one credit and increases capacity to five.
5. Earn five credits and buy the shovel. It collects up to two grains per scoop, limited by remaining bag space.
6. Each scoop now excavates a persistent local heightfield: the surface lowers into a bowl, a small lip of displaced sand forms around it, and steep edges gradually settle. The terrain saves with the game.

## Implementation notes

- Gameplay quantities remain exact and authoritative in Blood `0.0.26`; rendered terrain is representative.
- The browser uses a sparse, bounded heightfield. Untouched beach cells cost no memory; active excavation is capped at 6,000 changed cells.
- Save schema version 3 includes terrain snapshots and continues to load version 1 and 2 saves.
- Coarse-pointer displays use a lower canvas pixel-ratio cap to reduce phone fill cost.
- This is a heightfield prototype, not per-grain physical simulation, caves, tunnels, or overhangs.

## Tests

```sh
npm run check
npm test
```

The suite covers movement, touch sprint, Blood adapter/WASM integration, and terrain excavation, settling, and save/load. The CI workflow compiles and tests the real Blood WebAssembly module. Browser automation and physical-device testing are separate checks; the latter still needs owner-device validation.
