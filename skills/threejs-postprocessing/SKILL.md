---
name: threejs-postprocessing
description: >-
  Build 3D WebGL/WebGPU scenes with Three.js and apply GPU post-processing effects using
  @react-three/postprocessing (Bloom, SSAO, N8AO, Glitch, ChromaticAberration, DepthOfField,
  Kuwahara, Shockwave, ToneMapping, custom shaders). Bundled with all 43 effect references.
  Use when building 3D web apps, React Three Fiber scenes, or GPU shader pipelines.
---

# Three.js + GPU Post-Processing

> Sources: `three.js-dev.zip` + `react-postprocessing-master.zip`

Build interactive 3D scenes with **Three.js** and compose high-performance fullscreen GPU effect passes with **`@react-three/postprocessing`** (powered by `postprocessing`).

---

## Install

```bash
npm install three @react-three/fiber @react-three/drei @react-three/postprocessing postprocessing
```

---

## Core Three.js Architecture

1. **Renderer:** Enable `antialias: true` (or use `SMAA`/`FXAA` in `EffectComposer`), `toneMapping = THREE.ACESFilmicToneMapping`, and `dpr={[1, 2]}`.
2. **Lighting:** Combine an `Environment` / HDRI or `HemisphereLight` with a shadow-casting `DirectionalLight`.
3. **Assets:** Load compressed `.glb` (`DRACOLoader` / `useGLTF`) exported from Blender (`blender-3d` skill).
4. **Cleanup:** Dispose geometries, materials, and textures on unmount.

---

## GPU Post-Processing Stack

`EffectComposer` automatically merges compatible effects into minimal render passes using a single fullscreen triangle and WebGL2 MSAA:

```jsx
import { Canvas } from '@react-three/fiber'
import { EffectComposer, Bloom, N8AO, Vignette, ToneMapping } from '@react-three/postprocessing'
import { ToneMappingMode } from 'postprocessing'

export function Scene({ children }) {
  return (
    <Canvas shadows dpr={[1, 2]}>
      {children}
      <EffectComposer multisampling={4}>
        <N8AO aoRadius={0.5} intensity={1.2} />
        <Bloom mipmapBlur luminanceThreshold={1.0} intensity={0.8} />
        <Vignette offset={0.2} darkness={0.6} />
        <ToneMapping mode={ToneMappingMode.ACES_FILMIC} />
      </EffectComposer>
    </Canvas>
  )
}
```

---

## Bundled Effect References (43 Docs in `references/`)

- **Lighting & Glow:** `bloom.mdx`, `selective-bloom.mdx`, `god-rays.mdx`, `lensflare.mdx`, `n8ao.mdx`, `ssao.mdx`
- **Camera & Lens:** `depth-of-field.mdx`, `autofocus.mdx`, `tilt-shift.mdx`, `tilt-shift-2.mdx`, `lens-distortion.mdx`, `chromatic-aberration.mdx`, `vignette.mdx`
- **Stylized & Retro:** `ascii.mdx`, `pixelation.mdx`, `halftone.mdx`, `dot-screen.mdx`, `kuwahara.mdx`, `linocut.mdx`, `scanline.mdx`, `glitch.mdx`, `shockwave.mdx`, `water.mdx`
- **Color & AA:** `tone-mapping.mdx`, `lut.mdx`, `hue-saturation.mdx`, `brightness-contrast.mdx`, `sepia.mdx`, `color-average.mdx`, `color-depth.mdx`, `smaa.mdx`, `fxaa.mdx`
- **Core:** `effect-composer.mdx`, `effect-group.mdx`, `selection.mdx`, `custom-effects.mdx`, `depth-picking.mdx`
