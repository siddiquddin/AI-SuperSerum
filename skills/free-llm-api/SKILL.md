---
name: free-llm-api
description: >-
  Configure and use FreeLLMAPI — the local Electron desktop gateway that exposes free LLM
  providers as a local OpenAI-compatible HTTP API endpoint for coding agents, scripts, and
  automated pipelines. Use when setting up zero-cost local LLM API routing on Windows.
---

# FreeLLMAPI — Local OpenAI-Compatible Gateway

> Source: `FreeLLMAPI-0.16.44-win.zip`

**FreeLLMAPI** is a Windows Electron desktop application (`FreeLLMAPI.exe`) that provides a local OpenAI-compatible API server backed by free LLM providers, letting your scripts, agents, and tools call `/v1/chat/completions` without paid API keys.

---

## Setup (Windows)

1. Extract `FreeLLMAPI-0.16.44-win.zip` to a dedicated folder (e.g. `D:\Tools\FreeLLMAPI\`).
2. Run `FreeLLMAPI.exe`.
3. In the app UI, sign in / enable your desired providers and start the local API server (typically `http://localhost:<port>/v1`).

---

## Calling from Python / Node.js

Point any OpenAI-compatible SDK to the local FreeLLMAPI base URL:

```python
from openai import OpenAI

client = OpenAI(
    base_url="http://localhost:3000/v1",  # match port shown in FreeLLMAPI UI
    api_key="free-llm-api",
)

resp = client.chat.completions.create(
    model="default",
    messages=[{"role": "user", "content": "Summarize this architecture."}],
)
print(resp.choices[0].message.content)
```

---

## Note on Distribution

Because `FreeLLMAPI-0.16.44-win.zip` is a 156 MB compiled Electron binary (exceeding GitHub's 100 MB file limit), the binary itself is not committed to git — keep your local `.zip` / extracted `FreeLLMAPI.exe` on disk and point your scripts to it.
