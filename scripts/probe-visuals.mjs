import { readFileSync, statSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(fileURLToPath(new URL('..', import.meta.url)));
const SHOTS_DIR = join(ROOT, 'screenshots');
const SHOTS = JSON.parse(readFileSync(join(ROOT, 'shots.json'), 'utf8'));

function jpegDimensions(buf) {
  if (buf[0] !== 0xff || buf[1] !== 0xd8) throw new Error('Not a valid JPEG');
  let i = 2;
  while (i < buf.length) {
    if (buf[i] !== 0xff) { i++; continue; }
    const marker = buf[i + 1];
    const len = buf.readUInt16BE(i + 2);
    if (marker >= 0xc0 && marker <= 0xc3) {
      return { height: buf.readUInt16BE(i + 5), width: buf.readUInt16BE(i + 7) };
    }
    i += 2 + len;
  }
  throw new Error('Could not parse JPEG SOF dimensions');
}

const errors = [];
for (const shot of SHOTS) {
  const full = join(SHOTS_DIR, shot.name);
  try {
    const st = statSync(full);
    if (st.size > 262144) errors.push(`${shot.name}: ${st.size} bytes > 262144 cap`);
    const dims = jpegDimensions(readFileSync(full));
    if (dims.width !== 1280 || dims.height !== 480) {
      errors.push(`${shot.name}: expected 1280x480, got ${dims.width}x${dims.height}`);
    }
  } catch (err) {
    errors.push(`${shot.name}: ${err.message}`);
  }
}

if (errors.length > 0) {
  console.error('VISUAL PROBE FAILED:');
  for (const e of errors) console.error(' -', e);
  process.exit(1);
}

console.log(`VISUAL PROBE OK: ${SHOTS.length} JPEGs verified at 1280x480 (<= 262144 bytes each).`);
