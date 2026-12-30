# Architecture — Alpha 0.2

## Platform

Static browser game. Android touch is the primary target; desktop keyboard and mouse are first-class for development and play. GitHub Actions compiles the Blood module and publishes the static site through GitHub Pages.

## Layers

1. **Browser shell:** `game/index.html`, `game/styles.css`; responsive HUD, controls, and shop.
2. **Browser host:** `game/src/main.mjs`; frame loop, camera, movement, input, UI, save transport, and buyer interaction.
3. **Rendering:** `game/src/renderer.mjs`; canvas beach scene, buyer marker, and representative excavation visuals.
4. **Blood bridge:** `game/src/blood-core.mjs`; allocates an ABI state record and delegates transitions to WASM exports.
5. **Gameplay authority:** `game/blood/sand_core.blood`; inventory, dig yield, sale, cash, bag upgrades, shovel purchase, and save-bound validation.
6. **Tests/build:** `game/blood/sand_core_tests.blood`, `game/tests/`, and `.github/workflows/build-and-deploy.yml`.

## Blood/WebAssembly ABI

`GameState` is a flat `@repr(C)` struct containing five `u32` fields, in fixed order: `grains`, `capacity`, `cash`, `removed`, `tool_level`. The adapter writes these to a 20-byte memory record and passes its pointer to exported Blood functions. Returned values and state mutations are read back before the HUD is updated.

Keep the field order and integer widths synchronized across the Blood struct, `GAME_STATE_FIELDS`, and `blood-wasm.test.mjs`. No mutable globals are required in Blood; the host owns the storage buffer and Blood owns each rule transition.

## Desktop input model

- Keyboard: WASD / arrow movement, Shift sprint, hold F to dig, E to open nearby buyer.
- Mouse: pointer lock for relative look on desktop; Escape releases; drag-look is the fallback.
- Touch: virtual movement pad, drag-look, and hold DIG.
- Canvas can receive focus for keyboard input. Controls in the shop remain normal accessible buttons.

## Performance principles

- Do not create one scene object per inventory grain.
- Keep gameplay quantities exact in Blood; visuals are representative.
- Keep canvas pixel ratio capped and tune it on real Android hardware.
- Use local/chunked sand simulation only after terrain experiments and real-device profiling.

## Explicit limitations

The canvas scene is still a lightweight first-person-style perspective rendering, not a full 3D engine or physically accurate granular simulation. Browser JavaScript is the presentation/input/save host, not the source of gameplay economy decisions. A green GitHub Actions Blood build and real WASM integration test are the acceptance gate before calling this a verified Blood runtime.
