# Granular Physics Research Leads — SAND REMOVE

## Purpose
A bounded research brief for a future **Research / Granular Physics Specialist**. These are leads supplied by the project owner, not vetted recommendations or evidence that any project is technically suitable.

The research task should identify transferable ideas for granular settling, pile stability, excavation, grain interaction and mobile-friendly simulation. Keep this work separate from QA-PILOT-002: research may inform future design, but it must not influence the independent QA verdict on the current build.

## Owner-supplied leads
1. **Dirt Town** — Steam game. Investigate publicly observable gameplay and developer-published technical material, if any. No implementation details should be inferred from appearance alone.
2. **Granularity** — https://github.com/msa206/Granularity
3. **Every Last Grain - Mana** — game. Identify the exact title/developer/source before drawing conclusions; do not assume the name identifies a particular simulation technique.
4. **Hybrid Grains** — Columbia University research page: https://www.cs.columbia.edu/~smith/hybrid_grains/
5. **50 Trillion Grains Of Sand** — Steam game. Investigate public gameplay/developer material; visual similarity is not proof of shared mechanics.

## Research questions
- Which projects simulate individual grains, cellular/voxel occupancy, particles, continuum fields, or hybrid methods?
- How are contact support, repose angle, avalanches, diagonal movement, compaction and stable piles handled?
- How are excavated cavities, overhangs, tunnels and collapse represented?
- How are water, saturation, cohesion or fluid coupling represented, if at all?
- What is the computational cost and likely mobile suitability? What is measured versus merely claimed?
- Are source code, papers, demos or technical talks available? What licenses and reuse restrictions apply?
- Which concepts could be prototyped within SAND REMOVE's current Blood-owned simulation authority and Three.js instanced rendering boundary?
- What is the smallest low-risk experiment that could improve realism without exceeding the mobile performance budget?

## Required evidence and output
- Link every primary source and record access date and relevant version.
- Separate directly verified facts, developer claims, visual observations and specialist interpretation.
- Do not infer algorithms from gameplay footage alone.
- Compare approaches in a concise table: representation, strengths, limitations, evidence quality, implementation cost, mobile risk and relevance to SAND REMOVE.
- Recommend at most 2–3 experiments, each with measurable acceptance criteria and a rollback path.
- Do not copy code or assets without checking license and provenance.
- Do not modify production code, merge or deploy. Return a research handoff for the coordinator.
