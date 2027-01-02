# Research Register

Version: 1.0.0

This is a living index, not an endorsement or dependency list. For every candidate, inspect the exact source/version and license before reuse. Record date inspected, commit/version, license, relevant files/algorithms, architecture fit, measured evidence, limitations, and adopt/adapt/reject decision.

## Initial candidates

| Candidate | Primary question | Initial assessment | Next action |
|---|---|---|---|
| [Dirt Town](https://store.steampowered.com/app/5275590/Dirt_Town/) | What gameplay and material interactions make earthmoving feel convincing? | Useful product reference: persistent terrain edits, layered materials, moisture, water, machines, hauling. Public store description is not a technical disclosure of its solver. | Study gameplay footage and public developer material; do not infer internal implementation. |
| [Every Last Grain](https://mana.gs/game/every-last-grain) | What digging, collection, progression, and shared-world loops are engaging? | Strong gameplay reference for grain-by-grain extraction, tool progression, carriers, persistent shared excavation, and discoveries. Not evidence of granular solver internals. | Play/test and document interaction loop, feedback, scale, and performance observations. |
| [Hybrid Grains (2018)](https://www.cs.columbia.edu/~smith/hybrid_grains/) | Can discrete and continuum methods be coupled adaptively? | Peer-reviewed ACM TOG research: use continuum where safe and discrete treatment where detail is needed, with overlap/coupling. Conceptually important, likely far beyond first milestone complexity. | Read paper and supplements; extract assumptions, coupling costs, and applicability to a game-scale voxel world. |
| [Sandspiel](https://github.com/maxbittker/sandspiel) | How are browser cellular automata and WASM structured? | Practical browser implementation reference. | Inspect source, commit, license, update rules, scheduling, and tests. |
| [Sandfall](https://github.com/MattyD1/Sandfall) | What can GPU compute contribute to falling-sand updates? | GPU-oriented reference; not automatically transferable to 3D/mobile/WebGL. | Inspect shader architecture, data hazards, portability, and benchmarks. |
| [sands-of-rust](https://github.com/wg-romank/sands-of-rust) | What chunk/block CA and GPU update patterns exist? | Potential optimization reference. | Inspect source, license, chunk synchronization, determinism, and tests. |
| [Noita GDC talk](https://www.youtube.com/watch?v=prXuyMCgbTc) | What production lessons exist for large-scale pixel simulation? | Useful design/engineering talk; validate technical claims against primary sources. | Watch and capture relevant design constraints and engineering lessons. |
| [Discrete granular simulation dataset (2024)](https://www.sciencedirect.com/science/article/pii/S235234092400221X) | What reproducible tests can validate granular simulations? | Potential source of validation cases/metrics; underlying model may differ substantially from our CA. | Inspect dataset, license, measured quantities, and test applicability. |
| [The Sand Atlas](https://doi.org/10.1002/gdj3.70008) | Can real 3D grain geometry inform visual/material representation? | Longer-term visual/material reference, not a first-milestone dependency. | Inspect data access, license, scale, and practical rendering value. |
| [sandengine](https://github.com/Ijtihed/sandengine) | What modern Rust/wgpu CA/chunk patterns are available? | Candidate implementation to inspect, not a proven production dependency. | Pin commit, inspect tests/license and compare platform support. |

## Physics and optimization research questions
- Angle of repose, repose hysteresis, avalanching, segregation, compaction, cohesion, moisture, and grain-size distributions.
- Discrete Element Method (DEM): contact forces, friction, restitution, rolling resistance, stable time steps, and calibration cost.
- Material Point Method (MPM) and continuum granular models: when bulk flow approximations are valid and when discrete grains are needed.
- Hybrid discrete/continuum methods: transition criteria, mass/momentum transfer, conservation, and boundary artifacts.
- Cellular automata: update ordering bias, deterministic scheduling, mass conservation, parallel/chunk-boundary correctness, and statistical calibration.
- Optimization: active-region scheduling, sleeping/stable regions, dirty chunks, sparse updates, data-oriented memory layouts, SIMD/WASM, GPU compute, workers, and incremental persistence.
- Water/soil coupling: permeability, saturation, erosion, drainage, capillary cohesion, and wet/dry transitions.

## Minimum record for new entries
- Title, authors/maintainer, URL, publication date or exact commit/version.
- Source type: paper, code, dataset, talk, game/product, benchmark, standard.
- License and reuse conditions.
- Main technique and assumptions.
- Relevance to current SAND REMOVE architecture.
- Evidence and reproducible benchmark/test details.
- Limitations, risks, and unanswered questions.
- Decision: investigate, prototype, adopt, adapt, reject, or defer.
