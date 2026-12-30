# SAND REMOVE — Alpha 0.4

A first-person 3D sand-removal incremental game. Blood 0.0.26 owns inventory, voxel occupancy, individual grain removal, and local grain settling through WebAssembly. Three.js renders the 3D scene and instanced grains.

## Play

https://goodselldartangan-star.github.io/Sand_game.github.io/

## Computer controls

- W / A / S / D or arrow keys — walk and strafe.
- Mouse — look around. Click the scene to capture the mouse; Esc releases it.
- Hold F or hold DIG — remove the grain under the crosshair.
- E or USE BUYER — open the Field Buyer when close.
- Shift — sprint.

## Phone and tablet controls

Use the left movement pad to walk, drag the 3D scene to look, hold DIG to remove grains, and hold SPRINT for faster movement. You can move, look, and dig with separate touch pointers. The controls follow mobile safe areas and viewport/orientation changes.

## Individual grain model

- The playable sand bank is a bounded 3D voxel volume. Each occupied cell is one individually addressable gameplay grain.
- The browser ray-marches from the camera crosshair to find an occupied cell. It passes that exact voxel coordinate to Blood.
- Bare hands remove one grain. The shovel can remove the selected grain and one touching neighbor, limited by remaining bag space.
- Blood updates inventory and voxel occupancy atomically, then runs a bounded gravity/diagonal-slide pass near the excavation.
- Three.js draws the occupied cells as instanced low-poly particles. The renderer does not own or invent game grains.
- The current prototype uses a 96 × 48 × 96 grid. It represents visible, enlarged gameplay grains rather than physically sized millimetre sand particles.

## Gameplay loop

1. Start with bare hands and bag capacity one.
2. Aim at a visible grain and remove it.
3. Return to the Field Buyer and sell for one credit per grain.
4. Buy a larger bag, then buy the $5 shovel.
5. Use the shovel to remove up to two touching grains per action.

## Saves

Save schema v4 stores the Blood voxel byte volume along with economy and player state. Alpha 0.2/0.3 saves retain their economy, but their 2D/heightfield terrain is replaced by a freshly generated 3D sand field because the earlier representation cannot be losslessly converted into individual 3D grains.

## Rendering dependency

The browser imports a pinned Three.js ES module (three@0.188.0) from jsDelivr through an import map. The gameplay and voxel simulation still load from the repository's Blood WebAssembly build.

## Tests

GitHub Actions run [#52679833588](https://github.com/goodselldartangan-star/Sand_game.github.io/actions/runs/52679517074) passed: 11 Blood tests, the pinned WebAssembly build, and 12 JavaScript/compiled-WASM tests. Physical laptop and Android testing remains required for frame rate, memory, heat, and touch feel.
