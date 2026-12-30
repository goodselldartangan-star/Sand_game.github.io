# Multi-GPT Contribution Workflow

GitHub repository `goodselldartangan-star/Sand_game.github.io` is the shared source of truth.

## Start every task

1. Read `NEXT_GPT_HANDOFF.md`, `PROJECT_STATUS.md`, `TASK_BOARD.md`, `DECISIONS.md`, and `ARCHITECTURE.md`.
2. Inspect latest `main` commit/tree and GitHub Actions run before editing.
3. Claim one task, mark it IN PROGRESS, and list files/acceptance checks.
4. Use focused branches/PRs for riskier work. Never force-push or overwrite concurrent work.

## File ownership

- `game/index.html`, `game/styles.css`: responsive shell and HUD.
- `game/src/main.mjs`: browser input, camera, UI, save transport, host loop.
- `game/src/renderer3d.mjs`: Three.js scene, water, kiosk, hand/tool viewmodels, instanced grain rendering and ray targeting.
- `game/src/world-config.mjs`: terrain dimensions, cell pitch, spawn, buyer and shoreline.
- `game/src/blood-core.mjs`: JS/WASM ABI adapter only; do not add duplicate gameplay rules.
- `game/blood/`: authoritative gameplay, voxel state, grain removal and settling.
- `game/tests/`: compiled-WASM adapter/integration and browser smoke tests.
- `.github/workflows/`: pinned compiler, tests, WebAssembly build, browser verification and Pages deploy.
- `description/`: decision log, studies, task board and handoff.

## Definition of done

- Gameplay rule changes occur in Blood, not duplicated in browser JS.
- Run Blood check/lint/tests and compile to WASM.
- Run Node tests against the real compiled module with `REQUIRE_BLOOD_WASM=1`.
- Run desktop and portrait browser tests; inspect screenshot artifacts after visual changes.
- Distinguish emulated viewports from actual phone/desktop testing.
- Update PROJECT_STATUS, TASK_BOARD, WORK_LOG, ARCHITECTURE, DECISIONS and NEXT_GPT_HANDOFF.
- Record exact CI run and current limits.

## Handoff format

- Task ID / status:
- Commit / branch:
- Changes and files:
- CI run / screenshot evidence:
- Physical-device evidence:
- Known limitations:
- Next task:
- Questions for owner:
