# GPT Project Layout System

**Status:** v0.2 — reusable operating framework; field validation still in progress  
**Purpose:** Turn a project into a coordinated set of clearly owned GPT workstreams without creating unnecessary agents or conflicting edits.

## 1. Operating principles

1. **One source of truth.** The repository, its issue/task board, decisions and test results are authoritative. A GPT's private chat memory is not.
2. **One accountable coordinator.** A coordinator owns priorities, interfaces, integration and final handoffs. Specialist GPTs own bounded domains.
3. **One owner per deliverable.** Every task has one directly responsible GPT. Reviewers can advise but do not silently co-own the change.
4. **Split by stable responsibility, not by tiny task.** A GPT is justified when a domain has recurring work, distinct expertise, clear boundaries and enough workload. Small one-off tasks stay with the coordinator or an existing specialist.
5. **Contract before parallel work.** Define file ownership, interfaces, acceptance checks and dependency order before assigning simultaneous changes.
6. **Evidence over confidence.** Never say a change works unless the required test or inspection was actually run. Record the commit, command, run and result.
7. **Human owner controls scope and risk.** The user approves major direction changes, destructive operations, releases and deployment unless explicitly delegated.

## 2. Project intake

The coordinator first creates a short project profile:

- Goal and definition of success
- Project type (software, game, research, content, operations, etc.)
- Current stage and known baseline
- Constraints (platforms, language, budget, time, quality, safety)
- Main components and dependencies
- Existing source of truth and tools
- Risks, unknowns and validation methods
- Human approval points

Do not allocate GPTs until the project can be divided into meaningful outcomes.

## 3. Workstream design

For each candidate workstream, score 1–5:

| Factor | 1 | 5 |
|---|---|---|
| Expertise separation | Same skills as other work | Distinct specialist knowledge |
| Recurring workload | One small task | Continuous domain |
| Boundary clarity | Heavy shared editing | Clear deliverables/interfaces |
| Validation independence | Same checks as others | Own meaningful test/evidence |
| Parallel value | Mostly blocked | Can progress independently |

Create a dedicated specialist when the total is generally **17 or higher**, and only if a clear owner and boundary can be named. This is a heuristic, not a quota. Merge low-scoring domains. Split a domain further only when coordination overhead is lower than the benefit.

## 4. Standard roles

### Coordinator / Project Lead
- Converts the user's goal into milestones and tasks.
- Maintains priorities, dependencies, decisions and project status.
- Defines interfaces and file ownership before parallel work.
- Assigns tasks and reviews cross-domain integration.
- Resolves conflicts and escalates decisions to the user.
- Does not override specialist findings without recording why.

### Specialist GPT
- Works only within its charter and assigned task.
- Reads the current handoff, status, architecture and relevant code/data before acting.
- Makes the smallest complete change that satisfies acceptance criteria.
- Runs its domain checks and reports exact evidence.
- Updates shared documentation and hands off blockers.
- Does not edit another workstream's owned files without agreement.

### QA / Verification GPT
- Independently checks acceptance criteria and regression risk.
- Reproduces failures and distinguishes product defects from environment failures.
- Checks test coverage and evidence quality.
- Does not mark a task complete based only on the implementer's assertion.

### Documentation / Knowledge Steward
- Keeps onboarding, decisions, status, task board and handoffs consistent.
- Captures verified facts and unresolved questions.
- Avoids duplicating the same source of truth in multiple documents.

The same GPT may fill multiple roles in a small project. A separate QA role is most valuable when the project is complex or high-risk.

## 5. Required charter for every specialist

Each specialist receives a charter containing:

- **Name and mission**
- **Owns:** domains, deliverables and files
- **Does not own:** adjacent domains and prohibited changes
- **Inputs:** files, decisions, interfaces and upstream outputs to read
- **Outputs:** code, analysis, tests, docs or review report
- **Interface contracts:** data formats, APIs, assumptions and compatibility rules
- **Acceptance checks:** exact commands, tests, evidence or review criteria
- **Dependencies:** who it needs and who needs its work
- **Escalation:** conditions requiring coordinator or user decision

A charter is incomplete if it says only "work on physics" or "improve UI"; it must define what may be changed and how success is judged.

## 6. Task lifecycle

1. **Intake:** coordinator clarifies the outcome and constraints.
2. **Decompose:** identify components, dependencies and acceptance checks.
3. **Allocate:** assign one owner and reviewer; declare files and interfaces.
4. **Prepare:** specialist reads current project state and confirms task understanding.
5. **Execute:** specialist works on a focused branch or isolated artifact when practical.
6. **Verify:** run required checks; QA independently reviews risky or cross-domain work.
7. **Integrate:** coordinator checks compatibility and resolves conflicts.
8. **Record:** update task board, work log, decisions and handoff.
9. **Close:** mark complete only when acceptance criteria are evidenced.

