# Study: Android Web Performance & Acceptance

## Device coverage
Test at least one low-to-mid-range Android phone and one recent high-end phone in current Chrome. Record exact model, Android version, Chrome version, display resolution, and battery/thermal state.

## Initial targets
- 60 FPS target on supported devices; record 95th-percentile frame time.
- No sustained input lag or missed touch actions.
- Smooth resize/orientation changes and safe-area handling.
- Save/load survives page refresh.
- No uncaught console errors or WASM/graphics context loss.
- Test both portrait and landscape.

## Measurements
Capture CPU/GPU frame time, memory, terrain update cost, collision rebuild cost, save payload size, and long-session thermal throttling.

## Hosting
Deploy with HTTPS before PWA install tests. Verify manifest, service worker, offline shell, and add-to-home-screen behavior independently from game logic.
