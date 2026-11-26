---
name: video-production
description: >-
  AI-driven video production — music videos, promo clips, explainers, animated MVs, game trailers.
  Uses opus-video-prompts methodology for Claude-driven animation and lemo-opuscar for music/car
  video production. Integrates with invideo for timeline editing and export. Use when someone
  wants to create any kind of video content with AI assistance.
---

# AI Video Production

> Sources: opus-video-prompts, lemo-opuscar — integrated into AI Super Serum

Create professional videos using AI: music videos, trailers, promo clips, explainers, animated MVs.

---

## Production Pipeline

```
Treatment → Storyboard → Asset Generation → Timeline Assembly → Export
```

### Phase 1 — Treatment
Write 1 page covering:
- **Concept**: What is this video about?
- **Tone**: Dark/upbeat/cinematic/playful?
- **Style**: Live action/animation/motion graphics/pixel art?
- **Duration**: How long?
- **Target**: Where will it be shown?

### Phase 2 — Storyboard
Scene-by-scene breakdown:
```
Scene 1 (0:00-0:03): [description of shot]
  - Camera: Wide establishing shot
  - Action: Character walks in from left
  - Audio: Ambient wind, music begins
  
Scene 2 (0:03-0:08): [description]
  ...
```
**Always get storyboard approved before generating assets.**

### Phase 3 — Asset Generation

#### Animation Assets (p5.js / ClaudeAnimationBase)
Use `pixel-animation` skill for character animation and motion graphics.

#### Video Generation
Use `gemini-api-cli` skill for Veo video generation:
```bash
gemini-api generate-video "a cinematic shot of..." --duration 5s
```

#### Audio
- Voice-over: TTS via Gemini API
- Music: Describe the vibe, generate or license
- SFX: librosa for audio analysis of reference tracks

### Phase 4 — Timeline Assembly (invideo)
Hand off to invideo for professional editing:
```
"I have these clips: [list]. Assemble them in order, add captions, 
match the audio, and export at 1080p."
```

---

## Opus Video Prompts Methodology

From `opus-video-prompts` — battle-tested prompts for Claude-driven video production:

### For Music Videos
```
"You are directing a music video for [song]. 
Storyboard 8 scenes that visualize the lyrics and emotional arc.
Style: [reference]. Duration: [X] seconds.
Focus on: [specific visual elements].
Each scene: describe the shot, camera movement, lighting, action."
```

### For Explainer Videos
```
"Create a 60-second explainer video script for [topic].
Structure: Problem → Solution → How it works → Call to action.
Style: Clean motion graphics, [brand colors].
Narration: [tone]. Timing: Scene breakdown with second markers."
```

### For Game Trailers
```
"You are directing a game trailer for [game name].
Genre: [genre]. Target audience: [demographic].
Scenes to show: gameplay, story moment, boss fight, key mechanic.
Music: [describe energy/tempo].
Pacing: [fast cuts / slow dramatic / mixed]."
```

---

## lemo-opuscar — Music & Car Video Production

**Source:** `https://github.com/lemo-ai/lemo-opuscar`

The lemo-opuscar project specializes in music video and automotive video production.

### Setup
```bash
# Extract first
Expand-Archive "https://github.com/lemo-ai/lemo-opuscar" -DestinationPath "d:\gems\ata 5\dead island2\AI-SuperSerum\_extracted\lemo-opuscar-main"
```

### Key Files
- `DIRECTOR.md` — Director's guide for AI video production
- `CLAUDE.md` — Claude-specific instructions
- `.claude-plugin/marketplace.json` — Plugin configuration

---

## Audio Analysis with librosa

**Library path:** `https://github.com/librosa/librosa`

Use librosa to analyze reference tracks for music video sync:

```python
import librosa
import numpy as np

# Load audio
y, sr = librosa.load("reference_track.mp3")

# Get BPM for video sync
tempo, beats = librosa.beat.beat_track(y=y, sr=sr)
print(f"BPM: {tempo:.1f}")

# Beat timestamps (for cut points)
beat_times = librosa.frames_to_time(beats, sr=sr)
print("Cut points:", beat_times[:10])

# Energy for intensity mapping
rms = librosa.feature.rms(y=y)[0]
times = librosa.frames_to_time(range(len(rms)), sr=sr)

# Spectral features for mood analysis
spectral_centroid = librosa.feature.spectral_centroid(y=y, sr=sr)[0]
```

### Install librosa
```bash
pip install librosa
# Or via uv:
uv pip install librosa
```

---

## FreeLLMAPI — Free LLM Access

**Location:** `FreeLLMAPI (Electron app � see docs/TOOLS-CATALOG.md)`

An Electron app providing free API access to various LLMs. Extract and run `FreeLLMAPI.exe`
to get a local API server for video generation and other AI tasks.

```powershell
# Extract
Expand-Archive "FreeLLMAPI (Electron app � see docs/TOOLS-CATALOG.md)" -DestinationPath "./FreeLLMAPI"
# Run
"./FreeLLMAPI\FreeLLMAPI.exe"
```
