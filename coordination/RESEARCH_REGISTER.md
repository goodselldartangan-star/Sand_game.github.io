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

## Additional physics and solver references

| Candidate | What it contributes | Relevance / caution |
|---|---|---|
| [MercuryDPM](https://www.mercurydpm.org/) and [code overview](https://www.mercurydpm.org/about/code-overview) | Open-source DEM code, contact models, neighbor search, continuum statistics, example geometries, and a large self-test suite. | Excellent offline reference for granular contact behavior and validation scenarios. Full particle DEM is likely too expensive for the current browser/mobile world. The project site states BSD-3-Clause; verify the exact source distribution/version before reuse. |
| [MercuryDPM paper (2020)](https://doi.org/10.1016/j.cpc.2019.107129) | Peer-reviewed description of DEM methods, contact forces, polydisperse neighbor search, and applications such as rotating drums and silos. | Useful source for model assumptions and benchmark scenarios. |
| [LIGGGHTS](https://www.cfdem.com/liggghts-open-source-discrete-element-method-particle-simulation-code) | DEM contact models, cohesion, rolling friction, particle distributions, moving meshes, and parallel execution. | Study as a physics reference; check the exact distribution's license and trademark terms before reuse. |
| [Project Chrono DEM-Engine (DEME)](https://github.com/projectchrono/DEM-Engine) and [Chrono::GPU paper](https://www.mdpi.com/2227-9717/9/10/1813) | GPU-accelerated DEM, complex grain geometry, contact models, and GPU execution patterns. | Useful to understand GPU DEM trade-offs; NVIDIA GPU requirements and desktop-oriented stack make it a poor direct browser/mobile dependency. |
| [MPM granular flow across solid/disconnected states (2021)](https://doi.org/10.1016/j.compstruc.2021.106545) | Discusses MPM limitations across quasi-static, moderate-flow, and disconnected-flow regimes. | Important warning that a continuum model and constitutive law must handle multiple flow regimes; not a ready-to-use game solver. |
| [MPM granular flow over complex terrain (2022)](https://doi.org/10.1016/j.compgeo.2022.104867) | Terrain contact treatment for granular flows over complex surfaces. | Relevant to future slope/terrain interactions and boundary conditions. |
| [3D MPM with nonlocal granular fluidity (2022)](https://doi.org/10.1016/j.cma.2022.114904) | 3D continuum granular flow modelling, with excavation and other validation cases. | Useful physics reference for realistic bulk flow; substantially more complex than first milestone needs. |
| [Hybrid MPM/DEM study (APS 2018)](https://meetings.aps.org/Meeting/MAR18/Session/B57.7) | Describes a hybrid continuum/discrete approach and silo/column-collapse comparisons. | Complementary to Hybrid Grains; useful for transition and validation questions. |

## Physics and optimization research questions
- Angle of repose, repose hysteresis, avalanching, segregation, compaction, cohesion, moisture, and grain-size distributions.
- Discrete Element Method (DEM): contact forces, friction, restitution, rolling resistance, stable time steps, and calibration cost.
- Material Point Method (MPM) and continuum granular models: when bulk flow approximations are valid and when discrete grains are needed.
- Hybrid discrete/continuum methods: transition criteria, mass/momentum transfer, conservation, and boundary artifacts.
- Cellular automata: update ordering bias, deterministic scheduling, mass conservation, parallel/chunk-boundary correctness, and statistical calibration.
- Optimization: active-region scheduling, sleeping/stable regions, dirty chunks, sparse updates, data-oriented memory layouts, SIMD/WASM, GPU compute, workers, and incremental persistence.
- Water/soil coupling: permeability, saturation, erosion, drainage, capillary cohesion, and wet/dry transitions.

## Recommended validation suite to investigate

These are proposed repeatable experiments, not claims that the current game already passes them.

1. **Angle-of-repose pile:** pour a known mass onto a flat base; measure final slope distribution, pile footprint, height, and mass conservation.
2. **Avalanche / heap relaxation:** remove support from a controlled pile; measure propagation, settling time, residual slope, and whether it stops without oscillation.
3. **Column collapse:** release a fixed granular column; compare final runout and deposit profile with published DEM/MPM results or experimental data.
4. **Hopper / silo discharge:** vary outlet width; measure flow rate, clogging probability, and mass discharged over time (Beverloo-style comparison where assumptions apply).
5. **Inclined chute:** vary slope and feed rate; measure flow onset, steady flow, and stopping behavior.
6. **Rotating drum:** examine segregation and surface flow; use only if multi-size grains become a real product requirement.
7. **Boundary and chunk seams:** repeat identical pile/flow cases across chunk boundaries and world edges; require no leaks, duplication, seams, or scheduling bias.
8. **Moisture / cohesion:** compare dry, partially wet, and saturated material for stable clumping, reduced/increased flow as intended, and conservation.
9. **Water infiltration / drainage:** track water and grain movement, permeability, pooling, and mass balance in controlled porous arrangements.
10. **Performance scaling:** fixed seeded scenes at increasing active volume; record simulation time, renderer update time, memory, p50/p95 frame time, and edit-to-visible latency.

For every test, record seed, world dimensions, material parameters, timestep/update count, solver version, device/browser, measured metrics, and expected tolerance. Compare to the correct physical regime; do not fit a single repose angle and claim all granular behavior is physically accurate.

## Minimum record for new entries
- Title, authors/maintainer, URL, publication date or exact commit/version.
- Source type: paper, code, dataset, talk, game/product, benchmark, standard.
- License and reuse conditions.
- Main technique and assumptions.
- Relevance to current SAND REMOVE architecture.
- Evidence and reproducible benchmark/test details.
- Limitations, risks, and unanswered questions.
- Decision: investigate, prototype, adopt, adapt, reject, or defer.
