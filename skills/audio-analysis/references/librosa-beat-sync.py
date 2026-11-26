"""
librosa-beat-sync.py — Extract BPM, beat cut timestamps, and RMS energy
for syncing AI-generated animations and video edits to music.

Usage:
    pip install librosa
    python librosa-beat-sync.py path/to/audio.mp3
"""
import json
import sys
import librosa
import numpy as np


def analyze(audio_path: str) -> dict:
    y, sr = librosa.load(audio_path)
    tempo, beats = librosa.beat.beat_track(y=y, sr=sr)
    beat_times = librosa.frames_to_time(beats, sr=sr)
    rms = librosa.feature.rms(y=y)[0]
    onset_env = librosa.onset.onset_strength(y=y, sr=sr)

    return {
        "bpm": round(float(np.atleast_1d(tempo)[0]), 2),
        "duration_sec": round(float(librosa.get_duration(y=y, sr=sr)), 2),
        "beat_count": int(len(beat_times)),
        "beat_times_sec": [round(float(t), 3) for t in beat_times],
        "peak_energy": round(float(np.max(rms)), 4),
        "mean_onset_strength": round(float(np.mean(onset_env)), 4),
    }


if __name__ == "__main__":
    if len(sys.argv) < 2:
        print("Usage: python librosa-beat-sync.py <audio_file>", file=sys.stderr)
        sys.exit(1)
    print(json.dumps(analyze(sys.argv[1]), indent=2))
