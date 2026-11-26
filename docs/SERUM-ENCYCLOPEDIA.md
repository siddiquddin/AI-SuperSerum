# 🧬 AI Super Serum — Complete Package Encyclopedia

Every single package from the original **13-archive AI Super Serum** is mapped below with its exact powers, bundled files, and usage details.

---

## 1. `superpowers-main.zip` → `skills/superpowers/`
- **What it is:** Complete disciplined software engineering methodology by Jesse Vincent (`obra/superpowers` v7.0.2).
- **Core Powers:**
  - **Brainstorming & Spec Extraction:** Forces clarifying questions and digestible spec sign-off before any code is written.
  - **Implementation Planning:** Writes step-by-step plans (`docs/superpowers/plans/`) clear enough for any engineer to execute.
  - **Strict TDD (Red-Green-Refactor):** Iron Law — *no production code without a failing test first*.
  - **Subagent-Driven Development:** Dispatches isolated subagents per task, reviews outputs, and enforces verification before completion.
  - **Systematic Debugging & Git Worktrees:** Root-cause tracing, condition-based waiting, and isolated branch workflows.
- **Bundled Here:** `SKILL.md` + all 15 sub-skills in `skills/superpowers/modules/` + `references/antigravity-tools.md`.

---

## 2. `diagram-design-main.zip` → `skills/diagram-design/`
- **What it is:** Editorial HTML + inline SVG diagram generator (`cathrynlavery/diagram-design` v2.6).
- **Core Powers:**
  - **52 Visual Diagram Types:** Architecture, Architecture Delta, Sequence, State Machine, ER/Data Model, Flowchart, Swimlane, Gantt, Wardley Map, Sankey, Treemap, Heatmap, Kanban, Service Blueprint, UML Class, Database Schema, and more.
  - **Zero Mermaid Slop:** Outputs single self-contained HTML files with crisp inline SVG, editorial typography, and 1–2 coral (`#bf4520`) focal nodes.
  - **Import Support:** Converts `.drawio`, Mermaid, `.excalidraw`, and PlantUML into clean editorial HTML/SVG.
- **Bundled Here:** `SKILL.md` + all 52 type specs and style guides in `skills/diagram-design/references/` + `scripts/`.

---

## 3. `pixelfx-main.zip` → `skills/pixelfx/`
- **What it is:** Procedural pixel art VFX engine & sprite-sheet exporter (`patch-gg/pixelfx`).
- **Core Powers:**
  - **244 Ready-Made Effects** across 21 categories: `moves`, `fire`, `explosions`, `water`, `ice`, `lightning`, `sci-fi`, `melee`, `impacts`, `projectiles`, `spawn`, `arcane`, `holy`, `shadow`, `status`, `nature`, `weather`, `ui`, `pickups`, `transitions`, `critters`.
  - **Live Recoloring & Sprite Sheets:** Built-in `PAL` color ramps (`fire`, `ice`, `arcane`, `neon`, `cyber`, etc.), mirror/angle/seed options, and sprite-sheet export for Godot, Unity, Phaser, PixiJS, or Canvas.
  - **Draft → Render → Look → Refine Loop:** Built-in Node.js PNG contact-sheet renderer.
- **Bundled Here:** Full working engine in `skills/pixelfx/engine/` (`src/`, `tools/list.mjs`, `tools/render.mjs`, `tools/sheet.mjs`, `docs/CATALOG.md`).

---

## 4. `ClaudeAnimationBase-main.zip` → `skills/pixel-animation/`
- **What it is:** Character & motion graphics animation starter kit built on `p5.js` and `p5.brush`.
- **Core Powers:**
  - **Storyboard-First Animation:** Enforces scene-by-scene storyboarding before coding frames.
  - **Hand-Drawn Aesthetics:** Uses `p5.brush` for organic strokes + `studio.html` for live browser preview + `gpu_probe.mjs` and `render.mjs` for frame rendering.
- **Bundled Here:** Full starter kit in `skills/pixel-animation/animation-base/` (`ANIMATION_GUIDE.md`, `studio.html`, `render.mjs`, `gpu_probe.mjs`, `src/`).

---

