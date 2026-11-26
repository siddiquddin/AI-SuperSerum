<p align="center">
  <img src="assets/banner.svg" alt="AI Super Serum — Multi-Harness Skill & Methodology Pack" width="100%" />
</p>

<p align="center">
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-bf4520?style=flat-square" alt="MIT License" /></a>
  <img src="https://img.shields.io/badge/node-%3E%3D18-2d3142?style=flat-square&logo=node.js&logoColor=white" alt="Node 18+" />
  <img src="https://img.shields.io/badge/skills-7%20core%20%2B%2015%20modules-bf4520?style=flat-square" alt="Skills" />
  <img src="https://img.shields.io/badge/pixel%20VFX-244%20effects-2d3142?style=flat-square" alt="244 Pixel VFX" />
  <img src="https://img.shields.io/badge/diagrams-52%20types-2d3142?style=flat-square" alt="52 Diagram Types" />
  <img src="https://img.shields.io/badge/harnesses-5%20supported-2d3142?style=flat-square" alt="5 Harnesses" />
</p>

<p align="center">
  <strong>Turn any AI coding agent into an all-rounder engineering &amp; creative studio in one command.</strong><br />
  <sub>Zero npm dependencies · Works offline · Supports Antigravity, Claude Code, Cursor, Gemini CLI &amp; Codex</sub>
</p>

---

## Why AI Super Serum?

Most AI agents jump straight into writing messy code, output generic Mermaid diagrams, or have no idea how to build pixel VFX, 3D scenes, or beat-synced video.

**AI Super Serum** fuses battle-tested engineering workflows and creative engines into a single, portable skill pack (~5 MB) that injects directly into your favorite AI harness:

- **Engineering Discipline:** 15 `superpowers` modules — brainstorming, spec extraction, implementation planning, strict Red-Green-Refactor TDD, git worktrees, and subagent-driven development.
- **Editorial Diagrams:** 52-type `diagram-design` system — self-contained HTML + inline SVG schematics with layout budgets and zero Mermaid slop.
- **Game VFX Engine:** Full `pixelfx` engine bundled (`src/` + `tools/` + 244 procedural effects) — render PNG contact sheets and sprite sheets with Node.js, no install required.
- **Animation & GPU FX:** `ClaudeAnimationBase` (p5.js + `p5.brush` studio) + `@react-three/postprocessing` GPU shader stack.
- **Web Intelligence:** `firecrawl` Local & MCP integration to crawl any website into clean LLM-ready Markdown.
- **AI 3D Modeling:** `mcp-for-blender` server + addon for natural-language 3D modeling, lighting, and rendering in Blender.
- **Video & Audio Sync:** `opus-video-prompts` templates + `librosa` Python beat-tracking & energy analysis script.

---

## Quick Install

Requires **Node.js 18+**. Zero external packages needed.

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

### Where Each Target Installs

| Target | Command Flag | Installed Location |
|---|---|---|
| **Antigravity** | `--target antigravity` | `~/.gemini/config/plugins/super-serum/` |
| **Claude Code** | `--target claude` | `~/.claude/skills/` + `~/.claude/CLAUDE.md` |
| **Cursor** | `--target cursor` | `./.cursor/rules/super-serum.mdc` + `./skills/` |
| **Gemini CLI** | `--target gemini` | `./.gemini/GEMINI.md` + `./skills/` |
| **Codex / OpenCode** | `--target codex` | `./AGENTS.md` + `./skills/` |

**Useful flags:** `--dry-run` (preview changes), `--dest <path>` (custom directory), `--uninstall` (clean removal).

---

## What's Bundled Inside

```text
AI-SuperSerum/
├── .antigravity-plugin/          # Antigravity plugin manifest
├── .claude-plugin/               # Claude Code plugin manifest
├── rules/always-on.md            # Mandatory skill-routing & engineering rules
├── presets/mcp_config.example.json
├── scripts/install.mjs           # Zero-dependency cross-harness installer
├── tests/installer.test.mjs      # Automated TDD test suite
├── docs/
│   ├── architecture.html         # Interactive HTML/SVG architecture diagram
│   └── TOOLS-CATALOG.md          # Companion ecosystem tools (ECC, AFFiNE, etc.)
└── skills/
    ├── superpowers/              # Core methodology + 15 bundled sub-skills
    ├── diagram-design/           # 52 diagram type references + layout scripts
    ├── pixelfx/                  # Full 244-effect engine + sprite sheet tools
    ├── pixel-animation/          # ClaudeAnimationBase + react-postprocessing guide
    ├── web-scraping/             # Firecrawl Local + MCP extraction workflows
    ├── blender-3d/               # mcp-for-blender server source + setup
    └── video-production/         # opus-video-prompts + librosa beat-sync script
```

---

## Instant Pixel VFX Preview (Included)

List and render any of the **244 bundled pixel art effects** immediately:

```bash
node skills/pixelfx/engine/tools/list.mjs frost
node skills/pixelfx/engine/tools/render.mjs fire/torch
node skills/pixelfx/engine/tools/sheet.mjs fire/torch --size 32 --frames 12
```

---

## Optional MCP Servers (Blender & Firecrawl)

Copy [`presets/mcp_config.example.json`](presets/mcp_config.example.json) into your harness MCP config (e.g. `~/.gemini/config/mcp_config.json`):

```json
{
  "mcpServers": {
    "blender": { "command": "uvx", "args": ["mcp-for-blender"] },
    "firecrawl": { "command": "firecrawl-local", "args": ["mcp"] }
  }
}
```

---

## Companion Ecosystem

Looking for even more? Check [`docs/TOOLS-CATALOG.md`](docs/TOOLS-CATALOG.md) for companion tools that pair with AI Super Serum:
- **[ECC (`affaan-m/ecc`)](https://github.com/affaan-m/ecc)** — 72 specialized agents, 138+ skills, 122+ rules
- **[Three.js](https://threejs.org/)** & **[@react-three/postprocessing](https://github.com/pmndrs/react-postprocessing)**
- **[AFFiNE](https://github.com/toeverything/AFFiNE)** — Local-first collaborative workspace
- **[librosa](https://github.com/librosa/librosa)** — Audio & beat-tracking analysis

---

## Verify

```bash
node --test tests/installer.test.mjs
```

---

## Contributing & License

Contributions are welcome — see [CONTRIBUTING.md](CONTRIBUTING.md).  
Licensed under the **MIT License** ([LICENSE](LICENSE)).
