# Study: Blood + Browser / WebAssembly

## Current integration design

Blood `0.0.26` is pinned in `game/blood/package.blood`. The intended browser build target is `wasm32-unknown-unknown`; `sand_core.main` is compiled as a `cdylib`. The gameplay module has no host imports.

The exported `GameState` is a flat `@repr(C)` record:

| Offset | Field | Type |
|---:|---|---|
| 0 | `grains` | `u32` |
| 4 | `capacity` | `u32` |
| 8 | `cash` | `u32` |
| 12 | `removed` | `u32` |
| 16 | `tool_level` | `u32` |

The browser adapter reserves a fresh page in exported WASM memory and passes the record pointer to Blood functions. After each call it reads the record back. Keep this field order synchronized in `src/blood-core.mjs` and `tests/blood-wasm.test.mjs`.

## Reproducible build/check sequence

```sh
cd game/blood
blood --version
blood check
blood lint
blood test
blood build sand_core.main --target wasm32-unknown-unknown --emit cdylib -o ../wasm/sand_core.wasm
cd ..
REQUIRE_BLOOD_WASM=1 npm test
```

GitHub Actions installs the version pinned in the manifest, installs `lld` for `wasm-ld`, runs checks/tests, compiles the module, and tests the real compiled exports before Pages deployment.

## Verification rules

- A JavaScript adapter test double only tests browser-side marshaling; it is not proof that Blood compiles.
- Local browser smoke tests used a temporary mocked ABI for UI/controls/economy-flow verification; it is not the production runtime.
- Only a green Blood build plus passing `blood-wasm.test.mjs` proves the compiled Blood module is connected.
- After Pages publishes, verify the deployed network request for `game/wasm/sand_core.wasm`.

## References

- https://github.com/anomalyco/blood
- https://github.com/anomalyco/blood/blob/v0.0.26/docs/guide/ffi.md
- https://github.com/anomalyco/blood/blob/v0.0.26/docs/guide/packages.md
- https://github.com/anomalyco/blood/blob/v0.0.26/skills/blood/SKILL.md