## 5. `react-postprocessing-master.zip` + 6. `three.js-dev.zip` → `skills/threejs-postprocessing/`
- **What they are:** The **Three.js** WebGL/WebGPU 3D engine combined with **`@react-three/postprocessing`** (pmndrs's GPU fullscreen effect composer).
- **Core Powers:**
  - **3D Web Scenes:** GLTF/DRACO asset loading, ACES Filmic tone mapping, physically based lighting, and memory-safe disposal.
  - **43 GPU Post-Processing Effects:** `Bloom`, `SelectiveBloom`, `N8AO`, `SSAO`, `GodRays`, `DepthOfField`, `Autofocus`, `ChromaticAberration`, `Glitch`, `Shockwave`, `Kuwahara`, `Pixelation`, `ASCII`, `Halftone`, `Scanline`, `LUT`, `ToneMapping`, `SMAA`, `FXAA`, and custom shader passes.
- **Bundled Here:** `SKILL.md` + all 43 `.mdx` effect documentation files in `skills/threejs-postprocessing/references/`. *(Install runtime via `npm install three @react-three/fiber @react-three/postprocessing`.)*

---

## 7. `firecrawl-main.zip` → `skills/web-scraping/`
- **What it is:** Web-to-Markdown knowledge infrastructure (`firecrawl/firecrawl`).
- **Core Powers:**
  - **Firecrawl Local:** Single Rust binary (`cargo install firecrawl-local`) — no database, queue, or Docker required.
  - **Scrape, Crawl & Map:** Turns single pages or entire documentation domains into clean LLM-ready Markdown, extracts structured JSON via schemas, and runs as an MCP server (`firecrawl-local mcp`).
- **Bundled Here:** `SKILL.md` + full `apps/local` CLI/MCP reference in `skills/web-scraping/references/firecrawl-local.md`.

---

## 8. `mcp-for-blender-main.zip` → `skills/blender-3d/`
- **What it is:** Model Context Protocol bridge for Blender (`ahujasid/mcp-for-blender`).
- **Core Powers:**
  - **Natural-Language 3D Modeling:** Create meshes, apply PBR/glass/neon materials, configure Cycles/EEVEE lighting, add modifiers, keyframe animations, and export `.glb`/`.fbx` directly from your AI agent.
  - **Viewport & Guides:** Includes `bpy`, `materials`, `rigging`, `animation`, `retopology`, `level-design`, and `scene` guides.
- **Bundled Here:** Full Python MCP server & Blender `addon.py` in `skills/blender-3d/mcp-server/`.

---

## 9. `opus-video-prompts-main.zip` → `skills/video-production/`
- **What it is:** Curated AI video production prompt library & case studies (`joeseesun/opus-video-prompts`).
- **Core Powers:**
  - **18 Production Templates:** SaaS launch videos, 15s motion showreels, line-art history explainers, 3D Three.js demos, UI morph loops, Remotion promos, and pixel wizard animations.
  - **End-to-End Pipeline:** Treatment → Storyboard → Asset Generation → Timeline Assembly → Export.
- **Bundled Here:** `SKILL.md` + all 18 prompt templates & `cases.json` in `skills/video-production/prompts/`.

---

## 10. `lemo-opuscar-main.zip` → `skills/ai-filmmaking/`
- **What it is:** Full AI Film & Music Video Directing Studio (`lemo-opuscar`).
- **Core Powers:**
  - **Treatment-First Directing:** Enforces 3 candidate structures, logline & arc, shot list with camera rationale, second-by-second beat sheet, tempo cue map, sound design table, and style frames.
  - **Audio & TTS Integration:** Includes procedural instrument guides and Kokoro local TTS voice sources.
- **Bundled Here:** `SKILL.md` + `DIRECTOR.md`, `TECHNIQUE.md`, `MY-STYLES.md`, `DESIGN.md`, `INSTRUMENTS.md`, `KOKORO-SOURCES.md` in `skills/ai-filmmaking/references/`.

---

## 11. `librosa-main.zip` → `skills/audio-analysis/`
- **What it is:** Python music and audio DSP library (`librosa/librosa`).
- **Core Powers:**
  - **Beat-Synced Video & VFX:** Extracts BPM, exact beat cut timestamps, onset strength, RMS energy curves, harmonic/percussive separation (HPSS), mel spectrograms, and chroma features.
- **Bundled Here:** `SKILL.md` + ready-to-run [`librosa-beat-sync.py`](../skills/audio-analysis/references/librosa-beat-sync.py).

---

## 12. `AFFiNE-canary.zip` → `skills/affine-workspace/`
- **What it is:** Local-first, open-source collaborative workspace (`toeverything/AFFiNE`) uniting Notion-style docs, Miro-style infinite whiteboards (Edgeless mode), and structured databases.
- **Core Powers:**
  - **Dual Page + Canvas Workflow:** Store specs, scraped Markdown (`web-scraping`), architecture diagrams (`diagram-design`), and storyboards (`ai-filmmaking`) in a private, offline-capable workspace.
- **Bundled Here:** `SKILL.md` with Docker self-host and workflow integration guide.

---

## 13. `FreeLLMAPI-0.16.44-win.zip` → `skills/free-llm-api/`
- **What it is:** Windows Electron desktop application (`FreeLLMAPI.exe`) that exposes free LLM providers through a local OpenAI-compatible HTTP endpoint (`/v1/chat/completions`).
- **Core Powers:**
  - **Zero-Cost Local API Gateway:** Run local scripts, evaluation loops, and agent automations using standard OpenAI SDKs pointed at `localhost`.
- **Bundled Here:** `SKILL.md` with setup and Python/Node integration guide. *(156 MB binary excluded from git due to GitHub's 100 MB limit.)*
