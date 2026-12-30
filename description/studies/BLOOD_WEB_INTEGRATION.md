# Study: Blood + Browser / WebAssembly

## Current integration

Blood 0.0.26 is pinned in game/blood/package.blood. The browser build target is wasm32-unknown-unknown and sand_core.main compiles as a cdylib.

The economy ABI remains a flat @repr(C) GameState of five u32 fields (20 bytes). The browser adapter reserves a state record in exported linear memory. It also reserves a fixed voxel buffer and passes it to Blood as a mutable u8 slice; a Wasm slice crosses the C ABI as pointer plus length.

Blood is authoritative for inventory/economy, voxel generation, exact grain removal, local settling, grain count, and surface height. JavaScript reads the voxel bytes for Three.js rendering and passes the crosshair-selected grid coordinate to Blood.

## World exports

- sand_world_init: initialize an occupied 3D volume from dimensions and seed.
- sand_world_count: count occupied cells.
- sand_world_dig: atomically remove the selected grain(s) and update bag/removed counters.
- sand_world_settle: perform bounded local falling/diagonal slide.
- sand_world_surface_height: query the uppermost occupied layer for player footing.

Update package.blood ffi.symbols, the adapter required-export list, and compiled-WASM integration tests whenever an export changes.

## Reproducible build/check sequence

Run blood --version, blood check, blood lint, blood test, then build sand_core.main for wasm32-unknown-unknown with --emit cdylib. Run npm run check and REQUIRE_BLOOD_WASM=1 npm test in game.

## Verification rules

The adapter fake tests only test browser-side marshaling. Proof requires the pinned Blood build and passing tests against the actual compiled WebAssembly module.