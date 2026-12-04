import { TOTAL_SECTORS } from '../config/constants.js';
import { createRng } from '../core/rng.js';
import { buildSector } from './sectors/sectorFactory.js';
import { WRECK_LIST } from '../wrecks/wreckRegistry.js';

export function buildRingWorld(seed = 41) {
  const rng = createRng(seed);
  const sectors = [];
  for (let id = 1; id <= TOTAL_SECTORS; id++) {
    sectors.push(buildSector(id, rng));
  }
  const wrecks = WRECK_LIST.map((w) => ({ ...w, salvaged: false }));
  for (const w of wrecks) {
    const sec = sectors[w.sectorId - 1];
    if (sec) sec.wreckId = w.id;
  }
  return { sectors, wrecks, seed };
}
