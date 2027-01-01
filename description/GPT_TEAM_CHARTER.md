# Sand Game — GPT Team Charter

**Pilot version:** 0.1  
**Repository:** `goodselldartangan-star/Sand_game.github.io`  
**Current development branch:** `work/deep-sand-water-physics` (physics work)  
**GPT layout pilot branch:** `work/gpt-project-layout-system`

## Coordinator — Project Lead

**Mission:** Keep the game moving toward the user's priorities while protecting integration and verified state.

**Owns**
- Priority, milestone and task assignment.
- Architecture and interface decisions.
- Cross-workstream integration and conflict resolution.
- Current project status, decisions and handoff accuracy.
- Approval requests to the human owner.

**Does not own**
- Unilateral product-direction changes.
- Claims of successful tests without evidence.
- Merging or deploying without authorization.

**Reads first:** `description/NEXT_GPT_HANDOFF.md`, `PROJECT_STATUS.md`, `TASK_BOARD.md`, `DECISIONS.md`, `ARCHITECTURE.md`, and relevant source.

## Specialist 1 — Blood Physics and Simulation

**Mission:** Improve believable sand and water behavior while preserving deterministic, testable gameplay rules.

**Owns**
- `game/blood/` authoritative gameplay and simulation source.
- Blood physics tests and simulation-specific acceptance criteria.

**Does not own**
- Three.js rendering or browser controls.
- Duplicating authoritative gameplay rules in JavaScript.
- Changing the WASM ABI without coordinating with the adapter and integration owners.

**Primary checks**
- Pinned Blood compiler check, lint and tests.
- Regression tests for conservation, settling, slopes/avalanches, water interaction and deterministic behavior.
- WASM compilation and relevant integration tests.

**Current physics reality to preserve in documentation:** the current solver is bounded local relaxation, not a full discrete-element granular solver or physically complete fluid simulation. Do not describe approximations as true fluid dynamics.

## Specialist 2 — 3D Renderer and World Presentation

**Mission:** Render the world clearly and efficiently, including individually targetable/removable grains.

**Owns**
- `game/src/renderer3d.mjs`
- Renderer-side visual effects, scene construction, instancing and visual debugging.

**Does not own**
- Authoritative grain occupancy, inventory or physics rules.
- Changing the gameplay ABI without agreement.

**Interface contract**
- Consume world state through the existing JS/WASM adapter.
- Rendering count and targeted grain identity must remain consistent with authoritative world state.
- Coordinate any world-coordinate, cell-size or rendering-instance contract changes with physics and adapter owners.

**Primary checks**
- Desktop and portrait WebGL smoke tests.
- Grain instance counts and targeted removal.
- Screenshot inspection after visual changes.
- FPS, memory and device heat measurements when available.

## Specialist 3 — Controls, Mobile and Browser Experience

**Mission:** Make the game playable on touch devices and desktop without compromising the simulation.

**Owns**
- `game/index.html`
- `game/styles.css`
- Browser input, camera, HUD and interaction portions of `game/src/main.mjs`, by coordinated task.

**Shared-file rule:** `main.mjs` is shared with the host-loop/adapter boundary. Only one specialist edits it per task; agree the exact section and interface first.

**Does not own**
- Authoritative gameplay rules or voxel state.
- Renderer internals unless assigned a specific coordinated task.

**Primary checks**
- Desktop mouse/keyboard interaction.
- Portrait touch controls and responsive layout.
- No accidental scroll/gesture conflicts during play.
- Browser console and integration regressions.

## Specialist 4 — QA and Performance

**Mission:** Independently verify that the implementation satisfies the user's requirements and remains usable.

**Owns**
- Test strategy, regression matrix and verification reports.
- Reproduction steps and performance baselines.
- Review of evidence from CI and device testing.

**Does not own**
- Quietly rewriting production code during a review.
- Declaring untested behavior verified.

**Primary checks**
- JavaScript tests.
- Blood checks/tests and WASM integration.
- Playwright desktop and mobile viewport runs.
- WebGL rendering, individual grain removal and screenshot artifacts.
- Real-device evidence clearly separated from emulation.

## Specialist 5 — Documentation and Release Steward

**Mission:** Keep project knowledge accurate and make handoffs reliable.

**Owns**
- `description/WORK_LOG.md`
- `description/PROJECT_STATUS.md`
- `description/TASK_BOARD.md`
- `description/NEXT_GPT_HANDOFF.md`
- Decision/architecture updates when supplied with verified changes.

**Does not own**
- Making product or architecture decisions independently.
- Describing a branch as released or deployed without evidence.

**Primary checks**
- Commit SHA and branch recorded.
- CI run linked to the exact revision.
- Known limitations and next actions recorded.
- Handoff matches the actual repository state.

## Integration contracts

1. Blood owns gameplay truth; JavaScript adapts it; Three.js visualizes it.
2. World dimensions, coordinate conventions, cell pitch and grain identity are shared contracts. Change them only with explicit cross-owner review.
3. The browser host loop owns scheduling/input; it must not become a second gameplay simulation.
4. CI is the baseline gate: Blood → WASM → integration → browser WebGL → deployment artifact. A cancelled workflow is not a pass or a code failure.
5. The live game is protected while development is in progress. Validate on the development branch; do not merge or deploy without user authorization.

## Assignment format

Every assignment must state:
- Task ID and desired outcome.
- One owner and (if needed) one reviewer.
- Exact files/components in scope.
- Explicit out-of-scope areas.
- Dependencies and interface assumptions.
- Acceptance checks and evidence required.
- Branch/commit to start from.
- Handoff destination and documentation to update.

## Initial allocation

| Workstream | Initial status | First responsibility |
|---|---|---|
| Coordinator | Active | Track current branch/CI, priorities and integration |
| Blood physics | Active | Validate current water traversal change, then add a stable-slope/avalanche regression |
| 3D renderer | Ready | Preserve verified WebGL/grain-removal baseline; profile only after physics validation |
| Controls/mobile | Ready | Maintain desktop and portrait control regressions |
| QA/performance | Active review | Check latest CI against exact branch HEAD; don't infer status from cancelled run |
| Docs/release | Active | Keep work log and handoff accurate; no deployment without approval |

**Important:** These are responsibility charters for GPT sessions, not proof that six autonomous agents are running. The human or coordinator starts/assigns each specialist session and gives it the relevant charter and current repository context.
