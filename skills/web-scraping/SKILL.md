---
name: web-scraping
description: >-
  Scrape websites, crawl entire domains, and map site structures — turning any website into
  clean LLM-ready markdown. Uses Firecrawl Local (single binary, no DB needed) which also
  runs as an MCP server on localhost so your agent can call it as a tool. Use when you need
  to research a website, extract content for analysis, build a knowledge base from web pages,
  or give your agent live web intelligence.
---

# Web Scraping with Firecrawl

> Source: Firecrawl — integrated into AI Super Serum
> Source code: `https://github.com/firecrawl/firecrawl`

Firecrawl turns websites into **clean markdown** your agents can read.
Three modes: Local (your machine), Cloud (firecrawl.dev), Self-hosted.

---

## Setup: Firecrawl Local (Recommended)

Firecrawl Local runs as a single binary — no database, no container, no queue.

### Install (Windows PowerShell)
```powershell
# Requires Rust + C compiler
# Install Rust first: https://rustup.rs
cargo install firecrawl-local
```

### Run as MCP server (connects to Antigravity)
```powershell
firecrawl-local mcp
# Starts MCP server on localhost — Antigravity can call it as a tool
```

Add to `~/.gemini/config/mcp_config.json`:
```json
{
  "mcpServers": {
    "firecrawl": {
      "command": "firecrawl-local",
      "args": ["mcp"]
    }
  }
}
```

---

## Core Operations

### Scrape a single URL
```bash
firecrawl-local scrape https://example.com
# Returns: clean markdown, metadata, links
```

### Crawl an entire website
```bash
firecrawl-local crawl https://docs.example.com --max-pages 100
# Crawls the domain, outputs markdown for each page
```

### Map a site (discover all URLs)
```bash
firecrawl-local map https://example.com
# Returns: sitemap of all discovered URLs
```

---

## Using Firecrawl from Agent Code

### Python SDK
```python
from firecrawl import FirecrawlApp

app = FirecrawlApp(api_url="http://localhost:3002")  # local server

# Single page scrape
result = app.scrape_url("https://example.com", params={"formats": ["markdown"]})
print(result["markdown"])

# Crawl
crawl_result = app.crawl_url("https://docs.example.com", params={
    "crawlerOptions": {"maxDepth": 3},
    "pageOptions": {"onlyMainContent": True}
})
```

### Via search_web tool (immediate, no setup)
For quick one-off research, use the built-in `search_web` tool — it's already available.
Use Firecrawl when you need: deep crawls, structured extraction, or bulk page processing.

---

## Structured Data Extraction

Extract structured data from pages:
```python
result = app.scrape_url("https://example.com/product", params={
    "formats": ["extract"],
    "extract": {
        "schema": {
            "type": "object",
            "properties": {
                "name": {"type": "string"},
                "price": {"type": "number"},
                "description": {"type": "string"}
            }
        }
    }
})
print(result["extract"])  # {"name": "...", "price": 29.99, ...}
```

---

## Firecrawl Alexandria

For 550+ additional data providers (news, weather, financial data, more):
Use `firecrawl.dev` cloud with an API key for access to Alexandria.

---

## AFFiNE Integration

AFFiNE (at `https://github.com/toeverything/AFFiNE`) is a local-first
collaborative workspace. Use Firecrawl to populate AFFiNE knowledge bases with scraped content.
