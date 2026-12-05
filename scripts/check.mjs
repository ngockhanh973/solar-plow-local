import { execFileSync } from 'node:child_process';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(fileURLToPath(new URL('..', import.meta.url)));

function run(args) {
  execFileSync(process.execPath, args, { cwd: ROOT, stdio: 'inherit' });
}

run(['scripts/lint.mjs']);
run(['--test', 'tests/spec-invariants.test.mjs', 'tests/sim-contracts.test.mjs']);
run(['scripts/probe-visuals.mjs']);
console.log('ALL CHECKS PASSED.');
