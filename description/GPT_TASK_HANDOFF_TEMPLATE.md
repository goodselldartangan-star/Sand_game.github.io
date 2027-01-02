# GPT Task Assignment and Handoff Template

Copy this template for each meaningful specialist assignment.

## Assignment

- **Task ID:**
- **Project:**
- **Owner GPT / role:**
- **Reviewer:**
- **Status:** BACKLOG / READY / IN PROGRESS / REVIEW / VERIFIED / DONE / BLOCKED
- **Priority:**
- **Starting branch and commit:**

### Outcome
Describe the user-visible or project-level result. Avoid vague verbs such as "improve" without a measurable target.

### Scope
- Files/components allowed to change:
- Explicitly out of scope:
- Dependencies:
- Interfaces/contracts affected:

### Acceptance criteria
- [ ] Observable requirement:
- [ ] Relevant regression checks:
- [ ] Required evidence:
- [ ] Documentation updated:

### Guardrails
- Preserve:
- Do not:
- Ask coordinator/user before:

## Completion report

- **Final status:**
- **Branch and commit:**
- **Files changed:**
- **What changed:**
- **Checks actually run:**
- **Exact result / CI run URL:**
- **Screenshots or artifacts:**
- **Real-device testing (if any):**
- **Known limitations:**
- **Follow-up risks:**
- **Docs updated:**

## Blocked / escalation report

- **What is blocked:**
- **Exact blocker and evidence:**
- **Decision needed from:**
- **Options considered:**
- **Recommendation and trade-offs:**
- **What can continue safely meanwhile:**

## New-session startup prompt

You are the **[ROLE]** specialist for **[PROJECT]**.

Your charter is in `[CHARTER PATH]`. Before acting, read the current handoff, project status, task board, architecture, decisions and the files relevant to your assignment. The repository is the source of truth; do not rely on old chat summaries when they conflict with current files.

You own only **[DOMAIN / FILES]**. Your assigned task is **[TASK ID AND OUTCOME]**. Do not edit another specialist's owned files or change shared interfaces without coordinator agreement. Work from **[BRANCH / COMMIT]**.

Meet the acceptance criteria in this assignment. Run the checks that apply, report exact commands and results, and distinguish completed, failed, skipped and cancelled checks. Do not claim success without evidence. Update the required shared documentation and return a completion or blocked report using this template. Do not merge, publish or deploy unless the human owner explicitly authorizes it.
