---
name: affine-workspace
description: >-
  Set up and work with AFFiNE — the local-first, open-source collaborative workspace combining
  docs, Notion-like databases, and Miro-like infinite whiteboards (Edgeless mode). Use when
  deploying a private knowledge base, self-hosting AFFiNE, or integrating agent outputs into AFFiNE.
---

# AFFiNE Local-First Workspace

> Source: `AFFiNE-canary.zip` · Upstream: [toeverything/AFFiNE](https://github.com/toeverything/AFFiNE)

AFFiNE is a privacy-first, local-first knowledge base that unifies **Documents (Page mode)**, **Infinite Whiteboards (Edgeless mode)**, and **Structured Databases** in a single workspace.

---

## Quick Self-Host (Docker — Recommended)

```bash
git clone https://github.com/toeverything/AFFiNE.git
cd AFFiNE/.docker/dev
cp .env.example .env
docker compose up -d
```

Or run the desktop app from official releases: https://affine.pro/download

---

## Key Capabilities for AI Workflows

1. **Page + Edgeless Dual Mode:** Write technical specs as structured docs, then switch to infinite canvas to arrange architecture diagrams (`diagram-design`) and storyboards (`ai-filmmaking`).
2. **Local-First CRDT Storage:** Works offline with instant sync; data stays on your machine.
3. **Markdown & HTML Export/Import:** Pipe scraped knowledge from `web-scraping` (Firecrawl) directly into AFFiNE docs as clean Markdown.
