import { ROUTE_DILEMMAS } from '../world/routes/routeCatalog.js';
import { ICE_STATE } from '../world/sectors/sectorState.js';
import { advanceExpeditionClock } from './eclipseEngine.js';
import { applyProwHeatDelta } from './heatEngine.js';
import { recordWakeMelt } from './wakeTracker.js';
import { pushFieldLog } from './fieldLog.js';
import { playTone } from './audioSynth.js';

export function commitSelectedRoute(state) {
  const dilemma = ROUTE_DILEMMAS[state.routeCursor] || ROUTE_DILEMMAS[0];
  const optIdx = state.routeOptionCursor[state.routeCursor] || 0;
  const opt = dilemma.options[optIdx];
  if (!opt) return false;

  if (state.fuel < opt.fuelCost) {
    pushFieldLog(state, `INSUFFICIENT FUEL FOR ${opt.label} (NEED ${opt.fuelCost}F)`, 'warn');
    return false;
  }

  state.fuel -= opt.fuelCost;
  if (opt.prowHeatDelta) applyProwHeatDelta(state, opt.prowHeatDelta);
  state.firstMoveDone = true;

  for (const sid of opt.pathSectors) {
    const sec = state.world.sectors[sid - 1];
    if (!sec) continue;
    state.prevSectorId = state.sectorId;
    state.sectorId = sid;
    sec.visited = true;
    if (!sec.buoyed) sec.state = ICE_STATE.MELTED;
    recordWakeMelt(state, sec, 260);
  }

  state.routesCommitted.push({ dilemmaId: dilemma.id, optionId: opt.id });
  state.screen = 'playing';
  playTone(520, 0.12);
  pushFieldLog(
    state,
    `ROUTE LOCKED: ${dilemma.targetName} VIA ${opt.label} (-${opt.fuelCost}F / +${opt.hoursCost}H)`,
    'wreck',
  );
  advanceExpeditionClock(state, opt.hoursCost);
  return true;
}
