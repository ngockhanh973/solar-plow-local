import { FISSURE_SHIFT_HOURS } from '../../config/constants.js';
import { round1 } from '../../core/math.js';
import { ICE_STATE } from './sectorState.js';

export function nextFissureShiftHour(clockHours) {
  return (Math.floor(clockHours / FISSURE_SHIFT_HOURS + 1e-6) + 1) * FISSURE_SHIFT_HOURS;
}

export function hoursUntilFissureShift(clockHours) {
  return Math.max(0, round1(nextFissureShiftHour(clockHours) - clockHours));
}

export function applyFissureShifts(sectors, prevHours, nextHours) {
  const prevCycle = Math.floor(prevHours / FISSURE_SHIFT_HOURS + 1e-6);
  const nextCycle = Math.floor(nextHours / FISSURE_SHIFT_HOURS + 1e-6);
  const shifted = nextCycle > prevCycle;
  const activePhase = nextCycle % 3;
  const upcomingPhase = (nextCycle + 1) % 3;

  for (const s of sectors) {
    s.fissureForecast = (s.shiftPhase === upcomingPhase);
    if (!shifted) continue;
    if (s.buoyed || s.state === ICE_STATE.MELTED) continue;
    if (s.shiftPhase === activePhase) {
      s.state = ICE_STATE.FISSURE;
    } else if (s.state !== ICE_STATE.REFROZEN) {
      s.state = ICE_STATE.THICK;
    }
  }
  return shifted;
}
