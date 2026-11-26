# Antigravity Tool Reference for Superpowers

## Subagents
- `invoke_subagent` → dispatch a subagent for a task
- `send_message` → communicate with an existing subagent
- `manage_subagents` → list / kill subagents

## Workflows
- `run_workflow` → Python workflow script for parallel fan-out over many tasks
  - Use `agent()` for a single delegated task
  - Use `parallel()` for independent tasks run simultaneously
  - Use `pipeline()` for sequential stages

## Task Tracking
- `update_steps` → show a live checklist of plan steps
- `update_focus` → show current high-level activity

## Shell
- `run_command` → PowerShell on Windows; chain independent steps with `;`, dependent steps with `&&`
- Always run validation/tests in the same command as the edit

## Files
- `write_file` → create a file (Overwrite=true to replace)
- `edit_file` → precise find-and-replace on a file
- `read_file` → read file contents

## Communication
- Never one tool call per turn. Batch all independent calls in parallel.
- Never repeat a search or re-read content you already know.
