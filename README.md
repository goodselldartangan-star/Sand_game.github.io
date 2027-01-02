# SAND REMOVE

A first-person 3D sand-removal incremental browser game. Android touch is the primary target, and desktop is supported for play and development.

## Play

**Live game:** https://goodselldartangan-star.github.io/Sand_game.github.io/

The site is built and deployed by GitHub Actions. The pipeline checks Blood, builds the real WebAssembly gameplay module, runs compiled-WASM integration tests, then smoke-tests the desktop and portrait WebGL scenes before publishing.

## Current direction — live Alpha 0.6

The opening experience is a beach: ocean and shoreline ahead, an individually targetable sand bank, first-person bare hands, a one-grain starting bag, and a small Field Buyer kiosk visible off the main crosshair. Selling sand funds the first bag upgrade and shovel. Desktop keyboard/mouse and mobile touch controls are both supported.

## Current candidate — Alpha 0.8 (not live)

Draft [PR #4](https://github.com/goodselldartangan-star/Sand_game.github.io/pull/4) contains a deeper sand bed, a sloped transition toward the ocean, improved bounded settling, and ocean-connected water infiltration. Its four corrective QA items passed exact-head CI. A local playtest ZIP is available from [PR #15's successful Actions artifact](https://github.com/goodselldartangan-star/Sand_game.github.io/actions/runs/53241486039/artifacts/18442861976). This candidate is not merged or deployed. Sand displacing water remains a required separate milestone in [issue #16](https://github.com/goodselldartangan-star/Sand_game.github.io/issues/16), scheduled after the owner playtest.

## Project layout

- `game/` — playable browser game, authoritative Blood gameplay/simulation source, tests, and generated WebAssembly output.
- `description/` — project direction, decisions, studies, task board, work log, and next-GPT handoff.
- `coordination/` — editable GPT project rules, workflow, role definitions, startup messages, changelog, and research register.
- `.github/workflows/` — automated Blood checks, WASM build, desktop/mobile WebGL smoke tests, and Pages deployment.

## Language and engine boundary

Blood 0.0.26 owns inventory, money, grain-volume generation, voxel occupancy, exact grain removal, and local settling. Three.js 0.188.0 renders the 3D scene and instanced grain particles. Browser JavaScript handles camera/input, HUD, save transport, and the WebAssembly adapter.

The current volume is 128 × 40 × 240 cells at 0.045 m per cell. Each occupied cell is one gameplay grain. The grains are deliberately enlarged to make targeting possible on a phone; these are not millimetre-scale real sand particles.

## Next priority

The owner should play the unmerged Alpha 0.8 candidate and give direction on terrain depth/slope, digging feel, water infiltration, and overall gameplay. In parallel, the Alpha 0.6 100-dig CI baseline is being measured in [issue #10](https://github.com/goodselldartangan-star/Sand_game.github.io/issues/10). After playtest, sequence the separate sand-water displacement milestone. Physical Android performance and touch acceptance remain unverified. See `coordination/ACTIVE_HANDOFFS.md` and the [repository audit](coordination/REPOSITORY_AUDIT_2027-01-02.md).

## GPT coordination and research

Start with [coordination/README.md](coordination/README.md). The project owner can edit role definitions and startup messages there. The [research register](coordination/RESEARCH_REGISTER.md) tracks public code, papers, gameplay references, licenses, physics questions, and proposed validation experiments.
