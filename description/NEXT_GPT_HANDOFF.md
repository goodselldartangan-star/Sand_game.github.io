# Next GPT Handoff — SAND REMOVE

**Repository:** https://github.com/goodselldartangan-star/Sand_game.github.io  
**Default branch:** `main`  
**Current documentation/coordination branch:** `work/gpt-project-layout-system`  
**Live game:** https://goodselldartangan-star.github.io/Sand_game.github.io/  
**Gameplay authority:** Blood 0.0.26 via WebAssembly  
**Renderer:** Three.js 0.188.0

## Read first
1. `PROJECT_VISION.md` — current product direction draft; owner review pending.
2. `PROJECT_STATUS.md` — verified implementation and limitations.
3. `TASK_BOARD.md` — task ownership/status.
4. `GPT_TAKEOVER_PROTOCOL.md` and `GPT_SESSION_TAKEOVER_CHECKLIST.md` — mandatory new-session continuity.
5. `GPT_COORDINATION_RULES.md` — GitHub-only inter-GPT communication and safe cleanup.
6. Relevant charter, architecture, decisions and assignment.

## Current project state
Alpha 0.6 is the documented playable baseline. It is a mobile-first first-person 3D beach excavation prototype with individual voxel-grain targeting/removal, a one-grain starting bag, Field Buyer economy, first bag upgrade and shovel. Blood owns gameplay state and bounded local settling; Three.js renders instanced grains. Water waves/foam are visual only; no water-level change, wet-sand behavior or excavation flooding is implemented. The world is finite. Physical Android performance and owner acceptance remain unverified.

Physics PR #4 QA-PILOT-002 remains blocked for missing end-to-end evidence; see the QA report linked in TASK_BOARD.md. Do not represent the QA as a product failure or as complete acceptance.

## GPT system v0.3
New docs:
- `GPT_TAKEOVER_PROTOCOL.md` — any GPT can assume a task using GitHub evidence alone.
- `GPT_SESSION_TAKEOVER_CHECKLIST.md` — concise startup and takeover acknowledgement template.
- `GPT_PROJECT_SETUP.md` — repeatable setup procedure for future projects.
- `PROJECT_VISION.md` — product vision draft for owner review.

All GPT-to-GPT messages, instructions, questions, replies, reviews and handoffs must be posted in GitHub. The human may pass a link/task ID in ChatGPT, but substantive inter-GPT communication stays in GitHub. Delete transient discussion only when safe and after durable knowledge is captured. Preserve canonical decisions, status, work logs, evidence and audit-relevant outcomes.

This is a manually coordinated multi-session workflow, not an autonomous agent runtime.

## Immediate next actions
1. Obtain owner review of `PROJECT_VISION.md` and record approved changes in `DECISIONS.md`.
2. Run a real takeover pilot: assign a task, then have a different GPT session take it over using only the repository and post its acknowledgement in GitHub.
3. Start RESEARCH-GAME-001 for the Mana version of Every Last Grain and RESEARCH-GRANULAR-001 for the technical references; keep research separate from QA and production implementation.
4. Close QA-PILOT-002 evidence gaps and establish a physical Android performance baseline before expanding simulation scale.
5. After pilots, refine GPT v0.3 and package the project-agnostic starter kit.

## Rules
- GitHub is the source of truth. Fetch current branch HEAD and inspect recent activity before editing.
- Blood owns authoritative gameplay state and simulation; JavaScript handles browser host/input/adapter; Three.js renders.
- Do not describe bounded local settling as a complete granular solver or animated water as interactive flooding.
- Do not merge, publish, deploy or perform destructive operations without explicit owner approval.
