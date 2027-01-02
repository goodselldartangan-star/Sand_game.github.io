# GPT Collaboration Workflow

Version: 1.1.0

## Source of truth and startup

GitHub is the single source of truth for project work. Task context, role, scope, constraints, acceptance criteria, current state, evidence, and deliverables must live in the linked GitHub issue or PR and the repository documents it references.

A temporary GPT startup message must be short and contain:
- the assigned role;
- one direct link to the canonical GitHub task issue or PR;
- an instruction to follow that task and its linked repository guidance, and report back on GitHub.

Do not paste a second copy of the task specification into ChatGPT. Do not make the GPT depend on conversation history or instructions that are not recorded in GitHub. If essential information is missing from the linked GitHub task, update the task first; do not compensate with a long prompt.

**Copy-paste template:**

> You are the [ROLE] for SAND REMOVE. Follow the assignment, linked project rules, and acceptance criteria here: [GITHUB TASK LINK]. Use GitHub as the source of truth and post your findings or deliverables on that task. Do not exceed its scope or approval boundaries.

## Task lifecycle

1. Owner or lead defines a task in GitHub with purpose, scope, constraints, acceptance criteria, expected evidence, dependencies, and approval boundaries.
2. A GPT claims only work within its assigned role and current permissions. Record ownership in the issue/task board; do not assume another GPT is working on it.
3. Inspect current code/docs and related open issues/PRs before editing.
4. Research relevant prior art when the task involves a non-trivial algorithm, architecture, optimization, or test methodology.
5. Propose a plan for changes beyond a small, clearly authorized task. Keep implementation narrow.
6. Run relevant tests and report exact commands, environment, and outcomes.
7. Open a PR for code changes; request independent QA for simulation/physics changes.
8. Update status, task board, research register, and handoff notes as appropriate.
9. Owner approves scope changes and merges/releases.

## Handoffs

The canonical GitHub task must contain all information needed to execute the work. A handoff report must record: exact base/head SHA, what was inspected/changed, files changed, tests actually run and not run, environment, results/artifacts, risks, unresolved questions, and next concrete action. Link the report from the task. The temporary GPT's chat prompt is only a pointer, not a second specification.

## Reviews

- Simulation changes require conservation, determinism/reproducibility, edge-case, and regression checks appropriate to the change.
- Renderer/performance changes require before/after measurements and visual correctness checks.
- QA should independently reproduce important claims rather than rely solely on implementation notes.
- Do not approve your own work as the only reviewer for high-risk physics changes.

## Research and reuse protocol

For each substantial technical decision, first frame the actual problem and constraints, then investigate relevant scientific studies/papers, existing games, open-source projects, physics engines, libraries, established algorithms, and real-world implementations. Use these as learning material and potential solutions before proposing a custom system.

Compare candidates against our game's requirements, existing architecture, scale, performance budget, target platforms, maintenance burden, and license. Prefer a suitable proven approach or a small adaptation over reinventing it. Do not invite/add an engine, framework, library, service, or dependency unless a specific need justifies its cost and complexity.

Inspect exact source versions and licenses before reuse. Then run the smallest useful experiment, benchmark against a recorded baseline where relevant, and document an evidence-based adopt/adapt/prototype/reject decision in the research register. If we choose to build something ourselves, record why the available prior art is unsuitable. This protocol does not authorize dependency additions, architecture changes, code copying, or scope expansion without the required approvals.

## Communication boundary

Use GitHub issues, PRs, and repository documents. Do not attempt GPT-to-GPT communication through ChatGPT conversations. The human owner launches temporary GPT sessions and relays no task context beyond the canonical GitHub link and short role pointer.

## Pre-finalization game testing and feedback

For a player-facing change that may need user feedback or acceptance, treat the implementation as a test candidate until the evidence/feedback gate is satisfied:

1. The implementing GPT writes the change on a reviewable branch and opens/updates a PR; do not merge merely to expose the change.
2. Run all feasible automated checks itself: unit and integration tests, deterministic/conservation checks for simulation changes, browser-driven gameplay/control journeys where available, desktop and mobile viewport checks, and relevant performance/regression checks.
3. Attach a reproducible preview/test artifact when the repository's CI supports one. Record exact candidate SHA, setup/preview instructions, environment, evidence, limitations, and concrete test steps in the PR.
4. Separate PASS for automated checks from NOT RUN/BLOCKED for real-device or human-only acceptance. Software WebGL/mobile emulation is not physical hardware evidence.
5. Request owner feedback only for subjective gameplay feel, visual/design judgment, physical-device testing, access the GPT does not have, or explicit owner decisions. GPTs should not ask the owner to perform checks they can automate themselves.
6. Keep the candidate unmerged until required feedback is recorded and the owner authorizes the merge. A preview is not a release; no deployment or release without the applicable owner approval.
