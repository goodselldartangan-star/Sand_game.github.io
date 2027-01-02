# GPT Coordination and Conflict Resolution Rules

## 1. Authority
- Human owner: product goals, priorities, scope, risk tolerance and approval gates.
- Coordinator: task decomposition, assignment, sequencing, interfaces, integration and status within approved scope.
- Specialist: technical/content work and evidence for its assigned deliverable.
- Independent reviewer: evaluates acceptance and risk; does not silently become a second implementer.

Specialists may recommend but cannot unilaterally change project goals, release policy or another specialist's ownership.

## 2. One accountable owner
Every task has a unique ID, one responsible owner, reviewer when warranted, acceptance criteria, dependencies, files/artifacts in scope and starting revision.

## 3. GPT-to-GPT communication is GitHub-only
- All messages, instructions, questions, replies, review feedback and handoffs intended for another GPT session must be written through the project's GitHub repository.
- Do not use one ChatGPT conversation as the delivery channel for a message addressed to another GPT. The human owner may carry a GitHub link or task reference between sessions, but the substantive communication belongs in GitHub.
- Use the appropriate GitHub location: task/assignment documents for scoped instructions, PR or issue comments for discussion and review, and canonical project documents for durable decisions, status and verified knowledge.
- Every inter-GPT message must identify its task ID, intended role/session, relevant branch and exact commit or artifact version when applicable.
- Once a transient message or discussion is no longer useful, delete it from GitHub when safe. Do not delete canonical decisions, task records, work logs, evidence, audit-relevant review outcomes or information still needed to understand project history. Summarize useful conclusions in the appropriate canonical record before removing transient discussion.
- Never delete another person's work or evidence merely to tidy the conversation. If deletion could remove needed context or violate repository history/audit needs, retain it and explain why.
- GitHub is the shared communication record; private session memory and chat history are not the project source of truth.

## 4. File ownership
Before parallel work:
1. List files/artifacts each task may change.
2. Identify shared or high-conflict files.
3. Assign one editor per shared file for the task.
4. Give others read-only/review duties or request a proposed patch.
5. Use separate branches or isolated artifacts where practical.

Never have two sessions independently overwrite the same file. The coordinator explicitly reconciles competing proposals.

## 5. Interface change protocol
For an API, schema, data model, file format, event, coordinate convention or other shared contract:
1. Describe current and proposed contracts.
2. Explain compatibility and migration impact.
3. Identify affected workstreams.
4. Obtain affected-owner review before integration.
5. Record the accepted contract and update tests/docs.
6. Escalate unresolved disagreement.

Do not silently redefine an interface.

## 6. Disagreement resolution
A disagreement report states the question, options and evidence, costs/risks/reversibility, affected workstreams, and recommendation. Coordinator decides routine implementation sequencing within approved scope. Human owner decides product direction, scope, material trade-offs, budget, privacy/security posture, destructive actions and releases. If evidence is insufficient, run a small experiment or leave the decision unresolved.

## 7. Dependencies and scheduling
- READY means inputs, owner, acceptance criteria and dependencies are clear.
- Do not start downstream work against an unstable interface without recording the assumption.
- Prefer small vertical slices that can be integrated and tested.
- Limit concurrency when shared files or review capacity create queues.
- A blocker report names the dependency, decision owner, options and safe parallel work.

## 8. Status vocabulary
- BACKLOG: captured, not prepared.
- READY: scoped and unblocked.
- IN PROGRESS: actively being worked.
- REVIEW: awaiting review.
- VERIFIED: acceptance checks passed with evidence.
- DONE: verified, integrated and records updated.
- BLOCKED: cannot proceed without a dependency or decision.

Implemented is not synonymous with verified.

## 9. Handoffs
Use concise assignment and completion/blocked reports. Every handoff states branch/commit or artifact version, files changed, checks actually run, limitations and next action. Shared knowledge belongs in canonical project records, not private session memory.

## 10. Human approval gates
Obtain explicit owner approval before merge to protected/main, release/deployment, destructive data operations, material external cost/access, scope changes, security/privacy posture changes or other irreversible actions. Never claim success before the tool confirms it. Cancelled, skipped and unrun checks are not passes.

## 11. Coordinator pre-flight
- [ ] Goal and acceptance outcome understood.
- [ ] One owner and reviewer assigned.
- [ ] Dependencies and interface assumptions recorded.
- [ ] File/artifact boundaries checked for overlap.
- [ ] Starting revision and source of truth identified.
- [ ] Human approval gates stated.
- [ ] Verification and handoff requirements included.
- [ ] Inter-GPT communication location in GitHub identified.
