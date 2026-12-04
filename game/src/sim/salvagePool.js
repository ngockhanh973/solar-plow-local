import { findWreckBySector } from '../wrecks/wreckRegistry.js';
import { getAdjacentSectors } from '../world/sectors/sectorGraph.js';

export function findDockableWreck(state) {
  const here = findWreckBySector(state.world.wrecks, state.sectorId);
  if (here && !here.salvaged) return here;
  const neighbors = getAdjacentSectors(state.sectorId, state.world.sectors);
  for (const { sector } of neighbors) {
    const w = findWreckBySector(state.world.wrecks, sector.id);
    if (w && !w.salvaged) return w;
  }
  return null;
}
