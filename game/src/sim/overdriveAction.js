import { OVERDRIVE_PCT } from '../config/constants.js';
import { pushFieldLog } from './fieldLog.js';
import { playTone } from './audioSynth.js';

export function toggleOverdrive(state) {
  if (state.screen !== 'playing') return false;
  if (!state.overdrive && state.prowHeat < 25) {
    pushFieldLog(state, 'PROW HEAT TOO LOW FOR OVERDRIVE +200%', 'warn');
    return false;
  }
  state.overdrive = !state.overdrive;
  if (state.overdrive) state.overdriveCharges += 1;
  playTone(state.overdrive ? 660 : 300, 0.1);
  pushFieldLog(
    state,
    state.overdrive
      ? `OVERDRIVE +${OVERDRIVE_PCT}% ENGAGED — 2X MELT SPEED`
      : 'OVERDRIVE DISENGAGED — STANDARD THERMAL FLOW',
    state.overdrive ? 'overdrive' : 'info',
  );
  return true;
}
