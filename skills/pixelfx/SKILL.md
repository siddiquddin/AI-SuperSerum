---
name: pixelfx
description: >-
  Make pixel art effects and sprite animations using the pixelfx library (244 ready-made
  effects: fire, explosions, water, ice, lightning, sci-fi, melee, impacts, projectiles,
  arcane, holy, shadow, weather, UI, pickups, transitions, critters). Drop into Phaser,
  PixiJS, Godot, Unity, three.js or plain canvas. Draft → render → look → refine loop.
  Located at: ./vendor/pixelfx (clone via: git clone https://github.com/patch-gg/pixelfx)
compatibility: Node 18+. ffmpeg optional for GIF/MP4 previews.
---

# pixelfx — Pixel Art VFX

> Source: pixelfx by Hugo Duprez method, patch.gg — integrated into AI Super Serum

244 pixel art effects as code. Each effect = one file `src/fx/<category>/<name>.js`.
No images. No external dependencies. Recolorable, mirrorable, exportable as sprite sheets.

**Library path:** `./vendor/pixelfx (clone via: git clone https://github.com/patch-gg/pixelfx)`

---

## Effect Categories (244 total)

| Category | Count | Examples |
|---|---|---|
| moves | 12 | arrow shot, dash strike, fireball throw, ground pound |
| fire | 12 | brazier, campfire, candle, fire tornado |
| explosions | 12 | barrel explosion, big explosion, firework burst |
| water | 12 | bubbles, fountain, geyser, rain splash |
| ice | 10 | blizzard vortex, freeze, frost nova, ice lance |
| lightning | 11 | chain lightning, charge up, plasma ball |
| sci-fi | 12 | emp blast, force field, glitch, hologram |
| melee | 12 | claw swipe, dagger flurry, hammer smash |
| impacts | 11 | critical hit, ground slam, hit flash |
| projectiles | 13 | arrow, bullet tracer, homing missile |
| spawn & death | 10 | coin drop, disintegrate, poof, respawn beam |
| arcane | 12 | arcane beam, arcane orb, blink in/out |
| holy | 10 | blessing, divine shield, halo, heal |
| shadow | 12 | black hole, curse, dark explosion, eclipse |
| status | 13 | bleeding, burning, charmed, frozen |
| nature | 13 | acid splash, earth spike, poison cloud |
| weather | 12 | aurora, blizzard, cherry blossoms, fireflies |
| ui | 12 | achievement, combo counter, confetti, crit number |
| pickups | 11 | chest open, coin spin, gem spin, heart pickup |
| transitions | 10 | blinds, burn away, crt off, glitch wipe |
| critters | 12 | bat, bird, butterfly, flying skull |

---

## Workflow

### Step 1 — Find an existing effect first
```bash
cd "./vendor/pixelfx (clone via: git clone https://github.com/patch-gg/pixelfx)"
node tools/list.mjs <words>   # e.g. "frost", "slash loop"
```
Check `docs/CATALOG.md` for the full list.

### Step 2 — Render and look at it
```bash
node tools/render.mjs fire/torch
# Writes records/fire/torch/contact.png — open this PNG to see the effect
```

### Step 3 — Customize with options (try before editing code)
```bash
node tools/render.mjs fire/torch --opts '{"palette":["#102","#215","#43a","#8cf","#fff"]}'
```
Options: `palette`, `seed`, `flip`, `angle`, `light`, plus each effect's own knobs in `meta.options`.

### Step 4 — Use in a game
```js
import { createFrame, clearFrame, createFx, composite } from "pixelfx";
import * as frostNova from "pixelfx/fx/ice/frost-nova";

const frame = createFrame(320, 180);
const fx = createFx(frostNova, { x: hero.x, y: hero.y, flip: hero.facing < 0 });

// every tick:
fx.update(dt);
clearFrame(frame);
fx.draw(frame, "back");   // behind characters
drawCharacters();
fx.draw(frame, "front");
composite(frame, img.data, background);
ctx.putImageData(img, 0, 0);
if (fx.done()) removeIt();
```

### Step 5 — Creating a new effect (draft → refine loop)
1. Create `src/fx/<category>/<name>.js` following the pattern of existing effects
2. Render immediately: `node tools/render.mjs <category>/<name>`
3. Look at the PNG contact sheet — trust your eyes
4. Refine. Repeat until it looks hand-animated.
5. Never one-shot. Always draft → render → look → refine.

### Export sprite sheets
```bash
node tools/sheet.mjs fire/torch --size 32 --frames 12
# Writes sprite sheet PNG for Godot, Unity, Phaser, etc.
```

---

## Palette Reference

Built-in palettes in `src/core/color.js`:
`fire` `ember` `lava` `smoke` `dust` `ice` `water` `electric` `volt` `poison`
`holy` `heal` `arcane` `shadow` `blood` `earth` `stone` `gold` `leaf` `wood`
`metal` `bone` `neon` `cyber` `matrix` `candy` `night`

Blue fire example: `{"palette": PAL.ice}`
