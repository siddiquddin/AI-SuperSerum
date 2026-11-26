---
name: superpowers
description: >-
  Complete software engineering methodology. Use when starting ANY development task — builds,
  features, bug fixes, refactors. Triggers spec extraction → implementation plan → TDD →
  subagent-driven execution. The most important skill in the serum: invoke it first.
---

# Superpowers Engineering Methodology

> Source: superpowers v7.0.2 by Jesse Vincent (primeradiant.com) — integrated into AI Super Serum

## The Rule

**Invoke relevant skills BEFORE any response or action** — including clarifying questions, codebase exploration, or file checks. If a skill exists, use it.

**Red Flags** (you're rationalizing — STOP):
- "This is just a simple question" → Questions are tasks. Check for skills.
- "I need more context first" → Skill check comes BEFORE clarifying.
- "I can check git/files quickly" → Files lack conversation context. Check first.
- "I remember this skill" → Skills evolve. Read current version.
- "This is overkill" → Simple things become complex. Use it.

---

## Workflow: Building Something New

### Phase 1 — Brainstorm (ALWAYS FIRST)

Before writing a single line of code, extract the real spec:

1. Ask: **"What are you really trying to do?"**
2. Present back the spec in short, digestible chunks.
3. Get sign-off before proceeding.

### Phase 2 — Write the Plan

Once spec is approved, create an implementation plan at `docs/superpowers/plans/YYYY-MM-DD-<feature>.md`:

- Map out **which files** will be created/modified and why.
- Each task = smallest unit with its own test cycle.
- Each step = one action with a checkable result:
  - "Write the failing test" → step
  - "Run it to confirm it fails" → step
  - "Write minimal code to pass it" → step
  - "Run tests, confirm pass" → step
  - "Commit" → step
- Emphasize: **TDD, YAGNI, DRY, frequent commits**.
- Assume an enthusiastic junior engineer will execute — be explicit.

### Phase 3 — Subagent-Driven Development

Once plan is approved:

1. Dispatch subagents per task using `invoke_subagent` or `run_workflow`.
2. Each subagent: reads the task brief, implements, runs tests, reports.
3. Review each subagent's output before proceeding.
4. Continue until all tasks are ✅.

---

## Workflow: Fixing a Bug

### Systematic Debugging

1. **Reproduce it first.** Write a failing test that captures the bug before touching any code.
2. **Root cause trace.** Don't fix symptoms. Find the actual cause.
3. **Minimal fix.** Change only what's needed. No opportunistic refactoring.
4. **Verify.** Run the full test suite.

---

## Workflow: Code Review

Before marking anything done:

- [ ] All tests pass
- [ ] No dead code introduced
- [ ] No TODO comments left behind
- [ ] Git history is clean and meaningful
- [ ] The plan is updated if scope changed

---

## Antigravity-Specific Tools

For Antigravity:
- Use `invoke_subagent` for subagent-driven development
- Use `run_workflow` for parallel task fan-out
- Use `update_steps` to track plan execution progress
- Use `update_focus` to show current work phase

---

## Philosophy

**TDD Iron Law:**
```
NO PRODUCTION CODE WITHOUT A FAILING TEST FIRST
```
Write code before the test? Delete it. Start over. No exceptions.

**YAGNI:** Don't build what isn't needed right now.
**DRY:** Don't repeat yourself.
**KISS:** Simple > clever.
