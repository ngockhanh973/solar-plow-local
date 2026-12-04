import { THICK, SKIM, OPEN } from '../world/ice_types.js';
import { hasFissure } from '../world/fissure_shift.js';
import { isOpen } from './wake_decay.js';
import { installed } from './module_rack.js';
import { THRUST_MULTIPLIER } from './overdrive.js';
import { towSurcharge } from './core_tow.js';

export function meltCost(state, target) {
  const type = isOpen(state, target) || target === 1 ? 'wake'
    : hasFissure(target, state.minutes, state.seed) ? 'skim' : 'thick';
  const base = { wake: OPEN, skim: SKIM, thick: THICK }[type];
  const discount = installed(state, { wake: 'pump', skim: 'scoop', thick: 'plasma' }[type]);
  const meltMultiplier = type === 'thick' && installed(state, 'coil') ? 1.4 : 1;
  const boost = state.overdrive ? THRUST_MULTIPLIER : 1;
  const boostFuel = state.overdrive ? 3 - Number(installed(state, 'stabilizer')) : 0;
  const frozen = state.forecast?.sector === target && state.minutes >= state.forecast.expires
    && !state.anchors.has(state.forecast.safe) && !state.anchors.has(target);
  return {
    type, frozen, meters: base.meters,
    fuel: base.fuel - Number(discount) + boostFuel + towSurcharge(state, frozen),
    minutes: base.minutes / meltMultiplier / boost,
  };
}
