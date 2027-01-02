# GPT Project QA and Verification Standards

## 1. Define acceptance before implementation
Criteria must be observable, testable, specific about supported platforms/versions, clear about edge cases and linked to evidence. Avoid vague words such as fast, secure or polished without measurable meaning.

## 2. Evidence levels
| Level | Evidence | Supports |
|---|---|---|
| E0 | Reasoning / code inspection | Hypothesis or review observation, not runtime success |
| E1 | Unit, static, lint or type checks | Narrow properties covered by those checks |
| E2 | Integration tests with real dependencies/artifacts | Interaction between tested components |
| E3 | End-to-end browser/device/workflow test | User journey in named environment |
| E4 | Production-like, real-device, load, security or field validation | Only measured scope and conditions |

A higher level does not cover unrelated criteria. State the level for important claims.

## 3. Result vocabulary
- PASS: ran and met expectation.
- FAIL: ran and did not meet expectation.
- BLOCKED: prerequisite or permission prevented execution.
- SKIPPED: intentionally not run.
- CANCELLED: stopped before completion.
- NOT RUN: no attempt made.
- NOT APPLICABLE: does not apply, with reason.

Inspect jobs, steps and artifacts where relevant. A cancelled run is neither pass nor code failure.

## 4. Independent review
1. Confirm exact branch, commit and base.
2. Read acceptance criteria and inspect the diff.
3. Inspect test configuration and coverage of claimed behavior.
4. Re-run checks where practical or inspect CI tied to the revision.
5. Inspect screenshots, logs, traces and artifacts.
6. Attempt key user journeys and relevant edge cases.
7. Record gaps, environment constraints and reproduction steps.
8. Recommend accept, request changes or more evidence.

## 5. Risk-based test layers
Select relevant static/lint/type checks, unit tests, integration tests, end-to-end tests, compatibility matrix, performance/load/soak, security/privacy/accessibility/recovery tests and visual/human acceptance. Do not run every layer for every trivial task; explain omissions when relevant.

## 6. Performance evidence
Name device/CPU/GPU, OS, browser/runtime, power mode, build/commit, workload, warm-up, duration, sample count, percentiles, frame time, memory/resource use, thermal state and before/after comparison. Set project-specific budgets before claiming a target. Emulator results are not physical-device performance.

## 7. Visual and device acceptance
Record viewport/resolution, browser, device or emulator, orientation, input method and artifact IDs. Screenshots show a moment, not interaction correctness or sustained performance. Separate emulation from physical-device acceptance.

## 8. VERIFIED / DONE gate
- [ ] Acceptance criteria have evidence or an approved exception.
- [ ] Tested revision is recorded.
- [ ] Relevant regression checks are accounted for.
- [ ] Failures and untested areas are disclosed.
- [ ] Required independent review is complete.
- [ ] Artifacts/logs are linked.
- [ ] Documentation and handoff are current.

VERIFIED requires evidence. DONE additionally requires integration and any required owner approval.
