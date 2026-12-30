# Architecture — Alpha 0.2.1

## Layers
1. Browser shell — `game/index.html`, `game/styles.css`.
2. Browser host — `game/src/main.mjs`: input, camera, HUD, shop, persistence.
3. Movement math — `game/src/movement.mjs`: camera-relative WASD/arrows and analog touch-stick vectors.
4. Rendering — `game/src/renderer.mjs`: perspective beach view, continuous world-anchored ripples, shell/pebble details, and repeating beach markers.
5. Blood bridge — `game/src/blood-core.mjs`: WebAssembly ABI adapter.
6. Gameplay authority — `game/blood/sand_core.blood`: inventory, digging yield, sale, upgrades, shovel.

## Movement visibility

Player coordinates update in the world each frame. To make movement readable, terrain details are anchored to world coordinates and projected relative to the camera. Sand ripples, debris, and boundary flags therefore move through the view as the camera travels. The upper-right beach label also displays cumulative walked distance. The host adds a subtle walk bob without changing the Blood gameplay state.

## Performance

- Avoid one object per grain.
- Use bounded local render/detail ranges; deterministic hash-based detail placement avoids storing a mesh/object for every sand speck.
- Cap device pixel ratio and profile on real Android hardware.
- The present renderer is a visual prototype, not physical sand simulation.
