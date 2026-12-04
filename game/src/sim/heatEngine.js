import { clamp } from '../core/math.js';
import { OVERDRIVE_HEAT_COST } from '../config/constants.js';
import { computeRackModifiers } from '../modules/moduleStats.js';

export function applyProwHeatDelta(state, delta) {
  state.prowHeat = clamp(Math.round(state.prowHeat + delta), 10, 100);
}

export function coolProwOnStep(state, hoursSpent) {
  const mods = computeRackModifiers(state.rack);
  const recover = Math.round(hoursSpent * (6 + mods.heatRecover * 0.25));
  if (state.overdrive) {
    const cost = Math.max(4, OVERDRIVE_HEAT_COST - mods.overdriveHeatSave);
    applyProwHeatDelta(state, -cost);
  } else {
    applyProwHeatDelta(state, recover);
  }
}
