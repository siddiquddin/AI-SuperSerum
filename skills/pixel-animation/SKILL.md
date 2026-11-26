---
name: pixel-animation
description: >-
  Animate characters, create music videos, motion graphics, and p5.js-based animations.
  Uses ClaudeAnimationBase (p5.js + p5.brush) for character animation, react-postprocessing
  for GPU visual effects in React Three Fiber scenes, and opus-video-prompts for AI-driven
  video production. Use when someone wants animated characters, motion graphics, music videos,
  or GPU visual effects for 3D React apps.
---

# Pixel Animation & Motion Graphics

> Sources: ClaudeAnimationBase, react-postprocessing, opus-video-prompts — integrated into AI Super Serum

---

## 1. Character Animation with p5.js (ClaudeAnimationBase)

**Library path:** `./vendor/ClaudeAnimationBase (clone via: git clone https://github.com/anthropics/ClaudeAnimationBase)`

### What it is
A starter kit for animating characters in p5.js and p5.brush. Based on the PDoom music video methodology.

### Setup
```bash
cd "./vendor/ClaudeAnimationBase (clone via: git clone https://github.com/anthropics/ClaudeAnimationBase)"
npm install
node render.mjs   # renders frames
```

### The Methodology
1. **Get the storyboard first** — make the AI give you a storyboard before it writes any code.
2. Use `p5.brush` for organic, hand-drawn-looking strokes.
3. GPU check: `node gpu_probe.mjs` — determines rendering strategy.
4. `studio.html` — live preview in browser.

### Animation Loop Pattern
```js
// p5.js sketch pattern
let frame = 0;
function draw() {
  background(0);
  
  // Character state machine
  if (frame < 60) {
    drawCharacterWalkIn();
  } else if (frame < 120) {
    drawCharacterAction();
  }
  
  frame++;
}
```

### Key Reference
Read `ANIMATION_GUIDE.md` in the ClaudeAnimationBase folder for detailed prompting strategies.

---

## 2. GPU Post-Processing (react-postprocessing)

**Library path:** `npm install @react-three/postprocessing`

### What it is
React bindings for the `postprocessing` library — GPU effects for React Three Fiber scenes.

### Install
```bash
npm install @react-three/postprocessing
```

### Usage
```jsx
import { EffectComposer, Bloom, ChromaticAberration, Glitch } from '@react-three/postprocessing'
import { BlendFunction } from 'postprocessing'

function Scene() {
  return (
    <>
      <Canvas>
        <mesh>...</mesh>
        <EffectComposer>
          <Bloom intensity={1.5} luminanceThreshold={0.3} />
          <ChromaticAberration offset={[0.002, 0.002]} />
          <Glitch delay={[1.5, 3.5]} duration={[0.6, 1.0]} />
        </EffectComposer>
      </Canvas>
    </>
  )
}
```

### Available Effects
`Bloom` · `ChromaticAberration` · `Glitch` · `Noise` · `Vignette` · `DepthOfField`
`SSAO` · `SMAA` · `ToneMapping` · `HueSaturation` · `BrightnessContrast`
`Scanline` · `Pixelation` · `DotScreen` · `ColorAverage`

### Why postprocessing over three/examples?
Automatically merges effects into minimal render passes → significant performance gain.
Single triangle fullscreen fills → better GPU rasterization. WebGL2 MSAA built-in.

---

## 3. AI Video Production (opus-video-prompts)

**Reference path:** `https://github.com/joeseesun/opus-video-prompts`

### What it is
A curated collection of prompts for video production with Claude Opus. Music videos, explainers,
promo videos, 3D game demos, animated MVs.

### Production Workflow
1. **Plan first** — write a treatment: concept, scenes, mood, style
2. **Storyboard** — get scene-by-scene breakdown before any code/generation
3. **Generate assets** — frames, audio, effects using the right tool per asset type
4. **Composite** — assemble in timeline order
5. **Export** — final MP4/GIF

### Prompt Engineering for Video
- Describe the **motion** not just the content ("camera pulls back to reveal")
- Specify **duration** and **timing** ("3 seconds, slow zoom")
- Use **emotional tone** ("tense, noir lighting")
- Reference existing works ("like a Studio Ghibli rain scene")

### Linking to invideo
For final assembly and export, use the `invideo` skill (already installed).
