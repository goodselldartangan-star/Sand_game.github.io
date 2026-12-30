# Multi-GPT Contribution Workflow

This repository is shared work. Treat each GPT as a contributor, not as the sole owner.

## Start every task
1. Read `README.md`, `PROJECT_STATUS.md`, `TASK_BOARD.md`, `DECISIONS.md`, and `ARCHITECTURE.md`.
2. Select one task and mark it `IN PROGRESS`, naming the owner/session and intended files.
3. Check recent commits and existing edits before changing files.
4. Work in a focused branch such as `gpt/blood-wasm-core` or `gpt/android-controls`. Do not force-push.

## File ownership boundaries
- `game/index.html`: browser shell, bootstrap, UI and presentation integration.
- `game/src/` (when extracted from the full Alpha bundle): gameplay core and rendering modules.
- `game/blood/`: Blood-owned simulation/economy core. Do not duplicate game rules in JS once WASM is authoritative.
- `game/tests/`: regression and integration tests.
- `description/`: studies, decisions, plans, status, and handoffs.

If another contributor is editing the same files, coordinate first. Prefer small commits and additive changes. Never silently overwrite another contributor's work.

## Definition of done
- Acceptance criteria are met.
- Relevant tests and checks were run; record exact commands and outcomes.
- No claim is made for an unrun Blood build, Android device test, or browser test.
- Update `PROJECT_STATUS.md`, `TASK_BOARD.md`, and `WORK_LOG.md`.
- Add a handoff with files changed, known risks, and the next actionable task.

## Handoff format
- Task ID / status:
- Changes:
- Files:
- Tests and evidence:
- Known limitations:
- Next task:
