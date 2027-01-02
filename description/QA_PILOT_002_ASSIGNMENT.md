# QA-PILOT-002 — Excavation, water and mobile acceptance

## Assignment
- **Owner:** QA / Verification Specialist (independent session)
- **Status:** READY — assignment prepared; execution not yet started
- **Project:** SAND REMOVE
- **Target branch:** `work/deep-sand-water-physics`
- **Target commit:** `810d1f729c4260885352b3461502b91077053602`
- **Base commit:** `eb4266abaf6eb91c55997dfbca74daf17100b8c0`
- **Related change:** [PR #4](https://github.com/goodselldartangan-star/Sand_game.github.io/pull/4)
- **Repository:** [goodselldartangan-star/Sand_game.github.io](https://github.com/goodselldartangan-star/Sand_game.github.io)

This is a verification-only assignment. Do not edit production code, change interfaces, merge, publish or deploy. If a defect is found, document a minimal reproduction and evidence; create a separate implementation task rather than fixing it.

## Required reading
Read the current versions of:
- `description/GPT_PROJECT_LAYOUT_SYSTEM.md`
- `description/GPT_TEAM_CHARTER.md`
- `description/GPT_COORDINATION_RULES.md`
- `description/GPT_QA_STANDARDS.md`
- `description/GPT_SPECIALIST_PROMPT_LIBRARY.md`
- `description/GPT_TASK_HANDOFF_TEMPLATE.md`
- `description/TASK_BOARD.md`
- `description/ARCHITECTURE.md`
- `description/DECISIONS.md`

The repository at the exact target commit is the source of truth. Verify the target SHA before testing; if it has changed, stop and request a revised assignment.

## Goal
Determine whether the physics branch supports a coherent player journey from digging into sand through local settling and water entering/filling an excavation, while preserving desktop and touch interaction.

## Acceptance criteria

### A. Excavation and sand response
- [ ] A player can target and remove grains at shallow and deeper locations.
- [ ] Excavation produces a visible, persistent hole of meaningful depth.
- [ ] Nearby unsupported sand settles into the excavation without obvious loss, duplication, or unstable oscillation.
- [ ] Repeated digging produces understandable tool-shaped or tool-adjacent excavation behavior.
- [ ] Inventory changes match the number of grains actually collected; full inventory blocks further collection as intended.
- [ ] Selling/inventory interactions remain usable after excavation.

### B. Water behavior
- [ ] Water enters the excavation when its connectivity and water-table conditions require it.
- [ ] Water visibly occupies the expected empty cells and remains distinguishable from sand.
- [ ] Water does not count as collectible sand or alter sand inventory/economy incorrectly.
- [ ] Disconnected cavities remain dry if the implemented model requires a connection to the sea.
- [ ] Sand and water do not occupy the same cell or visibly overwrite each other.
- [ ] Repeated excavation near the shoreline does not produce obvious leaks, disappearing water, or broken terrain state.

Do not assume this first-pass model includes pressure-driven flow, tides, erosion, wet-sand cohesion or a full fluid/DEM solver. Record those as out of scope unless the tested code demonstrably implements them.

### C. Controls and presentation
- [ ] Desktop keyboard/mouse movement, look, dig and interaction remain functional during/after excavation.
- [ ] Mobile-emulated touch movement, drag-look, hold-to-dig and simultaneous controls remain usable.
- [ ] Portrait and landscape layouts keep essential HUD and controls visible and non-overlapping.
- [ ] Water and excavated terrain render correctly at representative camera distances.

### D. Stability and performance observations
- [ ] No uncaught browser errors or repeatable simulation/render failures during the test journey.
- [ ] Record frame-time/FPS observations and memory/resource information where the environment exposes them.
- [ ] Run a sustained interaction/soak observation where practical; state duration and limitations.
- [ ] Physical Android results must be reported separately from desktop and emulation. Never infer physical-device success from emulation.

## Test procedure
1. Confirm branch, exact commit and clean test environment.
2. Inspect the relevant code, test setup and existing CI coverage before running tests.
3. Run applicable static/unit/integration checks and inspect the exact workflow jobs, logs and artifacts.
4. Launch the exact revision in a browser-capable environment.
5. Record a reproducible sequence: start state, dig location/depth, number or duration of digs, observed settling, water connectivity, inventory and sale behavior.
6. Repeat for a disconnected cavity and a shoreline-connected excavation if the world layout permits.
7. Repeat core controls in desktop and mobile emulation, including simultaneous touch controls and both orientations.
8. Attempt physical Android Chrome testing only if a real device is available. If not, mark it NOT RUN and explain the blocker.
9. Capture screenshots/video/logs or traces for both passing and failing behavior.
10. Report each criterion as PASS, FAIL, BLOCKED, SKIPPED, NOT RUN or NOT APPLICABLE. Include E0–E4 evidence level and do not generalize beyond the tested environment.

## Required handoff
Use the completion format in `GPT_SPECIALIST_PROMPT_LIBRARY.md` and include:
- Exact tested branch, commit and base.
- Environment: OS, browser/version, viewport/resolution, input method, orientation, GPU/WebGL details where available.
- Exact steps and observed outcomes for excavation-to-water scenarios.
- Test commands, test totals, workflow run/job IDs and artifact links.
- FPS/frame-time samples, duration and memory observations where available.
- Physical device results separately from emulation.
- Failures with minimal reproduction steps and severity; untested criteria and blockers.
- Whether PR #4 is ready for owner review, needs changes, or needs more evidence. This is a recommendation only; do not merge it.

## Important limits
- Do not change game source or existing QA evidence.
- Do not claim full granular/fluid realism from this acceptance pass.
- Do not treat screenshots alone as proof of interaction correctness.
- Do not merge PR #4 or PR #5, and do not deploy.
