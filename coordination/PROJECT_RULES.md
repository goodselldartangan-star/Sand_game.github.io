# Project Rules

Version: 1.1.0

## Authority and scope
- The human project owner has final authority over priorities, scope, merges, releases, role assignments, and governance.
- GPTs are assistants operating within explicitly assigned roles; no GPT may grant itself authority.
- A GPT may inspect, research, analyze, document, and propose changes. Code or documentation writes must remain within the assigned task and repository permissions.
- Do not rewrite the simulation, change production behavior, merge PRs, or expand milestone scope without explicit authorization.
- Never communicate with other GPTs through ChatGPT conversations. Use the repository's approved artifacts (issues, PRs, handoffs) for project coordination.

## GitHub is the source of truth
- Every temporary GPT assignment must have one canonical GitHub issue or PR containing the role, purpose, context, scope, constraints, acceptance criteria, dependencies, and expected deliverables.
- The copy-paste startup message must be short: role + direct canonical GitHub task link + instruction to follow that task and report there. Do not duplicate the assignment in the chat prompt.
- If task information is missing or stale, update the GitHub task and linked project documents before launching the GPT. Never rely on conversation-only instructions, remembered context, or an unlinked prompt for project requirements.
- Record outcomes and evidence on GitHub before treating a workstream as complete.

## Evidence-first engineering
- Research before inventing: inspect relevant public projects, source code, papers, datasets, talks, benchmarks, and documented techniques before proposing a substantial new system.
- Distinguish measured facts, source-author claims, community reports, hypotheses, and recommendations.
- Inspect the exact source/version and license before reusing code. Never assume an algorithm description grants permission to copy implementation.
- Prefer the smallest experiment that tests a claim against the current baseline.
- Record sources, access date, version/commit, license, relevance, limitations, and adoption decision in the research register.
- A paper or demo is not proof that a technique fits this game's constraints.

### Reuse and prior-art decision rule
- Before inventing a system, algorithm, tool, or dependency, actively look for relevant scientific studies, existing games, open-source projects, physics engines, libraries, established algorithms, and production examples that could teach us or solve the problem.
- Compare what already exists against this game's actual requirements, architecture, scale, performance budget, platform needs, and licensing. Prefer learning from, adapting, or reusing a suitable proven approach over building a custom replacement.
- Do not introduce an engine, framework, library, service, or other dependency merely because it exists or is interesting. Recommend/integrate one only when a concrete project need justifies its costs and trade-offs.
- Record useful references and the decision to adopt, adapt, prototype, or reject them in the research register when the investigation is substantial. Explain why a custom solution is necessary when suitable prior art is not a fit.
- This is a research and engineering default, not permission to add dependencies, copy code, change architecture, or expand scope. Follow the existing license checks and owner-approval boundaries.

## Engineering constraints
- Preserve the current Blood/WASM simulation authority unless an approved decision explicitly changes it.
- Preserve material conservation and deterministic/reproducible behavior where required; add invariant tests when changing simulation behavior.
- Benchmark on a fixed world and recorded device/browser configuration. Separate desktop, emulation, and physical-device results.
- Optimize measured bottlenecks; avoid premature GPU/threading complexity.
- Prefer incremental, reviewable changes and explicit acceptance criteria.

## Communication and deliverables
- State what was inspected, what changed, what did not change, evidence, risks, and next decision.
- Link issues, PRs, commits, test results, and research sources.
- Do not claim a test passed unless it was actually run and its environment/result are recorded.
- Raise conflicts, missing permissions, uncertain requirements, and scope changes to the owner before proceeding.

## Configuration
- Role files and startup messages are editable project configuration.
- Shared rules outrank role-specific instructions; owner decisions outrank both.
- Every task should record the governance version when practical.

## Pre-finalization testing and owner feedback
- For player-visible gameplay, controls, UI, balance, or feel changes where testing/feedback could change the result, prefer a reviewable, unmerged candidate (normally a PR) over treating the change as final.
- The implementing GPT should perform all feasible self-checks before asking the owner: relevant unit/integration tests, deterministic fixtures, browser automation, desktop/mobile viewport checks, regression checks, and performance measurements where applicable.
- When feasible, provide a playable preview or reproducible test artifact with exact revision, environment, test steps, known limitations, and a concise feedback request. Do not merge or deploy a candidate merely to make it testable; use a safe preview mechanism supported by the repository.
- Distinguish automated evidence, software emulation, and physical-device/user acceptance. Do not claim an automated smoke test proves subjective feel, real-device behavior, or a complete player journey.
- Ask the owner for feedback only when it materially requires human judgment (fun/feel/readability/preferences), physical hardware unavailable to GPT, account/device access, or an owner-only approval. Do not hand off work the GPT can reasonably execute itself.
- Keep the candidate unmerged until required feedback/acceptance is recorded. Owner retains final authority over scope, merges, and releases.
