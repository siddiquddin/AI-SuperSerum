# AI Super Serum

**One-command skill & methodology injection for AI coding agents.**

Turn **Antigravity**, **Claude Code**, **Cursor**, **Gemini CLI**, or **Codex** into an all-rounder engineering & creative studio — with zero-dependency cross-platform installers.

---

## What's Inside (7 Core Skills + Always-On Rules)

| Skill | Superpower | Upstream Inspiration |
|---|---|---|
| `superpowers` | Brainstorm → Spec → Plan → TDD → Subagent execution | [obra/superpowers](https://github.com/obra/superpowers) |
| `diagram-design` | 52-type editorial HTML/SVG diagrams (no Mermaid slop) | [cathrynlavery/diagram-design](https://github.com/cathrynlavery/diagram-design) |
| `pixelfx` | 244 procedural pixel art VFX & sprite sheet exporter | [patch-gg/pixelfx](https://github.com/patch-gg/pixelfx) |
| `pixel-animation` | p5.js character animation + `@react-three/postprocessing` GPU FX | ClaudeAnimationBase + pmndrs |
| `web-scraping` | Crawl & extract any site to LLM-ready markdown via Firecrawl | [firecrawl/firecrawl](https://github.com/firecrawl/firecrawl) |
| `blender-3d` | Natural-language 3D modeling, lighting & rendering via Blender MCP | [ahujasid/mcp-for-blender](https://github.com/ahujasid/mcp-for-blender) |
| `video-production` | Storyboard → Asset → `librosa` beat-sync → Timeline pipeline | opus-video-prompts + librosa |

See [docs/TOOLS-CATALOG.md](docs/TOOLS-CATALOG.md) for the full catalog of companion tools (including **ECC**, **Three.js**, **AFFiNE**, and **FreeLLMAPI**).

---

## Quick Install

Requires **Node.js 18+**. Zero npm dependencies.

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

### Installer Options
- `--target <antigravity|claude|cursor|gemini|codex>` — Choose your AI harness
- `--dest <path>` — Custom install directory (defaults to `~/.gemini/config/plugins/super-serum` for Antigravity, `~/.claude` for Claude Code, or current project for Cursor/Gemini/Codex)
- `--dry-run` — Preview every file operation without modifying disk
- `--uninstall` — Cleanly remove installed `super-serum` files

---

## Verify

Run the built-in test suite:
```bash
node --test tests/installer.test.mjs
```

---

## License

MIT — see [LICENSE](LICENSE).
