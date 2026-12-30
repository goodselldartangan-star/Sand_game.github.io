# Game

SAND REMOVE is a mobile-first browser prototype. It is dependency-free and runs from a static web server.

## Run
From this directory:

```sh
python3 -m http.server 8000
```

Visit `http://localhost:8000/`. For Android testing, serve it over HTTPS or use a local HTTPS development host.

## Controls
- Desktop: WASD / arrow keys to move; drag the play area to look; F to dig; E to use the buyer when close.
- Touch: use the left movement pad; drag the scene to look; tap DIG to collect; approach the blue buyer and tap SELL.

## First-loop design
The starting bag capacity is exactly one grain. A successful DIG collects one gameplay grain; a full bag stops collection. Selling gives one credit per grain. The first capacity upgrade costs one credit and increases capacity to five.

## Scope and limitations
This alpha tests touch navigation, aiming, one-grain collection, inventory limits, selling, and capacity progression. The terrain marks are visual excavation cues, not full granular physics. Save behavior is local to the current browser profile. There are no accounts or multiplayer services.

The browser demo currently uses JavaScript. `blood/sand_core.blood` is the intended engine-independent gameplay core, but has not yet been compiled to WASM or integrated.
