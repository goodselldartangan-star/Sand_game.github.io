# Next GPT Handoff — Alpha 0.5

**Project:** SAND REMOVE  
**Repository:** https://github.com/goodselldartangan-star/Sand_game.github.io  
**Default branch:** `main`  
**Working branch:** `work/vision-alignment-alpha-0-5`  
**Base commit:** `1e9331460586f9a16418af1bddfef073c7f72190`  
**Gameplay:** Blood 0.0.26 WebAssembly  
**Renderer:** Three.js 0.188.0  
**Live baseline:** https://goodselldartangan-star.github.io/Sand_game.github.io/

## Owner's vision

A first-person beach game where the player starts with bare hands and can carry exactly one grain. The player aims at individual grains, removes them, sells sand at a physical buyer, and buys better equipment. Terrain should deform and sand should move/settle. Ocean/tides, underground digging, buried discoveries, expanding beach, placeable operations, and endless progression are long-term goals. Android is primary; desktop must also be comfortable. Keep NPCs out for now.

## Alpha 0.5 changes

- Textured beach, visible ocean, wet-sand strip, shoreline foam, and sky gradient.
- First-person bare hand; collected grain appears in hand; shovel appears after purchase.
- Buyer station moved away from spawn, requiring a walk to sell.
- Smaller and more irregular grain particles.
- Active voxel section expanded to 144 × 64 × 216 cells: 6.48 m × 9.72 m × 2.88 m at 4.5 cm/cell.
- Save schema v5 preserves Alpha 0.4 economy/progression while regenerating its old smaller terrain.
- Singular/plural grain labels.
- Renderer submits only exposed surface grains; the full voxel occupancy stays in Blood.
- Renderer syncs radius 8 around each scoop to cover the radius-6 settle sweep plus one-cell movement.
- Browser smoke verifies beach, shoreline, hand/grain feedback, buyer distance, progression, local sync and mobile layout.

## Key files

- `game/blood/sand_core.blood` — authoritative economy and voxel world/simulation.
- `game/blood/package.blood` — Blood pin and exported FFI allowlist.
- `game/src/blood-core.mjs` — WebAssembly bridge and volume memory.
- `game/src/renderer3d.mjs` — beach/ocean/shoreline, first-person hand/tool, instanced grains, local sync, crosshair targeting.
- `game/src/main.mjs` — controls, first-person camera, save v5, buyer and dig loop.
- `game/src/world-config.mjs` — active test section size.
- `game/tests/browser-smoke.mjs` — Playwright desktop/mobile visual and progression checks.

## Important boundaries

Only surface-exposed grains are submitted to Three.js; interior grains remain in Blood and become visible when exposed. The active voxel area is finite. The decorative beach outside it is not destructible yet. Cells are 4.5 cm macro-grains, not natural 1–2 mm sand. Local settling is a bounded gravity/slide prototype, not a full granular contact solver. Water/foam are visual; tide-driven sand interaction is not implemented yet. Do not claim unlimited digging, deep underground world streaming, or physical tides are already done.

## First action for the next GPT

Inspect the Alpha 0.5 branch Actions run. Fix any Blood/Node/WebGL browser failures, inspect the uploaded screenshots, and confirm all visual assertions before merge. Then merge to main and verify Pages deploys the new site.

## Owner acceptance request after deployment

Ask the owner to test desktop and Android and report:
- device/browser;
- whether the beach/ocean/hand now matches the intended first-person feel;
- whether the buyer is visible but far enough from spawn;
- whether individual grain aiming/removal is clear and satisfying;
- whether the held grain and shovel are visible;
- whether the pile settles convincingly after removal;
- FPS/stutter, memory, heat, and mobile multi-touch issues;
- what should come next: larger/chunked beach, improved collapse, or tides/wet sand.

## Rules

- GitHub is the source of truth; fetch latest branch/tree before editing.
- Blood owns gameplay state and voxel mutation; do not duplicate rules in JS.
- Keep ABI/FFI exports and tests synchronized.
- Update status, task board, work log, and this handoff each milestone.
- Distinguish CI-emulated mobile from physical Android device testing.
