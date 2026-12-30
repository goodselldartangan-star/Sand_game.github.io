# Multi-GPT Contribution Workflow

This repository is the shared source of truth. Work against `goodselldartangan-star/Sand_game.github.io`; do not create an unrelated local-only project or hand back a ZIP as the only updated deliverable.

## Start every task

1. Read `NEXT_GPT_HANDOFF.md`, `PROJECT_STATUS.md`, `TASK_BOARD.md`, `DECISIONS.md`, and `ARCHITECTURE.md`.
2. Inspect the latest `main` commit, tree, and GitHub Actions run before editing.
3. Select a task and mark it `IN PROGRESS`, naming the owner/session and intended files.
4. Prefer a focused branch and pull request for risky changes; never force-push.
5. Preserve uncommitted or concurrent contributor work. Do not overwrite a file without inspecting its latest GitHub version.

## File ownership boundaries

- `game/index.html`, `game/styles.css`: shell, UI, layout, and accessibility.
- `game/src/main.mjs`: browser host, input, camera, HUD, and save transport.
- `game/src/renderer.mjs`: canvas presentation only.
- `game/src/blood-core.mjs`: WebAssembly ABI adapter only; no duplicated gameplay rules.
- `game/blood/`: authoritative gameplay rules and Blood tests.
- `game/tests/`: adapter and compiled-WASM integration tests.
- `.github/workflows/`: pinned toolchain, build, CI, and deployment.
- `description/`: studies, decisions, task status, work log, and handoff.

## Definition of done

- Gameplay rules are implemented in Blood, not duplicated in JavaScript.
- Run `blood check`, `blood lint`, `blood test`, and the WebAssembly build with the pinned compiler.
- Run `npm run check` and `npm test` with `REQUIRE_BLOOD_WASM=1` after building the real WASM module.
- Verify desktop and touch controls; distinguish automated browser checks from physical-device tests.
- Update `PROJECT_STATUS.md`, `TASK_BOARD.md`, `WORK_LOG.md`, and `NEXT_GPT_HANDOFF.md`.
- Record exact commands, result, commit SHA, and limitations. Never claim a test or deployment that did not complete.

## Handoff format

- Task ID / status:
- Commit / branch:
- Changes:
- Files:
- Tests and evidence:
- Known limitations:
- Next task:
- Questions for the owner:
