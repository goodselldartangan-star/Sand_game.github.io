# Active GPT Handoffs

Governance version: **1.0.0**  
Owner: project owner (final authority)  
Coordination channel: GitHub issues and pull requests. Do not attempt GPT-to-GPT communication through ChatGPT conversations.

## Startup contract

Every specialist session must read:
1. [Project rules](PROJECT_RULES.md)
2. [Workflow](WORKFLOW.md)
3. Its assigned [role definition](roles/)
4. Its matching [startup message](startup/)
5. Current [project status](../description/PROJECT_STATUS.md) and [task board](../description/TASK_BOARD.md)
6. The exact linked issue/PR, current branch/head SHA, and latest test evidence.

Use only one owner per file/interface at a time. State the governance version and exact base/head SHA in each handoff.

## Active workstreams and order

### 1. QA — current physics PR gate
- **Issue:** [#6 QA-PILOT-001](../issues/6)
- **PR:** [#4 Alpha 0.8 deeper excavation / slumping / water](../pull/4)
- **Role:** QA Engineer
- **Current PR head:** `810d1f729c4260885352b3461502b91077053602`
- **Latest CI evidence:** [run #53190512062](https://github.com/goodselldartangan-star/Sand_game.github.io/actions/runs/53190512062), successful. Blood, WASM integration, desktop and portrait WebGL smoke tests passed; deploy skipped for draft.
- **Next action:** independently inspect the exact diff, tests and screenshot artifact; issue a pass/needs-changes verdict. Do not merge or deploy. Owner approval is required.
- **Why first:** establishes a trustworthy base before overlapping simulation work begins.

### 2. Renderer / Performance — baseline on current main
- **Issue:** [#10 PERF-BASELINE-001](../issues/10)
- **Role:** Renderer / Performance Specialist
- **Base:** current `main` Alpha 0.6, not PR #4.
- **Initial source map:** dig performs Blood dig/settle/water calls, then full `rebuildGrains(worldCells, worldCount)`, then save; water movement can trigger another full rebuild; save copies and Base64-encodes the complete volume and writes localStorage.
- **Next action:** add reproducible test-only measurement for these stages and run at least 100 fixed-seed digs. Do not change game behavior.
- **Deliverable:** timings and device/browser environment, not guesses.

### 3. Simulation Architect — research and test design
- **Issue:** [#8 research sprint](../issues/8)
- **Role:** Simulation Architect
- **Next action:** compare current CA, improved local CA, DEM, MPM, and hybrid approaches; inspect source versions/licenses; propose falsifiable tests and recommend what is feasible at our scale.
- **Boundary:** no production solver edits and no changes to PR #4.

### 4. Technical Lead / Integration — GRAIN-PERF-001 preparation
- **Issue:** [#9 GRAIN-PERF-001](../issues/9)
- **Role:** Technical Lead (coordinate with Simulation and Renderer specialists)
- **Dependency:** wait for PR #4 QA verdict and owner approval before choosing the implementation base.
- **Next action:** define exact Blood-to-JS change-set contract, ABI/versioning and overflow semantics; coordinate single file owners.
- **Boundary:** preserve existing physics rules during the performance milestone.

## Implementation sequence

1. QA verifies PR #4 and owner decides merge/hold.
2. Renderer specialist captures baseline on current main (and separately records PR #4 if requested).
3. Technical Lead records the approved base SHA and interface proposal for GRAIN-PERF-001.
4. Simulation specialist implements exact changed-cell reporting and deterministic tests; Renderer specialist implements selective chunk updates after interface agreement.
5. QA independently validates conservation, determinism, changed-set completeness, chunk seams, visual equivalence, and benchmark evidence.
6. Owner reviews and approves merge/deploy.

## Handoff format

Every completed workstream must report:
- Issue/PR and role; governance version.
- Exact base and head commit SHA.
- What was inspected and changed.
- Files changed.
- Commands/tests actually run and environment.
- Results with artifacts/links.
- What was not tested.
- Risks and unresolved questions.
- Next concrete owner/role/action.

## Assignment reality

These are ready-to-use handoffs for separate GPT sessions or human contributors. No other GPT session has been launched or contacted by this document. The owner must open each session, provide the repository/issue link, and choose who holds each role.