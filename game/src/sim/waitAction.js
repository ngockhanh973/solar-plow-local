import { WAIT_STEP_HOURS } from '../config/constants.js';
import { advanceExpeditionClock } from './eclipseEngine.js';
import { applyProwHeatDelta } from './heatEngine.js';
import { pushFieldLog } from './fieldLog.js';
import { playTone } from './audioSynth.js';

export function waitExpeditionStep(state) {
  if (state.screen !== 'playing') return false;
  applyProwHeatDelta(state, 10);
  playTone(220, 0.06);
  pushFieldLog(state, `HELD POSITION +${WAIT_STEP_HOURS.toFixed(1)}H — PROW RECHARGED`, 'info');
  advanceExpeditionClock(state, WAIT_STEP_HOURS);
  return true;
}
