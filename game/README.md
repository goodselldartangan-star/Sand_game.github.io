# SAND REMOVE — Alpha 0.5

A first-person beach sand-removal incremental game. Blood 0.0.26 owns inventory, voxel occupancy, individual grain removal, and local settling through WebAssembly. Three.js renders the 3D environment, ocean, shoreline, and instanced sand.

## Play

https://goodselldartangan-star.github.io/Sand_game.github.io/

## Computer controls

- W / A / S / D or arrow keys — walk and strafe.
- Mouse — look around. Click the scene to capture the mouse; Esc releases it.
- Hold F or hold DIG — remove the individual grain under the crosshair.
- E or USE BUYER — open the Field Buyer when close.
- Shift — sprint.

## Phone and tablet controls

Use the left movement pad to walk, drag the 3D scene to look, hold DIG to remove grains, and hold SPRINT for faster movement. Movement, look, dig, and sprint use independent touch pointers. Controls follow safe areas and viewport/orientation changes.

## What's new in Alpha 0.5

- Textured beach, visible wet-sand strip, ocean plane, foamy shoreline and sky gradient.
- First-person bare hand visible at spawn. A collected grain appears in the hand; the shovel appears after purchase.
- Field Buyer moved away from the starting position. The first objective is to dig, then travel to sell.
- More irregular, slightly smaller grain particles with accurate mobile ray targeting.
- Active voxel test section expanded to 144 × 64 × 216 cells (6.48 m × 9.72 m × 2.88 m at 4.5 cm/cell).
- Save schema v5 preserves Alpha 0.4 economy while regenerating its smaller voxel volume.
- Singular/plural grammar fixed for one-grain UI.
- Renderer updates only the local excavation/settling neighborhood after a scoop instead of rebuilding the whole beach.

## Individual-grain model

Each occupied cell in the Blood-owned voxel volume is one individually addressable gameplay grain. The browser ray-marches from the crosshair to choose a cell and sends its exact coordinate to Blood. Bare hands remove one grain; the shovel can remove the selected grain plus one touching neighbor when bag space allows. Blood changes inventory and occupancy and runs a bounded local gravity/diagonal-slide pass. Three.js renders only grains exposed to at least one empty six-axis neighbor through one instanced mesh. Blood still stores every occupied cell; interior grains enter the GPU render list as their neighbors are removed or settle away.

The current 4.5 cm cells are enlarged macro-grains for mobile selection, not literal 1–2 mm sand. The active world is a finite test section; chunked expansion, deeper excavation outside this volume, complete granular contact physics, and tide-driven water interaction remain future work. The decorative beach plane outside the voxel section is not yet destructible.

## Saves

Save schema v5 stores the Blood voxel byte volume plus economy and player state. Alpha 0.4 schema-v4 saves retain economy, but their smaller terrain is regenerated at the new dimensions. Older 2D saves also retain economy and start a newly generated 3D volume.

## Rendering dependency

The browser imports pinned Three.js 0.188.0 from jsDelivr through an import map. Gameplay and voxel simulation load from the repository's Blood WebAssembly build.

## Tests

GitHub Actions runs JavaScript tests, Blood checks/tests, the real Blood-to-WASM build, compiled-WASM integration, and a Playwright WebGL desktop/mobile visual smoke test. Physical laptop and Android testing remains necessary for real FPS, memory, heat, orientation, and touch feel.
