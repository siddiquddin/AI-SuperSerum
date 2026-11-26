import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const INSTALLER = path.join(ROOT, 'scripts', 'install.mjs');

const EXPECTED_SKILLS = [
  'superpowers',
  'diagram-design',
  'pixelfx',
  'pixel-animation',
  'threejs-postprocessing',
  'web-scraping',
  'blender-3d',
  'video-production',
  'ai-filmmaking',
  'audio-analysis',
  'affine-workspace',
  'free-llm-api',
];

function makeTempDir(prefix) {
  return fs.mkdtempSync(path.join(os.tmpdir(), prefix));
}

test('all 7 skills exist with valid frontmatter', () => {
  for (const skill of EXPECTED_SKILLS) {
    const skillPath = path.join(ROOT, 'skills', skill, 'SKILL.md');
    assert.ok(fs.existsSync(skillPath), `Missing ${skillPath}`);
    const content = fs.readFileSync(skillPath, 'utf8');
    assert.match(content, /^---\r?\n[\s\S]*?name:\s*\S+[\s\S]*?description:\s*[\s\S]*?---/, `Invalid frontmatter in ${skill}`);
  }
});

test('bundled upstream engines, references, and presets exist', () => {
  const requiredAssets = [
    'skills/superpowers/modules/brainstorming/SKILL.md',
    'skills/superpowers/modules/test-driven-development/SKILL.md',
    'skills/diagram-design/references/style-guide.md',
    'skills/pixelfx/engine/tools/list.mjs',
    'skills/pixelfx/engine/docs/CATALOG.md',
    'skills/pixel-animation/animation-base/ANIMATION_GUIDE.md',
    'skills/threejs-postprocessing/references/bloom.mdx',
    'skills/web-scraping/references/firecrawl-local.md',
    'skills/video-production/prompts/cases.json',
    'skills/ai-filmmaking/references/DIRECTOR.md',
    'skills/audio-analysis/references/librosa-beat-sync.py',
    'skills/blender-3d/mcp-server/src',
    'docs/SERUM-ENCYCLOPEDIA.md',
    'presets/mcp_config.example.json',
    'assets/banner.svg',
  ];
  for (const rel of requiredAssets) {
    assert.ok(fs.existsSync(path.join(ROOT, rel)), `Missing bundled asset: ${rel}`);
  }
});

test('plugin manifests are valid JSON with required metadata', () => {
  for (const rel of ['.antigravity-plugin/plugin.json', '.claude-plugin/plugin.json']) {
    const full = path.join(ROOT, rel);
    assert.ok(fs.existsSync(full), `Missing ${rel}`);
    const data = JSON.parse(fs.readFileSync(full, 'utf8'));
    assert.equal(data.name, 'super-serum');
    assert.ok(data.version);
    assert.ok(data.description);
  }
});

test('installer --dry-run makes no filesystem changes', () => {
  const dest = makeTempDir('serum-dry-');
  try {
    const out = execFileSync(process.execPath, [INSTALLER, '--target', 'antigravity', '--dest', dest, '--dry-run'], {
      encoding: 'utf8',
    });
    assert.match(out, /dry-run/i);
    assert.equal(fs.readdirSync(dest).length, 0);
  } finally {
    fs.rmSync(dest, { recursive: true, force: true });
  }
});

test('installer installs antigravity target cleanly', () => {
  const dest = makeTempDir('serum-agy-');
  try {
    execFileSync(process.execPath, [INSTALLER, '--target', 'antigravity', '--dest', dest], { encoding: 'utf8' });
    assert.ok(fs.existsSync(path.join(dest, 'plugin.json')));
    assert.ok(fs.existsSync(path.join(dest, 'rules', 'always-on.md')));
    for (const skill of EXPECTED_SKILLS) {
      assert.ok(fs.existsSync(path.join(dest, 'skills', skill, 'SKILL.md')), `Missing installed skill ${skill}`);
    }
  } finally {
    fs.rmSync(dest, { recursive: true, force: true });
  }
});

test('installer installs claude, cursor, gemini, and codex targets', () => {
  const cases = [
    { target: 'claude', expectedFile: 'CLAUDE.md' },
    { target: 'cursor', expectedFile: path.join('.cursor', 'rules', 'super-serum.mdc') },
    { target: 'gemini', expectedFile: path.join('.gemini', 'GEMINI.md') },
    { target: 'codex', expectedFile: 'AGENTS.md' },
  ];

  for (const { target, expectedFile } of cases) {
    const dest = makeTempDir(`serum-${target}-`);
    try {
      execFileSync(process.execPath, [INSTALLER, '--target', target, '--dest', dest], { encoding: 'utf8' });
      assert.ok(fs.existsSync(path.join(dest, expectedFile)), `Missing ${expectedFile} for ${target}`);
      assert.ok(fs.existsSync(path.join(dest, 'skills', 'superpowers', 'SKILL.md')), `Missing skills for ${target}`);
    } finally {
      fs.rmSync(dest, { recursive: true, force: true });
    }
  }
});

test('installer --uninstall removes installed files', () => {
  const dest = makeTempDir('serum-uninst-');
  try {
    execFileSync(process.execPath, [INSTALLER, '--target', 'antigravity', '--dest', dest], { encoding: 'utf8' });
    assert.ok(fs.existsSync(path.join(dest, 'plugin.json')));
    execFileSync(process.execPath, [INSTALLER, '--target', 'antigravity', '--dest', dest, '--uninstall'], { encoding: 'utf8' });
    assert.ok(!fs.existsSync(path.join(dest, 'plugin.json')));
  } finally {
    fs.rmSync(dest, { recursive: true, force: true });
  }
});
