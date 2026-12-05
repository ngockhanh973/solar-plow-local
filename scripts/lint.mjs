import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync, cpSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import {
  buildDossier,
  readGameTree,
  resolveGamePath,
  sourceImports,
} from '../vendor/makefun-game.ts';

const ROOT = resolve(fileURLToPath(new URL('..', import.meta.url)));
const GAME_DIR = join(ROOT, 'game');

const errors = [];
const fail = (msg) => errors.push(msg);

// 1. Game tree & import graph integrity
const tree = readGameTree(GAME_DIR, {
  game_max_files: 993,
  game_max_bytes: 48 * 1024 * 1024,
  game_path_max_bytes: 1000,
});

const fileSet = new Set(tree.files.map((f) => f.path));
const imported = new Set(['src/main.js']);
const EXTERNAL_URL = /\bhttps?:\/\/|(?<!:)\/\/[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/;

for (const f of tree.files) {
  const full = join(GAME_DIR, f.path);
  const src = readFileSync(full, 'utf8');

  if (EXTERNAL_URL.test(src)) {
    fail(`Offline purity violation (external URL) in game/${f.path}`);
  }

  // Enforce domain boundary caught in ablation eval: UI must use hoursUntilFissureShift(), not raw subtraction
  if (f.path.startsWith('src/ui/') && /nextFissureShiftHour\s*\(/.test(src)) {
    fail(`UI countdown duplication in game/${f.path}: use hoursUntilFissureShift() from world/sectors/fissureCycle.js`);
  }

  if (f.path.endsWith('.js')) {
    try {
      execFileSync(process.execPath, ['--check', full], { stdio: 'pipe' });
    } catch (err) {
      fail(`Syntax error in game/${f.path}: ${err.stderr?.toString() || err.message}`);
    }
    for (const spec of sourceImports(src)) {
      const target = resolveGamePath(spec, f.path);
      if (!target || !fileSet.has(target)) {
        fail(`Broken import in game/${f.path}: "${spec}"`);
      } else {
        imported.add(target);
      }
    }
  }
}

for (const f of tree.files) {
  if (f.path.endsWith('.js') && !imported.has(f.path)) {
    fail(`Dead/unimported JS module: game/${f.path}`);
  }
}

// 2. Structural schema check on wrecks, modules, bands, and routes
const { WRECK_LIST } = await import(pathToFileURL(join(GAME_DIR, 'src/wrecks/wreckRegistry.js')).href);
const { MODULE_CATALOG } = await import(pathToFileURL(join(GAME_DIR, 'src/modules/moduleRegistry.js')).href);
const { RING_BANDS } = await import(pathToFileURL(join(GAME_DIR, 'src/world/bands/bandIndex.js')).href);
const { ROUTE_DILEMMAS } = await import(pathToFileURL(join(GAME_DIR, 'src/world/routes/routeCatalog.js')).href);

const validBands = new Set(RING_BANDS.map((b) => b.id));
const validModIds = new Set(MODULE_CATALOG.map((m) => m.id));
const usedSectors = new Set();

for (const w of WRECK_LIST) {
  if (typeof w.id !== 'string' || typeof w.name !== 'string') fail(`Invalid wreck schema: ${JSON.stringify(w)}`);
  if (!validBands.has(w.bandId)) fail(`Wreck ${w.id} has unknown bandId ${w.bandId}`);
  if (w.sectorId < 1 || w.sectorId > 36) fail(`Wreck ${w.id} sectorId out of bounds: ${w.sectorId}`);
  if (usedSectors.has(w.sectorId)) fail(`Duplicate wreck sectorId ${w.sectorId}`);
  usedSectors.add(w.sectorId);
  if (w.moduleId && !validModIds.has(w.moduleId)) fail(`Wreck ${w.id} references unknown module ${w.moduleId}`);
}

for (const m of MODULE_CATALOG) {
  if (typeof m.id !== 'string' || typeof m.short !== 'string' || !m.effect) {
    fail(`Invalid module schema: ${JSON.stringify(m)}`);
  }
}

for (const d of ROUTE_DILEMMAS) {
  if (!Array.isArray(d.options) || d.options.length !== 2) {
    fail(`Route dilemma ${d.id} must expose exactly 2 options`);
  }
}

// 3. Dossier gate check (exact caps from main.ts, zero truncation)
const tmpOut = mkdtempSync(join(tmpdir(), 'solar-plow-lint-'));
try {
  cpSync(GAME_DIR, join(tmpOut, 'game'), { recursive: true });
  cpSync(join(ROOT, 'screenshots'), join(tmpOut, 'screenshots'), { recursive: true });
  const raw = buildDossier(tmpOut, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    game_max_files: 993,
    game_max_bytes: 48 * 1024 * 1024,
    game_path_max_bytes: 1000,
  });
  const parsed = JSON.parse(Buffer.from(raw).toString('utf8'));
  assert.equal(parsed.schema, 'makefun/dossier/v1');
  if (/\bleft out\b/.test(parsed.text)) {
    fail('Dossier source text exceeded 163840 bytes and was truncated');
  }
} catch (err) {
  fail(`Dossier build failed: ${err.message}`);
} finally {
  rmSync(tmpOut, { recursive: true, force: true });
}

if (errors.length > 0) {
  console.error(`LINT FAILED (${errors.length} issue(s)):`);
  for (const e of errors) console.error(' -', e);
  process.exit(1);
}

console.log(`LINT OK: ${tree.files.length} game files, 0 dead modules, 0 syntax/import errors, offline-pure, dossier valid.`);
