# SAND REMOVE — live Alpha 0.6 / candidate Alpha 0.8

A first-person 3D sand-removal incremental browser game. Blood 0.0.26 owns gameplay and the discrete-grain simulation through WebAssembly; Three.js renders the scene.

## Play

https://goodselldartangan-star.github.io/Sand_game.github.io/

For local hosting after a Blood build:

```sh
cd game
python3 -m http.server 8000
```

Open `http://localhost:8000/`. The game uses the generated `wasm/sand_core.wasm` file and the pinned Three.js browser import map.

## Computer controls

- **W / A / S / D** or **arrow keys** — walk and strafe.
- **Mouse** — look around. Click the scene to capture the mouse; **Esc** releases it.
- **Hold F** or hold **DIG** — remove the grain under the crosshair.
- **E** or **USE BUYER** — open the Field Buyer when close.
- **Shift** — sprint.

## Phone and tablet controls

Use the left pad to walk, drag the 3D scene to look, hold DIG to remove grains, and hold SPRINT for faster movement. Controls use separate touch pointers so walking, looking, and digging can be combined. The mobile help hint is placed below the inventory/cash HUD to avoid overlap.

## World and grain model

- Blood owns a 128 × 40 × 240 `u8` occupancy volume (1,228,800 cells). One occupied cell is one exact gameplay grain.
- Each cell is 0.045 m across. This intentionally enlarged scale makes individual grains visible/selectable; it is not literal beach-sand particle size.
- The first-person camera ray-marches to an occupied grain under the crosshair. Blood receives that voxel coordinate and performs the removal/inventory transaction.
- Bare hands remove exactly one grain. The shovel can remove a selected grain plus one touching neighbour, limited by remaining bag space.
- Blood runs a bounded local gravity/diagonal-slide settling pass near excavation. This is a discrete-grain prototype, not a full discrete-element physics solver.
- Three.js renders the occupied cells using an instanced mesh rather than one scene object per grain.
- The opening scene includes a beach bank, visible ocean/shoreline foam, animated water waves, first-person bare hands, and a compact Field Buyer kiosk just off the main crosshair.

## Gameplay loop

1. Start with bare hands and bag capacity exactly one.
2. Aim at an individual visible grain and remove it.
3. Return to the Field Buyer and sell for one credit per grain.
4. Buy the first bag upgrade: capacity 1 → 5.
5. Earn $5 and buy the shovel, which removes up to two grains per action.

## Saves

Save schema v6 stores the Blood voxel bytes plus economy/player state. Alpha v5/v4 and older saves preserve money, inventory, upgrades, and removed-grain totals, but regenerate a new voxel volume when the world dimensions/terrain representation changes.

## Tests

The current successful GitHub Actions run is [#52796286426](https://github.com/goodselldartangan-star/Sand_game.github.io/actions/runs/52796286426). It passed Blood checks/tests, WebAssembly build/integration, and desktop plus portrait WebGL smoke tests using the genuine Blood-built module. The visual checks cover the shoreline, hands, buyer framing, HUD layout, crosshair grain targeting, and individual grain removal.

## Important limitations

- Ocean waves and foam animate, but there is no changing tide level or wet-sand simulation yet.
- The voxel volume is finite, not an expanding/chunked beach. Underground tunnels/overhangs and freely placeable buildings are not complete gameplay features yet.
- Local settling is bounded and approximate. Full realistic granular physics is still a research/profiling task.
- No physical Android phone or owner computer acceptance test has been completed. Chromium emulation is not a substitute for real-device FPS, memory, heat, and touch testing.


## Current unmerged candidate — Alpha 0.8

Draft PR #4 adds deeper excavation terrain, a sloped transition toward the ocean, improved bounded sand settling, and sea-connected water infiltration. Four corrective QA items passed exact-head CI [#53236871688](https://github.com/goodselldartangan-star/Sand_game.github.io/actions/runs/53236871688). The owner can play the local candidate from draft PR #15's [preview artifact](https://github.com/goodselldartangan-star/Sand_game.github.io/actions/runs/53241486039/artifacts/18442861976). It is not live or merged.

Sand displacing water is intentionally deferred to separate issue #16 after the owner playtest. Water is not solid footing or a dig target. The current candidate does not claim buoyancy, swimming, or drag.
