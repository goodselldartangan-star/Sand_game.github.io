# SAND REMOVE — Product Vision v1.0

**Status:** Owner-confirmed direction (2027-01-01); detailed features remain subject to validation  
**Product:** Mobile-first, first-person 3D sand excavation and world-shaping game  
**Primary platform:** Mobile browser / Android Chrome  
**Secondary platform:** Desktop browser  
**Simulation authority:** Blood 0.0.26 via WebAssembly  
**Rendering:** Three.js

## 1. One-sentence vision
A satisfying, persistent, first-person 3D sand sandbox where players move individual grains, dig and reshape terrain, watch sand behave convincingly, and scale from hand tools to powerful sand-moving equipment across expanding environments.

## 2. Player fantasy
"I can dig anywhere, make a huge hole or tunnel, watch the sand slump and water flow into it, uncover what lies beneath, and gradually gain the tools to reshape much larger parts of the world."

The player should feel:
- **Agency:** the world changes where they dig; holes and terrain deformation persist.
- **Tactility:** each scoop has clear targeting, feedback, volume and consequence.
- **Scale:** small hand-digging grows into large excavation projects.
- **Discovery:** digging reveals layers, objects, resources, spaces and surprises.
- **Mastery:** better tools, capacity, knowledge and machines expand what is possible.
- **Place:** each environment is a coherent world with recognizable landmarks, terrain and evolving places. The beach/coast is the Alpha starting environment; deserts, mountains and a dynamic multi-biome world are longer-term expansion directions.

## 3. Core pillars

### P1 — Digging is the main verb
- Every gameplay grain is an individually meaningful unit that can be targeted, picked up, moved and deposited in another area; close-range actions must visibly communicate the movement of that grain.
- Players can freely reshape terrain through digging, carrying, depositing and repositioning sand: create holes, piles, ridges, channels and other formations.
- Collected sand can be transported to designated receiving/suction/processing locations and converted into money or other progression value.
- Large holes must be possible through repeated digging, not just a shallow surface scrape.
- Excavation has depth, walls, floors, ledges and meaningful terrain shape.
- Tools change reach, width, speed, precision and carrying capacity.
- Inventory/economy should reward excavation without interrupting it constantly.

### P2 — Every grain is movable; sand behaves extremely believably
- Unsupported sand settles; slopes slump and avalanches toward stable piles.
- Material conservation: grains are not silently created or lost during settling.
- Digging produces coherent cavities and tool-shaped excavation.
- Wet and dry sand can eventually behave differently.
- The target is extremely believable, expected real-sand behavior, while the implementation is aggressively optimized for smooth web performance across a wide range of devices.
- Visuals may be stylized; stylization must not undermine the perceived physical behavior of the sand.
- Use hybrid/approximate simulation where it gives convincing results at mobile cost. Do not promise a full discrete-element simulation unless implemented and measured.

### P3 — Water transforms the terrain
- Water has a visible, understandable relationship with the shoreline, terrain height and excavated cavities.
- A connected excavation can fill or flood according to the chosen water model.
- Sand and water occupy coherent, non-overlapping states.
- Future depth: water infiltration, saturation, wet-sand cohesion, erosion/deposition, tides and drainage.
- Implement in small validated stages; do not simulate every fluid particle if a field/voxel/hybrid method looks convincing.

### P4 — The world invites exploration
- The whole playable map should read as a continuous sand environment, not a small isolated pile surrounded by empty test space.
- Terrain should have landmarks, shoreline transitions and places worth excavating.
- Deeper layers can reveal different materials, buried objects, structures or secrets.
- World expansion should support persistence and eventually chunk streaming.

### P5 — Progression expands scale
- Start with bare hands and a tiny capacity.
- Earn value from collected material and discoveries.
- Upgrade tools and carrying systems.
- Later unlock powered equipment, machines, transport and automation.
- Progression must change how the player interacts with terrain, not merely inflate numbers.

### P6 — Playable on a phone first
- Touch controls are designed, not retrofitted: movement, look and dig must work together.
- Essential HUD and controls remain visible in portrait and landscape.
- Performance budgets are defined on real target devices before world scale or effects expand.
- Desktop keyboard/mouse remains a first-class development and play mode.

## 4. Core gameplay loop
1. Explore a sandy area and choose a place to excavate.
2. Aim and dig with a clear tool/action response.
3. Watch sand settle and terrain change.
4. Collect, carry, store or process the material.
5. Sell/use resources and discoveries.
6. Upgrade tools, capacity, mobility or machinery.
7. Reach deeper/larger areas and take on more ambitious excavation.
8. Return to the changed world: holes, channels and discoveries persist.

This loop is a direction, not a claim that every step is implemented today.

## 5. Opening experience — current Alpha 0.6 baseline
- First-person view on a beach with visible ocean and shoreline.
- Bare hands and exactly one grain of starting capacity.
- Aim at a visible grain and remove it individually.
- Return to the Field Buyer and sell.
- Upgrade bag capacity, then acquire a shovel.
- Desktop and touch controls.

