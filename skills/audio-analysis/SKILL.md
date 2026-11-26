---
name: audio-analysis
description: >-
  Analyze music and audio files in Python using librosa: extract BPM/tempo, beat timestamps
  for video cut-syncing, onset strength, RMS energy curves, mel spectrograms, MFCCs, and
  chroma/harmonic features. Use when syncing animations/videos to music or building audio DSP pipelines.
---

# Audio & Music Analysis (librosa)

> Source: `librosa-main.zip`

Extract musical timing, energy, and spectral features in Python to drive beat-synced animations, video cuts, and audio-reactive visuals.

---

## Install

```bash
pip install librosa numpy soundfile
```

---

## Ready-to-Run Beat Sync Script

Run the bundled [`references/librosa-beat-sync.py`](references/librosa-beat-sync.py) on any MP3/WAV:

```bash
python skills/audio-analysis/references/librosa-beat-sync.py song.mp3
```

Outputs JSON with `bpm`, `duration_sec`, `beat_count`, `beat_times_sec` (exact cut timestamps), `peak_energy`, and `mean_onset_strength`.

---

## Core librosa Patterns

```python
import librosa
import numpy as np

y, sr = librosa.load("track.mp3")

# 1. Tempo & Beat Grid
tempo, beat_frames = librosa.beat.beat_track(y=y, sr=sr)
beat_times = librosa.frames_to_time(beat_frames, sr=sr)

# 2. Harmonic / Percussive Separation (isolate drums vs melody)
y_harmonic, y_percussive = librosa.effects.hpss(y)

# 3. RMS Energy (drive glow/scale reactivity)
rms = librosa.feature.rms(y=y)[0]

# 4. Mel Spectrogram & Chroma
mel = librosa.feature.melspectrogram(y=y, sr=sr, n_mels=128)
chroma = librosa.feature.chroma_cqt(y=y_harmonic, sr=sr)
```
