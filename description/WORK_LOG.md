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
