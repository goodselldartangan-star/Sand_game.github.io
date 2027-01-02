# Next GPT Handoff — SAND REMOVE

**Repository:** https://github.com/goodselldartangan-star/Sand_game.github.io  
**Default branch:** `main`  
**Documentation / GPT-system branch:** `work/gpt-project-layout-system`  
**GPT-system PR:** https://github.com/goodselldartangan-star/Sand_game.github.io/pull/5  
**Physics PR:** https://github.com/goodselldartangan-star/Sand_game.github.io/pull/4  
**Live game:** https://goodselldartangan-star.github.io/Sand_game.github.io/game/  
**Gameplay authority:** Blood 0.0.26 via WebAssembly  
**Renderer:** Three.js 0.188.0

## Read first
1. `PROJECT_VISION.md` — owner-confirmed product direction.
2. `PROJECT_STATUS.md` — verified implementation and limitations.
3. `DECISIONS.md` — accepted product/technical decisions and open questions.
4. `TASK_BOARD.md` — task status and dependencies.
5. `GPT_TAKEOVER_PROTOCOL.md` and `GPT_SESSION_TAKEOVER_CHECKLIST.md` — mandatory takeover process.
6. `GPT_COORDINATION_RULES.md` — GitHub-only inter-GPT communication and safe cleanup.
7. Relevant architecture, assignment and specialist prompt.

## Owner-confirmed game vision
- Alpha and demos start in a beach/coastal environment. Deserts, mountains and potentially a dynamic multi-biome world are longer-term expansion directions.
- Every grain is intended to be individually meaningful and movable. Players can dig holes, build piles and reshape terrain grain by grain.
- Sand can be transported to receiving/collection areas, including suction systems, and converted into money/progression.
- Progression can include shovels, wagons, vehicles, vacuums and other sand-moving devices.
- Co-op is a potential future feature, not an Alpha requirement.
- Physics should be extremely believable and feel like real sand, optimized for smooth web performance across a broad range of devices. Visuals may be stylized.
- Performance may use adaptive/hybrid approximations if player-visible behavior remains convincingly realistic.

Canonical details and non-goals are in `PROJECT_VISION.md`. These are product goals, not claims that every feature exists today.

## Current implementation and verification
Alpha 0.6 is the documented playable baseline: first-person beach, individual voxel-grain targeting/removal, one-grain starting capacity, Field Buyer economy, first bag upgrade and shovel. Blood owns authoritative gameplay state and bounded local settling; Three.js renders instanced grains. The current world is finite. Water waves/foam on the baseline are visual only; no claim of wet-sand cohesion or fully featured fluid simulation is warranted. Physical Android performance remains unverified.

PR #4 is open and draft at head `810d1f729c4260885352b3461502b91077053602`, base `eb4266abaf6eb91c55997dfbca74daf17100b8c0`. QA-PILOT-002 is BLOCKED / NEEDS MORE EVIDENCE, not a confirmed product defect. Automated checks passed, but end-to-end player excavation-to-water, disconnected-cavity negative case, player-driven selling, full desktop/mobile interactions, landscape, sustained performance and physical Android evidence remain incomplete. See the QA report linked from `TASK_BOARD.md`. Do not merge or deploy.

PR #5 is the documentation/system branch and remains open/draft. Its changes are not merged into `main`.

## How to take over or start a task
1. Follow `GPT_SESSION_TAKEOVER_CHECKLIST.md` and `GPT_TAKEOVER_PROTOCOL.md`.
2. Read the task board, task assignment, canonical project docs and exact starting branch/commit.
3. Inspect current GitHub activity and confirm task ownership before changing files.
4. Post acknowledgement, questions, progress, reviews and handoffs in GitHub. Do not relay substantive GPT-to-GPT messages through ChatGPT.
5. Work only within the task boundary; provide exact commits, tests and evidence.
6. Update task status and durable project records. Do not merge, publish or deploy without explicit owner approval.

The workflow is manually coordinated across separate GPT sessions. It does not autonomously launch agents or guarantee shared context/tool access.

## Recommended immediate sequence
1. Resume independent QA on PR #4 from the exact assigned SHA and close the evidence gaps, without changing production code.
2. Establish a reproducible physical Android performance baseline and a desktop/emulation comparison; the owner must supply real-device access/evidence if no specialist has it.
3. Run a focused granular-physics investigation and choose a measurable first experiment for stable slopes, avalanches and material conservation.
4. Implement one bounded physics improvement with regression tests and before/after profiling.
5. Build the sand transport loop (pickup/carry/deposit/receiver/payment) as a separate vertical slice after the core grain-state contract is clear.

## Guardrails
- Blood owns authoritative gameplay state and simulation; JavaScript owns browser input/UI/adapter; Three.js renders state.
- Do not describe bounded local settling as a complete granular solver.
- Do not claim physical Android success from emulation.
- Keep research, QA and implementation tasks distinct.
- No merge, publish, deploy, destructive change or broad refactor without explicit owner approval.
