# Study: Blood + Browser / WebAssembly

## Current integration design

Blood `0.0.26` is pinned in `game/blood/package.blood`. The browser build target is `wasm32-unknown-unknown`; `sand_core.main` is compiled as a `cdylib`. The gameplay module has no host imports.

The exported `GameState` is a flat `@repr(C)` record:

| Offset | Field | Type |
|---:|---|---|
| 0 | `grains` | `u32` |
| 4 | `capacity` | `u32` |
| 8 | `cash` | `u32` |
| 12 | `removed` | `u32` |
| 16 | `tool_level` | `u32` |

The browser adapter reserves a fresh page in exported WASM memory and passes the record pointer to Blood functions. After each call it reads the record back. Keep this field order synchronized in `src/blood-core.mjs` and `tests/blood-wasm.test.mjs`.

The package manifest explicitly declares all public WebAssembly export symbols in its `ffi: Ffi { symbols: [...] }` list. Update that allowlist when adding/removing an export.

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

GitHub Actions installs the version pinned in the manifest, installs `lld` for `wasm-ld`, runs checks/tests, compiles the module, tests the real compiled exports, and deploys the Pages site.

## Verified result

GitHub Actions run [#1](https://github.com/goodselldartangan-star/Sand_game.github.io/actions/runs/52666239180) succeeded. The Pages artifact contained `game/wasm/sand_core.wasm` (3,273 bytes). The real module passed the integration suite and was also smoke-tested in Chromium for desktop and touch-emulated mobile play.

## Verification rules

- The adapter test double only tests browser-side marshaling; it is not proof of Blood compilation.
- The accepted runtime proof is the Blood CI build plus passing `blood-wasm.test.mjs`.
- A browser smoke test against the compiled module checks the browser/WASM connection; it does not replace physical Android testing.
- After changes to ABI exports or struct layout, update the `ffi` allowlist, JS field list, tests, and this document together.
