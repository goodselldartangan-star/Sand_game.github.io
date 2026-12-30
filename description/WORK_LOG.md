# Work Log

## Alpha 0.5 — vision alignment (working branch)

- Inspected the Alpha 0.4 main-branch WebGL screenshots. They showed a steep, regular mound filling almost the entire view; the waterline was hidden by the ground plane, there was no first-person hand/tool, and the Field Buyer was already in reach from spawn.
- Added a textured beach ground ending at the shore, darker wet-sand band, visible ocean plane, animated foam lines and procedural sky gradient.
- Added a camera-attached first-person bare hand. A collected grain appears in the hand; buying the shovel displays a held shovel model.
- Moved the Field Buyer outside the starting interaction radius. The opening task is now to remove a grain and travel to sell.
- Reduced and varied the grain particle geometry for a less regular pebble-like appearance.
- Expanded the finite test volume from 96 × 48 × 96 to 144 × 64 × 216 and changed Blood generation to use a low base across the section plus two overlapping rises, rather than one steep symmetrical pile.
- Bumped save schema to v5; Alpha 0.4 preserves economy but regenerates its smaller volume.
- Fixed singular/plural text for the one-grain starting bag and total.
- Added voxel-to-instance mappings and local swap-delete sync for the 13 × 13 × 64-cell region affected by excavation/settling. The complete volume is no longer scanned/rebuilt for every dig.
- Extended Playwright WebGL checks for opening beach composition, first-person hand, held grain, buyer distance, desktop/mobile UI, progression and local sync bounds.
- JavaScript syntax checks passed in the local source folder. Full Blood/WASM/WebGL CI and screenshots are pending on the branch.
