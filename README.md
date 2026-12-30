# SAND REMOVE

A first-person-style sand-removal incremental browser game. Android remains the primary target, and desktop browsers are supported for development and play.

## Project layout

- `game/` — playable browser game, Blood gameplay core, tests, and generated WebAssembly output.
- `description/` — project direction, decisions, studies, task board, work log, and next-GPT handoff.
- `.github/workflows/` — automated Blood checks, tests, WebAssembly build, and GitHub Pages deployment.

## Play

The site entry point redirects to [`game/`](game/). When GitHub Actions and Pages are enabled, the deployed site is served from the repository's Pages URL. The workflow compiles the pinned Blood gameplay module before publishing; the WebAssembly binary is generated output, not hand-maintained source.

For local hosting after the Blood module has been built:

```sh
cd game
python3 -m http.server 8000
```

Then visit `http://localhost:8000/`.

## Language and engine boundary

**Blood 0.0.26 owns the gameplay rules**: collection, inventory limits, selling, cash, bag upgrades, shovel progression, and save-state normalization. Browser JavaScript is limited to the host adapter, rendering, input, UI, local save transport, and WebAssembly calls. The Blood source is in `game/blood/`; the ABI layout is documented in `game/README.md`.

Blood is pre-1.0 and may make breaking changes. Keep the toolchain pin deliberate and require Blood CI checks before merging upgrades.

## Start work / handoff

A new contributor should read, in order:

1. [`description/NEXT_GPT_HANDOFF.md`](description/NEXT_GPT_HANDOFF.md)
2. [`description/PROJECT_STATUS.md`](description/PROJECT_STATUS.md)
3. [`description/TASK_BOARD.md`](description/TASK_BOARD.md)
4. [`description/ARCHITECTURE.md`](description/ARCHITECTURE.md)
5. [`description/MULTI_GPT_WORKFLOW.md`](description/MULTI_GPT_WORKFLOW.md)

Current priority: verify the Blood CI build and Pages deployment, then test the desktop controls and Android Chrome on real devices, followed by terrain deformation experiments.
