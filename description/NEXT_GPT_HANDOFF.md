# Next GPT Handoff — SAND REMOVE (2027-01-02)

**Repository:** https://github.com/goodselldartangan-star/Sand_game.github.io  
**Default branch:** `main`  
**Live website:** https://goodselldartangan-star.github.io/Sand_game.github.io/  
**Live milestone:** Alpha 0.6  
**Current candidate:** Alpha 0.8 in draft PR #4  
**Owner authority:** final say on product direction, scope, merges, releases, and deployment.

## Read first

1. [Canonical coordination README](../coordination/README.md)
2. [Project rules](../coordination/PROJECT_RULES.md) and [workflow](../coordination/WORKFLOW.md)
3. [Active handoffs](../coordination/ACTIVE_HANDOFFS.md)
4. [Project status](PROJECT_STATUS.md) and [task board](TASK_BOARD.md)
5. [Repository audit](../coordination/REPOSITORY_AUDIT_2027-01-02.md)
6. The current issues/PRs linked below; re-fetch their latest comments, branches, SHAs, and CI before acting.

## Current game candidate — Alpha 0.8

- PR #4: https://github.com/goodselldartangan-star/Sand_game.github.io/pull/4
- Branch: `work/deep-sand-water-physics`
- Head: `42c5870e2789c35acd9790cfd735d54caff92f6e`
- Candidate changes: deeper sand bed, sloped transition to ocean, improved bounded sand settling, ocean-connected water infiltration, separate sand/water accounting and rendering.
- Four original corrective QA findings from issue #11 were fixed and re-reviewed. Exact-head CI [#53236871688](https://github.com/goodselldartangan-star/Sand_game.github.io/actions/runs/53236871688) passed JS, Blood, compiled-WASM integration, and Chromium WebGL smoke. Deployment skipped.
- PR #4 remains draft/unmerged. The owner must playtest and separately approve any merge.
- Owner agreed to defer sand-displaces-water to the next focused physics milestone, [issue #16](https://github.com/goodselldartangan-star/Sand_game.github.io/issues/16). This is required roadmap behavior, not part of current Alpha 0.8 candidate.

## Playable preview

- Draft PR #15: https://github.com/goodselldartangan-star/Sand_game.github.io/pull/15
- CI run [#53241486039](https://github.com/goodselldartangan-star/Sand_game.github.io/actions/runs/53241486039) passed all tests and browser smoke.
- Artifact: [sand-remove-preview-pr-15](https://github.com/goodselldartangan-star/Sand_game.github.io/actions/runs/53241486039/artifacts/18442861976), expires after 14 days.
- It contains the Alpha 0.8 candidate from PR #4 plus built `sand_core.wasm`, local server instructions, and assets. Pages/deploy steps were skipped.
- Local run: extract ZIP; open terminal in extracted folder; run `python3 -m http.server 8000` (Windows: `py -m http.server 8000`); open `http://localhost:8000/game/`.
- This is a local preview, not the live site.

## Alpha 0.6 performance baseline

- Issue #10: https://github.com/goodselldartangan-star/Sand_game.github.io/issues/10
- PR #14: https://github.com/goodselldartangan-star/Sand_game.github.io/pull/14
- Branch: `qa/alpha06-mobile-smoke-diagnostics`
- Current head: `ba13d993922a14a7f78472f59b17dca20adcbb3c`
- Timestamped Node-side polling passed desktop and portrait browser smoke in [run #53240702174](https://github.com/goodselldartangan-star/Sand_game.github.io/actions/runs/53240702174).
- Current CI run [#53243980837](https://github.com/goodselldartangan-star/Sand_game.github.io/actions/runs/53243980837) is in progress. The test-only harness runs 10 warm-ups and 100 fixed-seed digs, records component timings, save costs, frame deltas, and edit-to-visible latency, and emits progress every 10 samples.
- Previous attempts: #53241790744 exposed a target-exhaustion issue in sequential warm-up; #53242416849 was cancelled while the benchmark was still running when the more observable harness was pushed. Neither is a production game failure.
- Keep this baseline on Alpha 0.6 main, separate from PR #4 Alpha 0.8. CI emulation is not physical-device performance evidence.

## Current open issues

- [#9 GRAIN-PERF-001](https://github.com/goodselldartangan-star/Sand_game.github.io/issues/9) — design-only local change-set pipeline; implementation blocked pending baseline, owner playtest/decision, and approved contract.
- [#10 PERF-BASELINE-001](https://github.com/goodselldartangan-star/Sand_game.github.io/issues/10) — 100-dig Alpha 0.6 baseline in progress.
- [#16 PHYSICS-WATER-001](https://github.com/goodselldartangan-star/Sand_game.github.io/issues/16) — next separate physics milestone for sand displacing water; do not start before owner playtest and explicit sequencing.

Closed: issues #6, #7, #8, and #11. Their final evidence and handoffs are recorded on the issues.

## Open PR inventory

- #2 — older Alpha 0.5 proposal; not mergeable; owner triage required.
- #4 — Alpha 0.8 candidate; owner playtest required.
- #5 — legacy GPT documentation proposal targeting old PR #4 head; reconcile before merge.
- #13 — general preview workflow, still draft; its artifact is Alpha 0.6.
- #14 — test-only Alpha 0.6 diagnostics and performance baseline.
- #15 — temporary Alpha 0.8 preview workflow; keep available through owner playtest.

No open PR should be merged or closed just to tidy the board. See the repository audit for branch inventory. No branches were deleted during the audit.

## Engineering rules

- GitHub is the source of truth; use the current issue/PR, not stale chat context.
- Research before reinventing: inspect relevant studies, games, open-source projects, physics engines, libraries, algorithms, versions, licenses, fit, and limitations before designing a custom solution.
- Do not add a dependency or engine unless a concrete need justifies it.
- Keep Blood authoritative for simulation/economy; Three.js renders.
- Preserve deterministic behavior and material/inventory conservation.
- GPTs perform all feasible automated tests and provide reproducible previews. Ask the owner for subjective gameplay judgment, physical-device checks, access limitations, and owner-only decisions.
- Do not merge or deploy without explicit owner approval.
