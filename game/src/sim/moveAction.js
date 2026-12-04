import {
  FISSURE_FUEL,
  FISSURE_HOURS,
  METERS_PER_FISSURE,
  METERS_PER_THICK,
  METERS_PER_WARM,
  THICK_FUEL,
  THICK_HOURS,
  WARM_WAKE_FUEL,
  WARM_WAKE_HOURS,
} from '../config/constants.js';
import { neighborSectorId } from '../core/grid.js';
import { ICE_STATE, isWarmSector } from '../world/sectors/sectorState.js';
import { computeRackModifiers } from '../modules/moduleStats.js';
import { findWreckBySector } from '../wrecks/wreckRegistry.js';
import { advanceExpeditionClock } from './eclipseEngine.js';
import { coolProwOnStep } from './heatEngine.js';
import { recordWakeMelt } from './wakeTracker.js';
import { pushFieldLog } from './fieldLog.js';
import { spawnMeltBurst } from './particles.js';
import { playTone } from './audioSynth.js';

export function computeMoveCost(state, targetSector) {
  const mods = computeRackModifiers(state.rack);
  if (isWarmSector(targetSector)) {
    return { fuel: WARM_WAKE_FUEL, hours: WARM_WAKE_HOURS, meters: METERS_PER_WARM, kind: 'warm' };
  }
  if (targetSector.state === ICE_STATE.FISSURE) {
    const h = Math.max(0.1, +(FISSURE_HOURS + mods.fissureHoursDelta).toFixed(2));
    return { fuel: FISSURE_FUEL, hours: h, meters: METERS_PER_FISSURE, kind: 'fissure' };
  }
  let fuel = THICK_FUEL + mods.thickFuelDelta;
  if (targetSector.bandId === 'amber') fuel += mods.amberFuelDelta;
  if (targetSector.bandId === 'cobalt') fuel += mods.cobaltFuelDelta;
  fuel = Math.max(2, fuel);
  let hours = THICK_HOURS + (targetSector.bandId === 'diamond' ? mods.diamondHoursDelta : 0);
  if (state.overdrive) {
    hours = Math.max(0.2, +(hours * 0.5).toFixed(2));
  }
  return {
    fuel,
    hours: Math.max(0.2, +hours.toFixed(2)),
    meters: state.overdrive ? Math.round(METERS_PER_THICK * 1.5) : METERS_PER_THICK,
    kind: 'thick',
  };
}

export function executeSteerMove(state, dCol, dRow) {
  if (state.screen !== 'playing') return false;
  const nextId = neighborSectorId(state.sectorId, dCol, dRow);
  if (nextId === null) return false;

  const target = state.world.sectors[nextId - 1];
  const cost = computeMoveCost(state, target);
  if (state.fuel < cost.fuel) {
    state.endReason = 'SLAG-FUEL DEPLETED IN RING ICE';
    state.screen = 'debrief';
    pushFieldLog(state, 'SLAG-FUEL EXHAUSTED — ENTERING POSTMORTEM', 'warn');
    return false;
  }

  state.prevSectorId = state.sectorId;
  state.sectorId = target.id;
  state.heading = Math.atan2(dRow, dCol);
  state.fuel = Math.max(0, state.fuel - cost.fuel);
  state.movesCount += 1;
  state.firstMoveDone = true;

  if (!target.buoyed) target.state = ICE_STATE.MELTED;
  target.visited = true;
  recordWakeMelt(state, target, cost.meters);
  coolProwOnStep(state, cost.hours);
  spawnMeltBurst(state, target.wx + target.w * 0.5, target.wy + target.h * 0.5, state.overdrive);
  playTone(cost.kind === 'fissure' ? 420 : 260, 0.08);

  const wreck = findWreckBySector(state.world.wrecks, target.id);
  if (wreck && !wreck.salvaged) {
    pushFieldLog(state, `ARRIVED ${wreck.name.toUpperCase()} — PRESS E TO DOCK`, 'wreck');
  } else {
    const label = cost.kind === 'fissure' ? 'SLIPPED FISSURE' : (cost.kind === 'warm' ? 'GLIDED WAKE' : 'MELTED PACK ICE');
    pushFieldLog(state, `${label} SEC ${String(target.id).padStart(2, '0')} (-${cost.fuel}F / +${cost.hours}H)`, 'info');
  }

  advanceExpeditionClock(state, cost.hours);
  return true;
}
