# SAND REMOVE

A first-person sand-removal incremental simulator for Android browsers.

## Project layout
- `game/` — the playable browser demo and game code.
- `description/` — project directions, design decisions, studies, task lists, status, and multi-GPT coordination.

## Play the demo
Open [game/index.html](game/index.html), or enable GitHub Pages with the repository root as the site source. For local testing, run:

```sh
cd game
python3 -m http.server 8000
```

Then open `http://localhost:8000/`. Mobile installation requires the game to be hosted over HTTPS.

## Important implementation status
The first playable demo currently runs its gameplay logic in browser JavaScript. A matching Blood core source is included under `game/blood/`, but **it is not yet compiler-verified, emitted as WebAssembly, or connected to the browser**. The next priority is to pin a Blood toolchain version and complete that integration. Do not describe this alpha as a finished Blood-powered runtime.

Before contributing, read [description/README.md](description/README.md), [the status report](description/PROJECT_STATUS.md), [the task board](description/TASK_BOARD.md), and [the multi-GPT workflow](description/MULTI_GPT_WORKFLOW.md).
