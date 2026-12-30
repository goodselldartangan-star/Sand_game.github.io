# Project Status — Alpha 0.1

**Current milestone:** First playable browser loop.

## Done
- Android-first responsive browser shell and canvas scene.
- First-person-style look and movement controls.
- One-grain starting capacity and one grain per DIG press.
- Full bag blocks additional collection.
- Field Buyer station and physical sell interaction (approach, open buyer, dump bag).
- One credit per grain; first capacity upgrade costs $1 and raises capacity to 5.
- Local save for browser state.
- Separate draft Blood inventory module.
- Contributor guide, decisions, architecture, task board, and studies.

## Not done / not verified
- The current game logic runs in browser JavaScript; Blood is not yet compiled to WASM or wired into the page.
- Blood source has not been checked with a pinned compiler release.
- Terrain craters are visual cues, not full granular sand simulation.
- No real Android device/browser acceptance test has been completed.
- No production hosting, HTTPS domain, or PWA install test has been completed.
- Headless screenshot/browser automation has not been completed.

## Verification
- `node --check` for the JavaScript modules in the Alpha 0.1 bundle.
- `npm test`: 8 game-logic tests passed in the bundle.
- Retest on an actual Android phone before calling the prototype mobile-verified.
