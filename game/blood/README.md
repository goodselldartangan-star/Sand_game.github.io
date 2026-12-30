# Blood gameplay module

`package.blood` pins Blood `0.0.26`. `sand_core.blood` is authoritative for inventory, collection yield, sale, capacity upgrades, shovel progression, and save-state bounds validation. `sand_core_tests.blood` contains deterministic gameplay tests.

The browser ABI is a flat `@repr(C)` `GameState` of five `u32` fields (20 bytes). The adapter reserves a page in exported WASM memory and passes its pointer to exported functions. Do not reorder fields or change widths without updating `game/src/blood-core.mjs` and the WASM integration test.

Run from this directory:

```sh
blood check
blood lint
blood test
blood build sand_core.main --target wasm32-unknown-unknown --emit cdylib -o ../wasm/sand_core.wasm
```

Blood is pre-1.0, so compiler upgrades must be deliberate. The GitHub Actions workflow follows the pinned manifest version. Do not describe the game as a Blood-powered runtime unless the compiled WASM integration test passes.
