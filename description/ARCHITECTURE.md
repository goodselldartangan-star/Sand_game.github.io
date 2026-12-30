# Architecture

## Platform
Android phone browser first, desktop browser as a development convenience. Serve as a static site; HTTPS is required for production PWA installation and service-worker behavior.

## Layers
1. Browser shell: canvas, touch controls, safe-area layout, PWA lifecycle.
2. Game presentation: first-person camera, UI, tool visuals, scene renderer.
3. Gameplay authority: inventory, excavation transactions, sale, upgrades, contracts, persistence.
4. Terrain data: chunked authoritative terrain and excavation records.
5. Local simulation: near-player sand motion, settling, collapse, water interaction.
6. Progression: equipment, capacity, new areas, automation, prestige (still under design).

## Blood target
Move deterministic gameplay and simulation rules into Blood. Compile the Blood core to WebAssembly and use a thin browser adapter. Keep browser graphics/input separate from game rules. The current alpha's browser logic is a temporary JavaScript adapter; the Blood file is a draft until verified and connected.

## Performance principles
- Never create one scene object per inventory grain.
- Keep gameplay quantities exact; visuals may be representative.
- Use chunked terrain and local simulation around the player.
- Profile on mid-range Android hardware before selecting expensive terrain techniques.
