---
name: ai-filmmaking
description: >-
  Direct complete AI-generated films, music videos, and stylized motion pieces using the
  Lemo OpusCar directing methodology: TREATMENT.md (3 candidate structures, logline, shot list,
  beat sheet, cue map, sound design table), style frames, Kokoro TTS, and procedural instruments.
  Use when directing multi-scene AI films, music videos, or stylized motion documentaries.
---

# AI Filmmaking & Directing (Lemo OpusCar)

> Source: `lemo-opuscar-main.zip`

A full directing system for AI-generated films and music videos — enforcing **treatment-first** storytelling, shot lists, beat sheets, sound design tables, and style frames before writing a single line of render code.

---

## Mandatory Directing Pipeline

1. **Write `TREATMENT.md` first** (see `references/DIRECTOR.md`):
   - **3 Candidate Structures** → pick the non-cliché one and explain why
   - **Logline & Arc** → 1 sentence + setup → turn → ending
   - **Shot List** → framing, angle, camera move, duration, and *why*
   - **Beat Sheet** → second-by-second progression
   - **Cue Map** → tempo, bar grid, instrumentation, exact beat for every cut & subtitle
   - **Sound Design Table** → ambience bed, foley, music state per section
   - **Subtitle & Title Design** → typography matched to the visual style
2. **Prove the Look:**
   - Characters: model sheet (turnaround, 3–4 expressions, 2–3 key poses, palette) + 2 style frames
   - Non-character: 3 style frames including the signature shot
3. **Compose & Render:** Follow `references/TECHNIQUE.md` and `references/DESIGN.md`.

---

## Bundled References (`references/`)

- `DIRECTOR.md` — Complete directing & treatment specification
- `TECHNIQUE.md` — Rendering, camera, and visual craft techniques
- `MY-STYLES.md` — Visual style catalog
- `DESIGN.md` — Styleboard design rules
- `INSTRUMENTS.md` — Procedural audio & instrument synthesis guide
- `KOKORO-SOURCES.md` — Local TTS voice sources
