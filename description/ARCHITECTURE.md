# Architecture — live Alpha 0.6 / candidate Alpha 0.8

## Layers

1. **Browser shell:** `game/index.html`, `game/styles.css`; responsive HUD, desktop instructions, touch pad, dig/sprint controls, buyer panel.
2. **Browser host:** `game/src/main.mjs`; camera/player state, keyboard/mouse/touch input, ray target polling, HUD, shop, save transport.
3. **World configuration:** `game/src/world-config.mjs`; 128 × 40 × 240 grid, cell scale, spawn, buyer, shoreline.
4. **3D renderer:** `game/src/renderer3d.mjs`; Three.js scene, sky/lighting, ocean, foam, buyer model, hand/tool viewmodel, instanced grains, crosshair ray-march.
5. **Movement helpers:** `game/src/movement.mjs`; camera-relative movement, sprint and collision/surface adjustment.
6. **Blood bridge:** `game/src/blood-core.mjs`; WASM ABI, state record, and Blood-owned voxel volume in linear memory.
7. **Simulation authority:** `game/blood/sand_core.blood`; inventory/economy, voxel generation, exact removal, local settling and surface queries.

## Grain world

- Grid: 128 × 40 × 240 `u8` cells (1,228,800 bytes). One means one gameplay grain exists; zero means empty.
- Cell pitch: 0.045 m. This scale is enlarged for readability and phone targeting, not literal microscopic sand.
- The camera ray-marches from the center reticle to an occupied cell. The selected integer coordinate is sent to Blood.
- Blood removes the selected grain, updates the bag atomically, and runs a bounded local falling/diagonal-slide pass. The shovel can remove a touching neighbour when bag space remains.
- Three.js uses instanced rendering; it does not create or simulate authoritative grains itself.

## Beach composition

- The spawn is on open beach, looking toward a low wind-shaped bank and ocean.
- The animated water/foam provides a shoreline cue; it does not yet change water level or wet-sand physics.
- The Field Buyer is a compact kiosk placed off the crosshair line and must remain inside the desktop/portrait safe view.
- Bare hands appear at startup; the shovel replaces the right-hand tool after purchase.

## Inputs

- Desktop: WASD/arrows, pointer-lock mouse-look with Esc release, F dig, E buyer, Shift sprint.
- Touch: movement pad, drag-look, hold DIG, hold SPRINT, separate pointers for simultaneous controls.
- Mobile help instructions are below the stats HUD to avoid covering inventory/cash.

## Saves

Schema v6 stores the voxel byte volume plus economy/player state. Earlier schemas retain player progression but regenerate a new voxel volume if dimensions/terrain representation differ.

## Performance boundaries

- One instanced mesh renders the grain set; do not add one scene object per grain.
- Keep local settling bounded to a small neighbourhood near excavation.
- Coarse-pointer mode caps pixel ratio to control mobile fill cost.
- The volume is finite; chunk streaming is a later task.
- Physical Android frame-rate, memory, and thermal measurements are still required.


## Alpha 0.8 candidate (unmerged PR #4)

The candidate on `work/deep-sand-water-physics` adds a deeper sand bed, sloped beach-to-ocean transition, wider bounded settling, and an explicit water material in sea-connected empty cells. The renderer distinguishes sand and water; sand-only targeting and water-excluded footing are covered by corrective tests. This remains an unmerged candidate, not the live architecture.

Owner sequencing decision: sand displacing water is a separate required physics milestone in [issue #16](../issues/16), after owner playtest. Current PR #4 settling still treats water as a barrier. Do not infer that water displacement, buoyancy, swimming, or fluid drag are implemented.