Keep the opening simple. Teach the satisfying act of removing a grain before introducing complex systems.

## 6. Longer-term experience
Potential progression, subject to owner approval and playtesting:
- Better hand tools and containers.
- Large-scale digging tools and powered machinery.
- Water channels, ponds, basins, shoreline changes and wet-sand interactions.
- Underground spaces, tunnels, overhangs and controlled collapses.
- Buried resources, fossils, artifacts, structures and environmental storytelling.
- Contracts, challenges, construction/utility systems and automation.
- Larger connected regions, persistent saves and potentially shared/co-op worlds. Co-op is a possible future feature, not an Alpha requirement.

These are candidate directions, not committed features or release promises. Prioritize based on the core digging/water experience first.

## 7. Inspiration and competitive study
Study other games and research for design patterns, not for copying assets, code, branding or proprietary implementation.

### Every Last Grain — Mana
Owner reference: https://mana.gs/play/every-last-grain  
Mana listing: https://mana.gs/game/every-last-grain

The listing describes a first-person incremental game, 1–4 player co-op, keyboard/mouse desktop browser play, starting with one-grain pickup, returning sand to camp to melt into glass and sell, upgrading tools/carriers from small hand tools toward large machines, and uncovering buried treasure/structures as the desert is cleared. It suggests useful patterns for:
- A clear one-grain-to-large-machinery progression.
- A satisfying resource return/processing/sale loop.
- Visible long-term world transformation.
- Shared persistent excavation as a possible future social feature.
- Discovery rewards that make deeper digging meaningful.

It is desktop-focused and should not define SAND REMOVE's mobile controls or technical architecture. Its economy, progression, content and implementation must not be copied.

### Other owner-supplied references
- Dirt Town (Steam): study terrain manipulation, town/world context and progression.
- 50 Trillion Grains of Sand (Steam): study scale, grain removal and player feedback.
- Granularity: https://github.com/msa206/Granularity — inspect source, license and simulation model before proposing reuse.
- Hybrid Grains, Columbia: https://www.cs.columbia.edu/~smith/hybrid_grains/ — study hybrid granular simulation concepts and applicability.
- Research brief: `GRANULAR_PHYSICS_RESEARCH_LEADS.md`.

For every reference, distinguish direct gameplay observation, public technical documentation, source-code evidence and interpretation.

## 8. Non-goals and guardrails
- Do not attempt physically exact simulation of every microscopic grain and every water molecule.
- Do not sacrifice phone usability for desktop-scale visuals or huge unbounded simulation.
- Do not add large progression systems before digging, settling and water are satisfying.
- Do not let Three.js become the authority for inventory, grain state or simulation outcomes.
- Do not claim physical realism beyond validated behavior.
- Do not copy other games' assets, code or distinctive content without rights and owner approval.
- Do not merge/deploy without explicit owner approval.

## 9. Technical principles
- Blood owns authoritative gameplay state, material transitions, inventory/economy and deterministic simulation rules.
- Three.js visualizes state efficiently using instancing/chunking; it does not create a second simulation.
- Browser JavaScript owns input, camera, UI and the adapter/host loop.
- Prefer hybrid methods: exact interaction at the dig target, local granular simulation around changes, and coarser approximations for distant/static terrain.
- Use chunking, level-of-detail, sleeping/stable regions and bounded work to scale the world.
- Profile on actual target devices. Record frame-time percentiles, memory, thermal behavior and workload.

## 10. Current reality vs vision
Current implementation facts live in `PROJECT_STATUS.md` and `ARCHITECTURE.md`. As of the latest documented status:
- The world is a finite 128 × 40 × 240 voxel volume at enlarged 0.045 m gameplay cell pitch.
- Individual grain targeting/removal and bounded local settling exist.
- Water waves/foam are visual only; tide changes, wet-sand interaction and excavation flooding are not implemented.
- The current solver is not a full granular DEM/fluid solver.
- Physical Android performance/acceptance remains unverified.
Do not treat vision statements as implemented features.

## 11. First milestone priorities
1. Close the QA evidence gaps on excavation, water and touch interaction.
2. Establish physical Android performance baseline and budget.
3. Make large, persistent excavation and stable settling convincing.
4. Implement a first end-to-end water-connected hole flooding scenario.
5. Expand world coverage and persistence only after performance is measured.
6. Build a progression slice that rewards meaningful excavation.

## 12. Owner decisions still needed
- Is the core setting permanently a beach/coast, or should it expand into multiple sand environments?
- Is the primary long-term goal a relaxing sandbox, an incremental excavation game, a simulation toy, or a blend? Current draft assumes a blend led by sandbox excavation.
- Should co-op be a future goal, or should the architecture remain single-player until core gameplay is proven?
- What is the preferred balance between realistic granular behavior and satisfying/fast arcade interaction?
- Which discoveries/progression systems feel essential versus optional?
