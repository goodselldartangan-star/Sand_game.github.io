# SAND REMOVE

A first-person-style sand-removal incremental browser game. Android touch is the primary target, and desktop browsers are supported for development and play.

## Play

**GitHub Pages:** https://goodselldartangan-star.github.io/Sand_game.github.io/

The site is built by GitHub Actions. The workflow compiles the pinned Blood gameplay module, runs the real WebAssembly integration test, and only then publishes the static website.

## Project layout

- `game/` — playable browser game, authoritative Blood gameplay source, tests, and generated WebAssembly output.
- `description/` — project direction, decisions, studies, task board, work log, and next-GPT handoff.
- `.github/workflows/` — automated Blood checks, build, integration tests, and Pages deployment.

## Local run

The extracted Alpha 0.2 project folder includes a copy of the genuine Blood-built `game/wasm/sand_core.wasm` from the successful GitHub Actions build. With a local static server:

```sh
cd game
python3 -m http.server 8000
```

Then visit `http://localhost:8000/`.

## Language and engine boundary

**Blood 0.0.26 owns gameplay rules**: collection, inventory limits, selling, cash, bag upgrades, shovel progression, and save-state validation. Browser JavaScript is the presentation/input host: rendering, camera, controls, local saves, and the WebAssembly adapter.

The Blood source is in `game/blood/`. The 20-byte WASM ABI is documented in `game/README.md`. The real Blood compile and integration test passed in GitHub Actions run [#1](https://github.com/goodselldartangan-star/Sand_game.github.io/actions/runs/52666239180).

## Start work / handoff

A new contributor should read, in order:

1. [`description/NEXT_GPT_HANDOFF.md`](description/NEXT_GPT_HANDOFF.md)
2. [`description/PROJECT_STATUS.md`](description/PROJECT_STATUS.md)
3. [`description/TASK_BOARD.md`](description/TASK_BOARD.md)
4. [`description/ARCHITECTURE.md`](description/ARCHITECTURE.md)
5. [`description/MULTI_GPT_WORKFLOW.md`](description/MULTI_GPT_WORKFLOW.md)

Current priority: get the owner's real computer and Android acceptance feedback, then compare heightfield, sparse-voxel, and hybrid terrain approaches before selecting a long-term terrain model.
