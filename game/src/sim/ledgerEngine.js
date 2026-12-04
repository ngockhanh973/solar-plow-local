import { TOTAL_WRECKS, START_BUOYS } from '../config/constants.js';
import { computeExpeditionScore, computeExpeditionRank } from './scoreCalc.js';
import { buildPostmortemDiagnostic } from './diagnosticEngine.js';

export function buildExpeditionLedger(state) {
  const salvagedList = state.world.wrecks.filter((w) => w.salvaged);
  const wrecksSalvaged = salvagedList.length;
  const vault09Done = salvagedList.some((w) => w.id === 'w09');
  const score = computeExpeditionScore(
    wrecksSalvaged,
    state.metersMelted,
    state.cores,
    state.buoysAnchored,
    state.fuel,
  );
  const rank = computeExpeditionRank(score, vault09Done);

  return {
    wrecksSalvaged,
    totalWrecks: TOTAL_WRECKS,
    salvagedNames: salvagedList.map((w) => w.name),
    metersMelted: Math.round(state.metersMelted),
    coresRecovered: state.cores,
    buoysAnchored: state.buoysAnchored,
    totalBuoys: START_BUOYS,
    fuelRemaining: state.fuel,
    elapsedHours: state.clockHours,
    score,
    rank,
    diagnostic: buildPostmortemDiagnostic(state),
  };
}
