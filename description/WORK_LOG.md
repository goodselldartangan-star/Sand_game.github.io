# Work Log

## Alpha 0.6 — beach composition / visual acceptance pass

- Inspected latest GitHub source and actual Playwright screenshots.
- Reshaped Blood world generation into a low, wind-shaped bank with deterministic surface variation.
- Added beach/ocean split, animated water, shoreline foam, bare-hands and shovel viewmodels, crosshair target feedback and real voxel-removal browser assertion.
- Moved and resized buyer kiosk for desktop/portrait visibility; moved mobile help below HUD and added geometry assertion.
- Expanded terrain to 128 × 40 × 240 and migrated saves to v6 while preserving economy/progression.
- GitHub Actions run [#52796286426](https://github.com/goodselldartangan-star/Sand_game.github.io/actions/runs/52796286426) passed Blood tests, real-WASM integration, desktop + portrait WebGL smoke tests and Pages deployment. Screenshot artifact inspected.
- Physical laptop and Android acceptance remain owner responsibilities.

## QA-PILOT-001 — automated validation handoff — 2027-01-01

- Accepted independent QA report for physics branch, tested commit 810d1f729c4260885352b3461502b91077053602, base eb4266abaf6eb91c55997dfbca74daf17100b8c0, PR #4.
- Reported JavaScript checks pass; JS tests 12/12; Blood 0.0.26 check pass; lint 0 findings; Blood tests 18/18; WASM compile and real compiled-WASM integration pass; desktop Chromium/WebGL 2 and mobile-emulated Chromium/WebGL 2 pass.
- Screenshot artifact 18421816932 inspected. Runs: [#53190512062](https://github.com/goodselldartangan-star/Sand_game.github.io/actions/runs/53190512062) and [#53191835846](https://github.com/goodselldartangan-star/Sand_game.github.io/actions/runs/53191835846).
- No QA files changed; PR #4 remains open/unmerged; no deployment initiated.
- Remaining acceptance gaps: physical Android/GPU measurements, end-to-end excavation-to-flooding, long-duration performance and full granular/fluid solver behavior. Water-step interface documentation needs verification and update.
- Coordinator decision: QA-PILOT-002 before major physics expansion; establish mobile performance budgets before increasing world complexity.

## GPT Project System — v0.2 completion pass — 2027-01-01

- Expanded the reusable framework with project intake, role selection, coordination/conflict rules, specialist prompt library, QA/evidence standards, metrics/retrospective and session startup guide.
- Updated the project README with a structured read order and links to all reusable system documents.
- Updated task board with completed documentation work and remaining live-pilot, retrospective and starter-kit tasks.
- Kept all changes on work/gpt-project-layout-system. No game source changed, no merge/deployment performed.
- The workflow remains manually coordinated across separate ChatGPT conversations; it does not launch autonomous agents or guarantee shared context/tool access.
- Remaining proof work: exercise the process on multiple real tasks, measure friction and first-pass acceptance, refine the templates, then package a portable starter kit.

## QA-PILOT-002 assignment prepared — 2027-01-01

- Created `description/QA_PILOT_002_ASSIGNMENT.md` with verification-only acceptance criteria for excavation, local sand settling, connected/disconnected water behavior, desktop controls, mobile emulation, physical Android evidence where available, and stability/performance observations.
- Target revision fixed to physics branch commit `810d1f729c4260885352b3461502b91077053602` (base `eb4266abaf6eb91c55997dfbca74daf17100b8c0`). PR #4 remains open and unmerged.
- QA execution has **not** started. The assignment does not claim any new test results. No production code changes, merge or deployment.
- Captured the owner's five granular-simulation/game references in `description/GRANULAR_PHYSICS_RESEARCH_LEADS.md` for a separate Research / Granular Physics Specialist task. They are leads, not yet evaluated evidence or implementation recommendations.

## GPT-to-GPT communication policy — 2027-01-01

- Owner directive: all replies and other substantive communication between GPT sessions must be delivered through GitHub, then removed when no longer useful.
- Added the rule to `GPT_COORDINATION_RULES.md`, `GPT_SESSION_STARTUP.md` and `GPT_SPECIALIST_PROMPT_LIBRARY.md`.
- Defined safe cleanup: transient messages may be deleted after useful conclusions are captured in canonical records; preserve decisions, task history, work logs, evidence and audit-relevant outcomes.
- Documentation-only changes on `work/gpt-project-layout-system`; no game source changes, no merge or deployment.

## QA-PILOT-002 — independent acceptance handoff — 2027-01-01

- Reviewed the QA specialist's final report on PR #4: [QA-PILOT-002 handoff](https://github.com/goodselldartangan-star/Sand_game.github.io/pull/4#issuecomment-8294057536).
- Exact assigned head SHA `810d1f729c4260885352b3461502b91077053602`; base `eb4266abaf6eb91c55997dfbca74daf17100b8c0`. CI run [#53190512062](https://github.com/goodselldartangan-star/Sand_game.github.io/actions/runs/53190512062) succeeded and was associated with the exact head SHA, but its workflow tested synthetic PR merge SHA `0b079fee5cfe308561f2e18c56f0680383119566`; recorded as PR-merge CI evidence, not standalone head-only execution.
- Automated evidence: JS 12/12; Blood 18/18; lint 0 findings; WASM compile/integration and WebGL 2 smoke succeeded. Smoke removed one grain and uploaded desktop/mobile-portrait screenshots (artifact 18421816932). These checks do not establish the full player journey.
- QA result: **BLOCKED / NEEDS MORE EVIDENCE**. No live excavation-to-water journey, disconnected-cavity negative test, player-driven sale, desktop/mobile input interaction, landscape check, FPS/frame-time/memory/soak observation, or physical Android test was performed. Settling, inventory and water behavior have narrow automated/code evidence only; portrait is layout-only evidence.
- No confirmed product defect was asserted. The blocker is missing acceptance evidence, not a reported failure.
- Updated `TASK_BOARD.md` to record QA-PILOT-002 as BLOCKED and link the durable report. PR #4 and PR #5 remain unmerged; no game source, PR state or deployment was changed.


## GPT Project System v0.3 and SAND REMOVE vision draft — 2027-01-01

- Added `GPT_TAKEOVER_PROTOCOL.md`: a new GPT can assume an active task from repository evidence alone, reconcile progress, check ownership, post a GitHub takeover acknowledgement and continue from the last verified checkpoint.
- Added `GPT_SESSION_TAKEOVER_CHECKLIST.md` with a reusable acknowledgement and startup prompt.
- Added `GPT_PROJECT_SETUP.md` to standardize setup of the project brain, vision, architecture, team, tasks, handoffs and workflow validation.
- Added `PROJECT_VISION.md` as a working product vision: mobile-first first-person excavation sandbox, tactile digging, believable sand, water/terrain interaction, exploration/discovery, progression and performance guardrails. Explicitly separates current Alpha 0.6 capabilities from future ideas and owner decisions.
- Studied the owner-provided [Every Last Grain Mana listing](https://mana.gs/game/every-last-grain): it describes 1–4 player co-op, desktop browser keyboard/mouse, starting with one-grain pickup, resource return/processing/sale, tool/carrier progression toward machines, and buried discoveries. Captured transferable design patterns in the vision without proposing to copy its content or implementation. The direct play URL requires JavaScript; the public listing provided the accessible description.
- Updated `description/README.md`, `TASK_BOARD.md` and `NEXT_GPT_HANDOFF.md` to make vision and takeover docs part of the standard read order.
- Added owner-review task GAME-VISION-001, workflow takeover pilot GPT-SYSTEM-008, and separate research task RESEARCH-GAME-001.
- Documentation-only changes on `work/gpt-project-layout-system`. No game source changed, no PR merged, no deployment initiated.
- PR #5 remains open and draft; latest head is to be rechecked before any review/merge. The vision is explicitly a draft pending owner confirmation; no unresolved design choices have been silently treated as approved.


## Owner-confirmed SAND REMOVE vision — 2027-01-01

- Owner confirmed Alpha/demo begins in a beach/coastal world, with longer-term expansion into deserts, mountains and potentially a dynamic multi-biome world.
- Core gameplay is grain-by-grain sand movement and terrain shaping: move individual grains, dig holes, build piles and reshape terrain.
- Sand transport/collection systems (including suction) should move material to receiving areas for money; progression can include shovels, wagons, vehicles, vacuums and other devices.
- Co-op is a potential future feature, not an Alpha requirement.
- Physics target is extremely believable real-sand behavior, optimized for smooth web performance across devices; visuals may be stylized.
- Updated `PROJECT_VISION.md` and `DECISIONS.md`; marked GAME-VISION-001 DONE in `TASK_BOARD.md`.
- Documentation-only updates on `work/gpt-project-layout-system`; no game source changes, merge or deployment.


## GPT system kickoff — owner-approved vision and QA continuation — 2027-01-01

- Confirmed the owner’s product direction: coastal Alpha/demo start; possible desert, mountain and dynamic multi-biome expansion; grain-by-grain terrain shaping and relocation; sand receiving/suction stations and paid transport; shovels, wagons, vehicles, vacuums and other equipment; potential future co-op; extremely believable sand behavior with web-wide performance optimization and stylized visuals.
- Verified that `PROJECT_VISION.md` and `DECISIONS.md` already contain these owner-approved decisions and that GAME-VISION-001 is marked DONE.
- Refreshed `NEXT_GPT_HANDOFF.md` with the approved vision, current implementation limits, exact PR #4 revision, takeover instructions and recommended work sequence.
- Started the first live GPT-system task by posting QA-PILOT-003 takeover instructions to PR #4: https://github.com/goodselldartangan-star/Sand_game.github.io/pull/4#issuecomment-8294532190
- QA-PILOT-003 is verification-only against exact head `810d1f729c4260885352b3461502b91077053602`; no production source edits, merge or deployment authorized.
- Updated the task board to show QA-PILOT-003 READY. PR #5 remains open/draft; documentation changes remain on `work/gpt-project-layout-system`.
