# Task Board

Use BACKLOG, READY, IN PROGRESS, REVIEW, VERIFIED, DONE, or BLOCKED. Every active task has one owner and evidence.

## GPT Project System — completion work

- [x] GPT-SYSTEM-001 — initial framework, Sand Game team charter and handoff template.
- [x] GPT-SYSTEM-002 — coordination and conflict rules, including authority, shared-file ownership, interface changes, disagreement resolution, approval gates and GitHub-only GPT-to-GPT communication with safe cleanup of obsolete transient messages.
- [x] GPT-SYSTEM-003 — reusable project intake and role-selection guide.
- [x] GPT-SYSTEM-004 — specialist prompt library and session startup guide.
- [x] GPT-SYSTEM-005 — QA evidence standards and completion gates.
- [x] GPT-SYSTEM-006 — workflow metrics and retrospective template.
- [ ] GPT-SYSTEM-007 — pilot the complete workflow on 2–3 additional tasks; record handoff quality, collisions, rework and coordination overhead.
- [ ] GPT-SYSTEM-008 — review and refine the system after pilot; confirm the docs are consistent and remove duplication.
- [ ] GPT-SYSTEM-009 — package a versioned, project-agnostic starter kit after the pilot findings are incorporated.

## Sand Game QA pilot

- [x] QA-PILOT-001 — independent automated QA verification of physics branch commit 810d1f729c4260885352b3461502b91077053602. Reported JavaScript 12/12, Blood 18/18, lint clean, WASM build/integration, desktop and mobile-emulated WebGL 2 passing. Screenshot artifact 18421816932 inspected. Runs: [#53190512062](https://github.com/goodselldartangan-star/Sand_game.github.io/actions/runs/53190512062), [#53191835846](https://github.com/goodselldartangan-star/Sand_game.github.io/actions/runs/53191835846). No files changed by QA; PR #4 remains open and unmerged; no deployment.
- [ ] **BLOCKED — QA-PILOT-002** — [verification-only assignment](QA_PILOT_002_ASSIGNMENT.md) for end-to-end excavation, water infiltration/flooding and mobile interaction acceptance. Target: `810d1f729c4260885352b3461502b91077053602`. QA report: [PR #4 handoff comment](https://github.com/goodselldartangan-star/Sand_game.github.io/pull/4#issuecomment-8294057536). Exact-head-associated CI passed (PR synthetic merge SHA `0b079fee5cfe308561f2e18c56f0680383119566`), but manual player journey, excavation-to-water E2E, disconnected-cavity negative case, desktop/mobile input interaction, landscape, soak/performance metrics and physical Android were not run. Narrow settling/inventory/water tests and portrait-layout/browser smoke are partial evidence only. No confirmed product defect; acceptance is blocked by missing evidence. No source changes, merge or deploy.

## Research backlog

- [ ] RESEARCH-GRANULAR-001 — [granular physics research leads](GRANULAR_PHYSICS_RESEARCH_LEADS.md): compare owner-supplied games, Granularity and Columbia hybrid-grains research; identify evidence-backed, mobile-conscious experiments. Separate from QA-PILOT-002.

## Game owner acceptance and development

- [ ] PLAY-OWNER-001 — desktop camera, grain aim, dig, pointer lock, buyer, sale and upgrades.
- [ ] ANDROID-OWNER-001 — physical Android Chrome: touch, portrait/landscape, safe areas, frame time, memory and heat.
- [ ] GRAIN-003 — avalanche flow, contact support, heap stability and tool-shaped excavation.
- [ ] PERF-001 — establish and measure mobile performance budgets before raising world complexity.
- [ ] TIDE-001 — waterline/tide, wet sand, hole flooding and shoreline interaction.
- [ ] WORLD-CHUNK-001 — chunked terrain expansion and save streaming.
- [ ] UNDERGROUND-001 — tunnels/overhangs, collapse and player collision.
- [ ] GAME-002 — first contract/challenge with Blood-owned reward logic.

## Task template
- ID / title:
- Owner:
- Status:
- Starting branch / commit:
- Files or artifacts in scope:
- Dependencies / interfaces:
- Acceptance criteria:
- Tests / evidence:
- Handoff notes:
