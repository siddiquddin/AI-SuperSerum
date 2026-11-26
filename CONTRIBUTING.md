# Contributing to AI Super Serum

Contributions are welcome!

## Structure
- `skills/<name>/SKILL.md` — Each skill must start with valid YAML frontmatter (`name` and `description`).
- `rules/always-on.md` — Core cross-skill routing and engineering mindset.
- `scripts/install.mjs` — Zero-dependency Node 18+ installer supporting all targets.
- `tests/installer.test.mjs` — Automated test suite.

## Before Opening a PR
1. Keep all paths portable (no machine-specific `C:\...` or `/Users/...` paths).
2. Do not commit binaries or `node_modules/` larger than 10 MB.
3. Run the test suite and make sure all tests pass:
   ```bash
   node --test tests/installer.test.mjs
   ```
