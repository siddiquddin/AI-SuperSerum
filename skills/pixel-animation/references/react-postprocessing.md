# GPU Post-Processing with `@react-three/postprocessing`

React bindings for `postprocessing` — merges effects into minimal fullscreen passes with WebGL2 MSAA built-in.

## Install

```bash
npm install three @react-three/fiber @react-three/postprocessing postprocessing
```

## Production Effect Stack

```jsx
import { Canvas } from '@react-three/fiber'
import {
  EffectComposer,
  Bloom,
  ChromaticAberration,
  Vignette,
  Noise,
} from '@react-three/postprocessing'
import { BlendFunction } from 'postprocessing'

export function PostProcessedScene({ children }) {
  return (
    <Canvas dpr={[1, 2]}>
      {children}
      <EffectComposer multisampling={4}>
        <Bloom intensity={1.2} luminanceThreshold={0.4} mipmapBlur />
        <ChromaticAberration offset={[0.0015, 0.0015]} />
        <Noise opacity={0.03} blendFunction={BlendFunction.OVERLAY} />
        <Vignette eskil={false} offset={0.15} darkness={0.7} />
      </EffectComposer>
    </Canvas>
  )
}
```

## Available Effects

`Bloom` · `ChromaticAberration` · `Glitch` · `Noise` · `Vignette` · `DepthOfField` · `SSAO` · `SMAA` · `ToneMapping` · `HueSaturation` · `BrightnessContrast` · `Scanline` · `Pixelation` · `DotScreen` · `ColorAverage`
