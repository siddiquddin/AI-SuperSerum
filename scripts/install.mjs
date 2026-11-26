#!/usr/bin/env node
/**
 * AI Super Serum — Cross-Harness Installer
 * Zero-dependency Node.js (>=18) installer supporting Antigravity, Claude Code,
 * Cursor, Gemini CLI, and Codex / OpenCode.
 */
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = path.resolve(__dirname, '..');

const VALID_TARGETS = ['antigravity', 'claude', 'cursor', 'gemini', 'codex'];

function parseArgs(argv) {
  const args = {
    target: 'antigravity',
    dest: null,
    dryRun: false,
    uninstall: false,
    help: false,
  };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === '--target' || a === '-t') {
      args.target = argv[++i];
    } else if (a === '--dest' || a === '-d') {
      args.dest = argv[++i];
    } else if (a === '--dry-run') {
      args.dryRun = true;
    } else if (a === '--uninstall') {
      args.uninstall = true;
    } else if (a === '--help' || a === '-h') {
      args.help = true;
    } else {
      throw new Error(`Unknown argument: ${a}`);
    }
  }
  return args;
}

function defaultDest(target) {
  const home = os.homedir();
  switch (target) {
    case 'antigravity':
      return path.join(home, '.gemini', 'config', 'plugins', 'super-serum');
    case 'claude':
      return path.join(home, '.claude');
    case 'cursor':
    case 'gemini':
    case 'codex':
      return process.cwd();
    default:
      throw new Error(`Unsupported target: ${target}`);
  }
}

function copyDirSync(src, dst, dryRun, log) {
  if (!fs.existsSync(src)) return;
  const entries = fs.readdirSync(src, { withFileTypes: true });
  if (!dryRun) fs.mkdirSync(dst, { recursive: true });
  for (const entry of entries) {
    const s = path.join(src, entry.name);
    const d = path.join(dst, entry.name);
    if (entry.isDirectory()) {
      copyDirSync(s, d, dryRun, log);
    } else {
      log(`copy ${s} -> ${d}`);
      if (!dryRun) {
        fs.mkdirSync(path.dirname(d), { recursive: true });
        fs.copyFileSync(s, d);
      }
    }
  }
}

function copyFileSync(src, dst, dryRun, log) {
  log(`copy ${src} -> ${dst}`);
  if (!dryRun) {
    fs.mkdirSync(path.dirname(dst), { recursive: true });
    fs.copyFileSync(src, dst);
  }
}

function removeIfExists(targetPath, dryRun, log) {
  if (!fs.existsSync(targetPath)) return;
  log(`remove ${targetPath}`);
  if (!dryRun) fs.rmSync(targetPath, { recursive: true, force: true });
}

function stripFrontmatter(md) {
  return md.replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n/, '');
}

function buildCursorRule() {
  const rule = stripFrontmatter(fs.readFileSync(path.join(REPO_ROOT, 'rules', 'always-on.md'), 'utf8'));
  return `---\ndescription: AI Super Serum core engineering & creative rules\nalwaysApply: true\n---\n\n${rule}`;
}

function run() {
  const args = parseArgs(process.argv.slice(2));
  if (args.help) {
    console.log(
      `Usage: node scripts/install.mjs --target <${VALID_TARGETS.join('|')}> [--dest <path>] [--dry-run] [--uninstall]`
    );
    return;
  }

  if (!VALID_TARGETS.includes(args.target)) {
    throw new Error(`Invalid target "${args.target}". Valid: ${VALID_TARGETS.join(', ')}`);
  }

  const dest = path.resolve(args.dest || defaultDest(args.target));
  const prefix = args.dryRun ? '[dry-run] ' : '';
  const log = (msg) => console.log(`${prefix}${msg}`);

  if (args.uninstall) {
    if (args.target === 'antigravity') {
      removeIfExists(path.join(dest, 'plugin.json'), args.dryRun, log);
      removeIfExists(path.join(dest, 'rules'), args.dryRun, log);
      removeIfExists(path.join(dest, 'skills'), args.dryRun, log);
    } else {
      const skillDirs = fs.readdirSync(path.join(REPO_ROOT, 'skills'));
      for (const s of skillDirs) {
        removeIfExists(path.join(dest, 'skills', s), args.dryRun, log);
      }
      if (args.target === 'claude') removeIfExists(path.join(dest, 'CLAUDE.md'), args.dryRun, log);
      if (args.target === 'cursor') removeIfExists(path.join(dest, '.cursor', 'rules', 'super-serum.mdc'), args.dryRun, log);
      if (args.target === 'gemini') removeIfExists(path.join(dest, '.gemini', 'GEMINI.md'), args.dryRun, log);
      if (args.target === 'codex') removeIfExists(path.join(dest, 'AGENTS.md'), args.dryRun, log);
    }
    log(`Uninstalled super-serum (${args.target}) from ${dest}`);
    return;
  }

  copyDirSync(path.join(REPO_ROOT, 'skills'), path.join(dest, 'skills'), args.dryRun, log);

  if (args.target === 'antigravity') {
    copyFileSync(path.join(REPO_ROOT, '.antigravity-plugin', 'plugin.json'), path.join(dest, 'plugin.json'), args.dryRun, log);
    copyDirSync(path.join(REPO_ROOT, 'rules'), path.join(dest, 'rules'), args.dryRun, log);
  } else if (args.target === 'claude') {
    copyFileSync(path.join(REPO_ROOT, 'CLAUDE.md'), path.join(dest, 'CLAUDE.md'), args.dryRun, log);
  } else if (args.target === 'cursor') {
    const mdcPath = path.join(dest, '.cursor', 'rules', 'super-serum.mdc');
    log(`write ${mdcPath}`);
    if (!args.dryRun) {
      fs.mkdirSync(path.dirname(mdcPath), { recursive: true });
      fs.writeFileSync(mdcPath, buildCursorRule(), 'utf8');
    }
  } else if (args.target === 'gemini') {
    copyFileSync(path.join(REPO_ROOT, 'GEMINI.md'), path.join(dest, '.gemini', 'GEMINI.md'), args.dryRun, log);
  } else if (args.target === 'codex') {
    copyFileSync(path.join(REPO_ROOT, 'AGENTS.md'), path.join(dest, 'AGENTS.md'), args.dryRun, log);
  }

  log(`Installed super-serum (${args.target}) to ${dest}`);
}

run();
