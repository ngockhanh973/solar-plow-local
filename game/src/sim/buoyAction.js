import { ICE_STATE } from '../world/sectors/sectorState.js';
import { pushFieldLog } from './fieldLog.js';
import { spawnBuoyPulse } from './particles.js';
import { playTone } from './audioSynth.js';

export function anchorThermalBuoy(state) {
  if (state.screen !== 'playing') return false;
  const sec = state.world.sectors[state.sectorId - 1];
  if (!sec || sec.buoyed) {
    pushFieldLog(state, `SEC ${String(state.sectorId).padStart(2, '0')} ALREADY HAS AN ANCHORED BUOY`, 'info');
    return false;
  }
  if (state.buoysLeft <= 0) {
    pushFieldLog(state, 'NO THERMAL BUOYS REMAINING (0/6)', 'warn');
    return false;
  }
  state.buoysLeft -= 1;
  state.buoysAnchored += 1;
  sec.buoyed = true;
  sec.state = ICE_STATE.BUOYED;
  sec.refreezeAt = null;
  spawnBuoyPulse(state, sec.wx + sec.w * 0.5, sec.wy + sec.h * 0.5);
  playTone(580, 0.12);
  pushFieldLog(state, `THERMAL BUOY ANCHORED AT SEC ${String(sec.id).padStart(2, '0')} — SHORTCUT LOCKED`, 'buoy');
  return true;
}
