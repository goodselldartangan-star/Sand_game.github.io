# Study: Blood + Browser / WebAssembly

## Findings
- Blood has a wasm32 target and native/browser integration paths.
- The experimental `anomalyco/blood-web` project documents zero-import WebAssembly islands and WebGL2 adapter support.
- The browser framework is early / experimental; pin a specific Blood release and framework commit before relying on it.

## Recommended sequence
1. Install and pin a compiler version in CI.
2. Run `blood check`, `blood lint`, and `blood test` on the Blood core.
3. Add tests for capacity one, exactly-one collection, full bag rejection, selling, and upgrades.
4. Compile a tiny WASM spike and validate exports/ABI.
5. Connect a small browser adapter with explicit numeric types and error handling.
6. Only then move the authoritative gameplay rules out of JavaScript.
7. Verify on real Android Chrome.

## Current status
The source module is a draft. No Blood compiler run or WASM build is claimed.
References: https://github.com/anomalyco/blood and https://github.com/anomalyco/blood-web
