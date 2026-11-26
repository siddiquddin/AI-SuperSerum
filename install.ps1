#!/usr/bin/env pwsh
param(
  [ValidateSet('antigravity', 'claude', 'cursor', 'gemini', 'codex')]
  [string]$Target = 'antigravity',
  [string]$Dest = '',
  [switch]$DryRun,
  [switch]$Uninstall
)

$ErrorActionPreference = 'Stop'
if (-not (Get-Command node -ErrorAction SilentlyContinue)) {
  Write-Error "Node.js 18+ is required. Install from https://nodejs.org"
  exit 1
}

$scriptDir = Split-Path -Parent $MyInvocation.MyCommand.Path
$installer = Join-Path $scriptDir "scripts\install.mjs"

$cliArgs = @($installer, '--target', $Target)
if ($Dest) { $cliArgs += @('--dest', $Dest) }
if ($DryRun) { $cliArgs += '--dry-run' }
if ($Uninstall) { $cliArgs += '--uninstall' }

& node @cliArgs
exit $LASTEXITCODE
