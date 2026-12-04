import { ECLIPSE_HOURS } from '../config/constants.js';
import { clamp, round1 } from '../core/math.js';
import { applyFissureShifts } from '../world/sectors/fissureCycle.js';
import { stepWakeTimers } from './wakeTracker.js';
import { pushFieldLog } from './fieldLog.js';

export function hoursUntilEclipse(state) {
  return Math.max(0, round1(state.eclipseHours - state.clockHours));
}

export function eclipseShadowProgress(state) {
  return clamp((state.clockHours - 9.5) / (ECLIPSE_HOURS - 9.5), 0, 1);
}

export function advanceExpeditionClock(state, deltaHours) {
  const prev = state.clockHours;
  state.clockHours = round1(Math.min(state.eclipseHours, state.clockHours + deltaHours));

  const shifted = applyFissureShifts(state.world.sectors, prev, state.clockHours);
  if (shifted) {
    pushFieldLog(state, 'RING FISSURES SHIFTED — NEW CHANNELS OPEN', 'info');
  }
  stepWakeTimers(state);

  if (state.clockHours >= state.eclipseHours) {
    state.eclipseReached = true;
    state.endReason = 'ECLIPSE TOTAL FREEZE AT T+14.0H';
    state.screen = 'debrief';
    pushFieldLog(state, 'TOTAL ECLIPSE — RING FROZEN SOLID', 'warn');
    return true;
  }
  return false;
}
