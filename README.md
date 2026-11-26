<p align="center">
  <img src="assets/banner.svg" alt="AI Super Serum — Multi-Harness Skill & Methodology Pack" width="100%" />
</p>

<p align="center">
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-bf4520?style=flat-square" alt="MIT License" /></a>
  <img src="https://img.shields.io/badge/node-%3E%3D18-2d3142?style=flat-square&logo=node.js&logoColor=white" alt="Node 18+" />
  <img src="https://img.shields.io/badge/skills-12%20skills%20%2B%2015%20modules-bf4520?style=flat-square" alt="12 Skills" />
  <img src="https://img.shields.io/badge/pixel%20VFX-244%20effects-2d3142?style=flat-square" alt="244 Pixel VFX" />
  <img src="https://img.shields.io/badge/diagrams-52%20types-2d3142?style=flat-square" alt="52 Diagram Types" />
  <img src="https://img.shields.io/badge/shaders-43%20effect%20docs-2d3142?style=flat-square" alt="43 Shader Docs" />
  <img src="https://img.shields.io/badge/harnesses-5%20supported-2d3142?style=flat-square" alt="5 Harnesses" />
</p>

<p align="center">
  <strong>Turn any AI coding agent into an all-rounder engineering &amp; creative studio in one command.</strong><br />
  <sub>13 curated powerhouses · 12 modular skills · Zero npm dependencies · Antigravity, Claude Code, Cursor, Gemini CLI &amp; Codex</sub>
</p>

---

## Every Package & Power Inside (13 → 12 Skills)

> Full deep-dive for every single package: **[docs/SERUM-ENCYCLOPEDIA.md](docs/SERUM-ENCYCLOPEDIA.md)**

| # | Source Package | Skill | What It Unlocks |
|---|---|---|---|
| 1 | `superpowers` | [`superpowers`](skills/superpowers/SKILL.md) | 15 modules: Brainstorming, Spec → Plan, Red-Green-Refactor TDD, Systematic Debugging, Git Worktrees, Subagent-Driven Dev |
| 2 | `diagram-design` | [`diagram-design`](skills/diagram-design/SKILL.md) | 52 editorial HTML + inline SVG diagram types (no Mermaid slop) + `.drawio`/Excalidraw/PlantUML import |
| 3 | `pixelfx` | [`pixelfx`](skills/pixelfx/SKILL.md) | Full bundled engine (`src/` + `tools/`) with **244 procedural pixel art VFX** & sprite-sheet exporter |
| 4 | `ClaudeAnimationBase` | [`pixel-animation`](skills/pixel-animation/SKILL.md) | `p5.js` + `p5.brush` character animation studio (`studio.html`, `render.mjs`, `gpu_probe.mjs`, `ANIMATION_GUIDE.md`) |
| 5–6 | `three.js` + `react-postprocessing` | [`threejs-postprocessing`](skills/threejs-postprocessing/SKILL.md) | Three.js 3D WebGL/WebGPU architecture + **43 GPU post-processing shader docs** (`Bloom`, `N8AO`, `Glitch`, `Kuwahara`, etc.) |
| 7 | `firecrawl` | [`web-scraping`](skills/web-scraping/SKILL.md) | Firecrawl Local & MCP server to scrape, crawl, and map any website into clean LLM-ready Markdown |
| 8 | `mcp-for-blender` | [`blender-3d`](skills/blender-3d/SKILL.md) | Full Python MCP server + Blender `addon.py` + rigging/materials/animation guides for AI 3D modeling |
| 9 | `opus-video-prompts` | [`video-production`](skills/video-production/SKILL.md) | 18 battle-tested AI video production prompt templates (showreels, explainers, 3D demos, promos) |
| 10 | `lemo-opuscar` | [`ai-filmmaking`](skills/ai-filmmaking/SKILL.md) | Full AI film & MV directing studio (`DIRECTOR.md`, `TECHNIQUE.md`, treatment/shot-list/cue-map pipeline, Kokoro TTS) |
| 11 | `librosa` | [`audio-analysis`](skills/audio-analysis/SKILL.md) | Python audio DSP + ready-to-run [`librosa-beat-sync.py`](skills/audio-analysis/references/librosa-beat-sync.py) for BPM & beat-cut extraction |
| 12 | `AFFiNE` | [`affine-workspace`](skills/affine-workspace/SKILL.md) | Local-first collaborative docs, infinite whiteboards (Edgeless), & database workspace setup |
| 13 | `FreeLLMAPI` | [`free-llm-api`](skills/free-llm-api/SKILL.md) | Local Windows Electron OpenAI-compatible API gateway (`/v1/chat/completions`) guide |

---

## Quick Install

Requires **Node.js 18+**. Zero external npm packages needed.

### Windows (PowerShell)
```powershell
git clone https://github.com/siddiquddin/AI-SuperSerum.git
cd AI-SuperSerum
.\install.ps1 -Target antigravity   # or: claude | cursor | gemini | codex
```

### macOS / Linux
```bash
git clone https://github.com/siddiquddin/AI-SuperSerum.git
cd AI-SuperSerum
./install.sh --target antigravity    # or: claude | cursor | gemini | codex
```

| Target | Command Flag | Installed Location |
|---|---|---|
| **Antigravity** | `--target antigravity` | `~/.gemini/config/plugins/super-serum/` |
| **Claude Code** | `--target claude` | `~/.claude/skills/` + `~/.claude/CLAUDE.md` |
| **Cursor** | `--target cursor` | `./.cursor/rules/super-serum.mdc` + `./skills/` |
| **Gemini CLI** | `--target gemini` | `./.gemini/GEMINI.md` + `./skills/` |
| **Codex / OpenCode** | `--target codex` | `./AGENTS.md` + `./skills/` |

**Flags:** `--dry-run` (preview without writing), `--dest <path>` (custom path), `--uninstall` (clean removal).

---

## Instant Pixel VFX Preview (Included)

```bash
node skills/pixelfx/engine/tools/list.mjs frost
node skills/pixelfx/engine/tools/render.mjs fire/torch
node skills/pixelfx/engine/tools/sheet.mjs fire/torch --size 32 --frames 12
```

---

## Optional MCP Servers (Blender & Firecrawl)

Copy [`presets/mcp_config.example.json`](presets/mcp_config.example.json) into your harness MCP config:

```json
{
  "mcpServers": {
    "blender": { "command": "uvx", "args": ["mcp-for-blender"] },
    "firecrawl": { "command": "firecrawl-local", "args": ["mcp"] }
  }
}
```

---

## Verify

```bash
node --test tests/installer.test.mjs
```

---

## Contributing & License

See [CONTRIBUTING.md](CONTRIBUTING.md) and [docs/TOOLS-CATALOG.md](docs/TOOLS-CATALOG.md).  
Licensed under the **MIT License** ([LICENSE](LICENSE)).
