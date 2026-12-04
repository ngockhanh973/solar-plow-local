import { getAdjacentSectors } from '../world/sectors/sectorGraph.js';
import { computeMoveCost } from './moveAction.js';

export function getFirstMoveHint(state) {
  if (state.firstMoveDone || state.screen !== 'playing') return null;
  const adjacent = getAdjacentSectors(state.sectorId, state.world.sectors);
  if (adjacent.length === 0) return null;

  let best = adjacent[0];
  let bestScore = Infinity;
  for (const item of adjacent) {
    const cost = computeMoveCost(state, item.sector);
    const eastBias = item.dir.dCol > 0 ? -4 : 0;
    const score = cost.fuel + cost.hours * 4 + eastBias;
    if (score < bestScore) {
      bestScore = score;
      best = item;
    }
  }
  const cost = computeMoveCost(state, best.sector);
  const verb = cost.kind === 'fissure' ? 'SLIP FISSURE' : 'MELT ICE';
  return {
    sectorId: best.sector.id,
    dirLabel: best.dir.label,
    text: `FIRST MOVE: PRESS ${best.dir.label} TO ${verb} AT SEC ${String(best.sector.id).padStart(2, '0')} (${cost.fuel} FUEL · ${cost.hours}H)`,
  };
}