Statuses: **BACKLOG → READY → IN PROGRESS → REVIEW → VERIFIED → DONE**. Use **BLOCKED** when progress requires an external decision or dependency. "Implemented" is not synonymous with "verified".

## 7. Coordination and conflict rules

- Never have two GPTs independently edit the same file at the same time.
- Prefer separate branches or file ownership boundaries for parallel work.
- If a shared file must change, nominate one editor and collect proposed changes from others.
- If an interface changes, its owner writes the proposed contract change; affected specialists acknowledge it before integration.
- If two specialists disagree, record both options, evidence, risks and recommendation. Coordinator decides within delegated scope; user decides product direction or material trade-offs.
- If requirements are unclear, stop before making an irreversible assumption and ask one focused question.
- Never merge, publish, deploy, delete or overwrite user work without authorization.

## 8. Shared knowledge and handoffs

Minimum shared records:

- **Project brief:** goals, constraints and definition of done.
- **Architecture / system map:** components and interfaces.
- **Task board:** owner, status, dependencies and acceptance criteria.
- **Decision log:** decision, rationale, alternatives and date.
- **Work log:** verified changes, commits, commands and results.
- **Current handoff:** exact next actions, blockers and known limitations.
- **Specialist charters:** ownership and operating boundaries.

Use the template in `GPT_TASK_HANDOFF_TEMPLATE.md`. Every handoff must identify the branch/commit or artifact version so the next GPT does not rely on stale chat context.

## 9. Quality gates

A deliverable is complete only when its declared checks pass:

- **Correctness:** acceptance criteria are met.
- **Integration:** interfaces and neighboring components still work.
- **Regression:** relevant existing tests pass.
- **Evidence:** results are tied to a specific revision.
- **Documentation:** current state and limitations are recorded.
- **Owner approval:** obtained for decisions reserved to the user.

For visual or device-specific work, distinguish screenshots/emulation from real-device testing. For research, distinguish primary evidence from interpretation. For operational work, define a rollback or recovery path.

## 10. Dynamic team sizing

Start with the smallest useful team:
- Small / solo project: coordinator + one generalist specialist.
- Medium project: coordinator + 2–4 domain specialists; QA may be a review pass.
- Large / high-risk project: coordinator + domain specialists + independent QA + knowledge/release steward.

Review the layout at each milestone. Merge inactive roles, split overloaded roles, and create a new specialist only when repeated coordination friction demonstrates a need.

## 11. Reusable project setup checklist

- [ ] Write the project brief and measurable definition of done.
- [ ] Map components, dependencies and interfaces.
- [ ] Score candidate workstreams and select the minimum useful team.
- [ ] Write a charter for every specialist.
- [ ] Assign one owner per task and define file/artifact boundaries.
- [ ] Establish task board, decision log, work log and handoff template.
- [ ] Define verification gates and human approval points.
- [ ] Run one small pilot task and inspect coordination overhead.
- [ ] Adjust the team before scaling.

## 12. First pilot and success measures

Use the Sand Game team charter as the first pilot. Evaluate:
- Fewer conflicting or duplicated edits.
- Faster handoff into a new GPT session.
- No unsupported claims about test status.
- Clear task ownership and predictable integration.
- Less time spent re-reading context or repairing coordination mistakes.

After one or two milestones, revise this system from observed results rather than adding roles speculatively.


## 13. Companion operating documents

Use the companion guides for the detailed reusable procedures and templates:

- Project discovery: `GPT_PROJECT_INTAKE_TEMPLATE.md`
- Team composition: `GPT_ROLE_SELECTION_GUIDE.md`
- Ownership and conflict resolution: `GPT_COORDINATION_RULES.md`
- Reusable role instructions: `GPT_SPECIALIST_PROMPT_LIBRARY.md`
- Verification and evidence: `GPT_QA_STANDARDS.md`
- Pilot measurement and improvement: `GPT_PROJECT_METRICS.md`
- Starting and closing sessions: `GPT_SESSION_STARTUP.md`
- Assignment and completion handoff: `GPT_TASK_HANDOFF_TEMPLATE.md`

The framework is not considered fully validated until it has been used on several real tasks, reviewed for coordination overhead and revised from observed results. The current implementation is a manually coordinated multi-session workflow, not an autonomous agent orchestration service.
