# Next GPT Handoff — Alpha 0.6

**Project:** SAND REMOVE  
**Repository:** https://github.com/goodselldartangan-star/Sand_game.github.io  
**Default branch:** `main`  
**Gameplay/simulation:** Blood 0.0.26  
**Renderer:** Three.js 0.188.0  
**Live website:** https://goodselldartangan-star.github.io/Sand_game.github.io/

## Owner's vision

Mobile-first first-person 3D beach excavation. Start with bare hands and exactly one grain of carry capacity; target individual grains; sell at a physical Field Buyer; use direct cash to buy larger bags/tools; permanently change sand terrain. Ocean/tides, underground digging, freely placeable buildings, contracts, automation, expanding beaches, and long-term prestige are part of the broader direction, but several remain future milestones.

## Current source milestone and proof

Alpha 0.6 is committed on `main`. GitHub Actions run [#52796286426](https://github.com/goodselldartangan-star/Sand_game.github.io/actions/runs/52796286426) passed:
- Blood 0.0.26 checks, tests, and WebAssembly build.
- Real compiled-WASM integration tests.
- Desktop and portrait Playwright/WebGL smoke tests with grain selection/removal.
- Buyer visibility safe margin and mobile HUD non-overlap.
- GitHub Pages deployment.

The run's `3d-browser-smoke-screenshots` artifact contains desktop-before-dig, desktop-after-dig, and mobile portrait screenshots. These were inspected after CI.

## Current playable loop

1. Start with bare hands, capacity 1.
2. Aim at an individual visible grain; DIG/F removes exactly one.
3. Full bag prevents another removal.
4. Walk to the compact Field Buyer and sell for $1 per grain.
5. First capacity upgrade costs $1 and changes bag 1 → 5.
6. Earn $5 and buy shovel; it removes up to two touching grains per action, constrained by bag space.

## Main files

- `game/blood/sand_core.blood` — inventory, economy, volume generation, exact grain removal, local settling, surface queries.
- `game/blood/sand_core_tests.blood`, `sand_world_tests.blood` — Blood tests.
- `game/src/blood-core.mjs` — WebAssembly ABI and volume memory adapter.
- `game/src/renderer3d.mjs` — Three.js beach, water, buyer, hands/tools, instanced particles, grain ray targeting.
- `game/src/world-config.mjs` — grid dimensions, cell scale, beach layout, spawn and buyer.
- `game/src/main.mjs` — browser host, movement, controls, save v6, shop, Blood calls.
- `game/tests/browser-smoke.mjs` — desktop/portrait WebGL smoke tests and layout checks.
- `.github/workflows/build-and-deploy.yml` — Blood build, WASM integration, browser smoke, Pages deployment.

## Explicit limits

- Grid is 128 × 40 × 240, 0.045 m/cell. This is enlarged gameplay-grain scale, not real mm sand.
- Local settling is bounded/approximate, not a full granular DEM solver.
- Water waves/foam animate but no tide-level change, wet-sand cohesion, flooding, or tide interaction exists yet.
- The world is finite; chunked expansion, underground tunnels/overhangs, and freely placeable facilities remain future work.
- No physical Android phone or owner computer acceptance has been done.

## First action for next GPT

Ask the owner to play the live version on their computer and physical Android phone. Record whether the station placement, first-person hands, sand scale, beach/ocean view, grain targeting, and mobile HUD feel right. Do not redo the already-green Blood/WASM work unless a change breaks it.

## Feedback to request

- Device/browser and phone model/Chrome version.
- Did the opening view look like a beach rather than a mound? Is the ocean/shoreline visible?
- Is the Field Buyer too big, too small, or in a good place? Can you see it without losing the sand target?
- Do the bare hands look right? Are the visible grains too big/too small?
- Does the reticle reliably target a grain? Is the exact one-grain first dig satisfying?
- Do mobile instructions/buttons avoid blocking cash/inventory? Are walking, looking and digging comfortable together?
- Any lag/stutter/heat/crash/save loss and reproducible steps.
- What should next be prioritized: more realistic sand avalanches, tides/wet sand, underground digging, or a contract?

## Rules

GitHub is the source of truth. Fetch latest main/tree/files before editing. Keep gameplay rules in Blood and visuals in Three.js/browser host. Do not describe approximate local settling as full physical sand simulation. Update status, task board, work log, architecture, and this handoff after meaningful changes.
