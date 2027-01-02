# Repository Audit — 2027-01-02

This is a point-in-time coordination inventory. GitHub remains the source of truth; re-fetch live PRs, issues, branch heads, and Actions before acting on this report.

## Product/source-of-truth state

- Live `main` / GitHub Pages is Alpha 0.6.
- The current unmerged game candidate is Alpha 0.8 in draft [PR #4](../pull/4), head `42c5870e2789c35acd9790cfd735d54caff92f6e`.
- PR #4 exact-head CI [#53236871688](https://github.com/goodselldartangan-star/Sand_game.github.io/actions/runs/53236871688) passed JS, Blood, compiled-WASM integration, and Chromium WebGL smoke. Deployment skipped.
- The owner agreed to defer sand-water displacement to a separate required physics milestone, [issue #16](../issues/16), after the Alpha 0.8 playtest.
- The owner has a downloadable local Alpha 0.8 preview from [PR #15](../pull/15); it does not merge PR #4 or deploy to Pages.

## Open pull requests

| PR | State / branch | Purpose and current disposition |
|---|---|---|
| [#2](../pull/2) | Open, ready; `work/vision-alignment-alpha-0-5` | Older Alpha 0.5 proposal; GitHub reports not mergeable. Current main is Alpha 0.6 and current candidate is PR #4. Owner triage needed; do not merge blindly. |
| [#4](../pull/4) | Open, draft; `work/deep-sand-water-physics` | Alpha 0.8 game candidate. Keep unmerged for owner playtest and separate approval. |
| [#5](../pull/5) | Open, draft; `work/gpt-project-layout-system` | Legacy GPT project-layout documentation proposal targeting old PR #4 head `810d1f7`. Main now has canonical `coordination/` docs; reconcile useful templates before any merge. |
| [#13](../pull/13) | Open, draft; `coordination/pr-preview-artifacts` | General reusable PR preview workflow. CI passed, but its artifact is Alpha 0.6. Owner review required before merge. |
| [#14](../pull/14) | Open, draft; `qa/alpha06-mobile-smoke-diagnostics` | Test-only Alpha 0.6 mobile diagnostics and 100-dig baseline harness. Latest head `ba13d993922a14a7f78472f59b17dca20adcbb3c`; run [#53243980837](https://github.com/goodselldartangan-star/Sand_game.github.io/actions/runs/53243980837) is in progress. |
| [#15](../pull/15) | Open, draft; `preview/alpha08-local-artifact` | One-off local preview artifact on top of PR #4. CI [#53241486039](https://github.com/goodselldartangan-star/Sand_game.github.io/actions/runs/53241486039) passed; artifact [18442861976](https://github.com/goodselldartangan-star/Sand_game.github.io/actions/runs/53241486039/artifacts/18442861976) was downloaded and inspected. Pages/deploy skipped. Keep available through owner playtest. |

## Merged pull requests

- [#1](../pull/1) Alpha 0.4 — merged; branch `work/gameplay-heightfield-mobile`.
- [#3](../pull/3) Alpha 0.7 — merged; branch `work/beach-simulation-controls`.
- [#12](../pull/12) PR #4 QA corrections — merged into `work/deep-sand-water-physics` with explicit owner authorization; merge commit `42c5870e2789c35acd9790cfd735d54caff92f6e`.

## Open issues

- [#9 GRAIN-PERF-001](../issues/9) — design-only change-set/ABI proposal; implementation remains blocked pending measured baseline, owner playtest/decision, and approved contract.
- [#10 PERF-BASELINE-001](../issues/10) — Alpha 0.6 100-dig baseline; current PR #14 run is in progress.
- [#16 PHYSICS-WATER-001](../issues/16) — separate, owner-approved next physics milestone for sand displacing water; initial prior-art comparison is recorded in the research register, but implementation is blocked until after Alpha 0.8 playtest.

## Closed issues

- [#6 QA-PILOT-001](../issues/6) — closed after the original QA findings were corrected and exact-head CI passed.
- [#7 Technical takeover](../issues/7) — architecture investigation/roadmap delivered.
- [#8 Research sprint](../issues/8) — research register and validation plan delivered.
- [#11 PR #4 corrective QA](../issues/11) — four original corrective findings complete; sand-water displacement deferred to issue #16.

## Branch inventory

Branches found during the audit:

- Open-PR branches: `work/vision-alignment-alpha-0-5` (#2), `work/deep-sand-water-physics` (#4), `work/gpt-project-layout-system` (#5), `coordination/pr-preview-artifacts` (#13), `qa/alpha06-mobile-smoke-diagnostics` (#14), `preview/alpha08-local-artifact` (#15).
- Merged-PR branches: `work/gameplay-heightfield-mobile` (#1), `work/beach-simulation-controls` (#3), `fix/pr4-water-targeting-infiltration` (#12).
- Other branches with no currently open PR found: `work/hybrid-beach-water-controls`, `work/vision-alignment-alpha-0-6`. These are retained for owner triage; no branch deletion was performed.
- `main` is the live source of truth.

## Decisions and safety

- No PR was merged or closed as part of this audit.
- No branch was deleted.
- No production gameplay code was deployed.
- PR #4 and PR #15 are for owner playtest; PR #14 is test/measurement only.
- Reuse-before-reinventing is now an explicit project rule: investigate studies, existing games/projects, physics engines, libraries, algorithms, and licensing before building custom systems or adding dependencies.
