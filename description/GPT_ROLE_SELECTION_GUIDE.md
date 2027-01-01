# GPT Role Selection Guide

## Purpose
Choose the smallest useful set of specialist GPT roles. Roles are responsibilities, not separate autonomous processes; one session may cover several roles on a small project.

## Selection process
1. Start from outcomes and recurring work, not job titles.
2. Group work sharing expertise, files, interfaces and validation.
3. Score each candidate workstream.
4. Name a deliverable owner and boundary for every retained role.
5. Combine roles whose boundaries overlap or workload is occasional.
6. Add roles only when recurring work or independent validation justifies coordination cost.
7. Revisit after each milestone.

## Scoring rubric
Score each dimension from 1 (low) to 5 (high).

| Dimension | 1 | 3 | 5 |
|---|---|---|---|
| Expertise separation | Same skills as another role | Some distinct knowledge | Strong specialist knowledge |
| Recurring workload | One-off small task | Repeated occasionally | Continuous workstream |
| Boundary clarity | Shared ownership everywhere | Mostly separable | Clear deliverables/interfaces |
| Independent validation | Same checks as others | Some separate checks | Distinct test/evidence method |
| Parallel value | Cannot progress independently | Partially independent | Can progress independently |

Interpretation:
- 21–25: strong candidate for a dedicated role.
- 17–20: likely useful if workload and boundaries are real.
- 13–16: usually combine with a related role.
- 5–12: do not create a dedicated specialist yet.

This is a heuristic, not a quota. A critical independent security reviewer may be justified with limited workload. Never create a role just to reach a target team size.

## Common role patterns
| Project shape | Lean team | Add only when justified |
|---|---|---|
| Small app / prototype | Coordinator + generalist builder | QA, UX, security |
| Medium software | Coordinator + lead + 2–3 domain builders | Independent QA, performance, release |
| Game | Coordinator + gameplay + renderer/client + QA | UX, audio/art, platform performance |
| Research | Coordinator + researcher | Methods/statistics reviewer, editor |
| Content | Coordinator/editor + researcher + creator | Fact-checker, channel specialist |
| Operations | Coordinator + process owner | Analyst, risk reviewer, automation |

## Anti-patterns
- One GPT per file or tiny feature.
- Two roles with identical deliverables and no decision boundary.
- QA that only repeats implementer claims.
- Documentation that duplicates changing facts without a canonical source.
- Parallel tasks that all edit the same central file.
- Keeping inactive roles out of habit.

For every retained role, record mission, recurring outcomes, owned and excluded files, inputs/outputs, validation, dependencies and escalation. Review after two milestones: retain, combine, split or retire based on actual workload and friction.
