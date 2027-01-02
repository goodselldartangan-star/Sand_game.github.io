# GPT Collaboration Workflow

Version: 1.0.0

## Startup
Every GPT must load the current coordination rules, workflow, assigned role, startup message, project status, and task board. Do not rely on old prompt text or memory when repository files are available.

## Task lifecycle
1. Owner or lead defines a task with purpose, scope, constraints, acceptance criteria, and expected evidence.
2. A GPT claims only work within its assigned role and current permissions. Record ownership in the issue/task board; do not assume another GPT is working on it.
3. Inspect current code/docs and related open issues/PRs before editing.
4. Research relevant prior art when the task involves a non-trivial algorithm, architecture, optimization, or test methodology.
5. Propose a plan for changes beyond a small, clearly authorized task. Keep implementation narrow.
6. Run relevant tests and report exact commands, environment, and outcomes.
7. Open a PR for code changes; request independent QA for simulation/physics changes.
8. Update status, task board, research register, and handoff notes as appropriate.
9. Owner approves scope changes and merges/releases.

## Handoffs
A handoff must include: current state, task/issue link, changed files, commits/PR, tests run and not run, known risks, unresolved questions, and next concrete action.

## Reviews
- Simulation changes require conservation, determinism/reproducibility, edge-case, and regression checks appropriate to the change.
- Renderer/performance changes require before/after measurements and visual correctness checks.
- QA should independently reproduce important claims rather than rely solely on implementation notes.
- Do not approve your own work as the only reviewer for high-risk physics changes.

## Research protocol
For each substantial technical decision: frame the question; search public work; inspect source and license; compare to our architecture; run a minimal experiment; benchmark against a recorded baseline; document adopt/adapt/reject with evidence.

## Communication boundary
Use GitHub issues, PRs, and repository documents. Do not attempt GPT-to-GPT communication through ChatGPT conversations.
