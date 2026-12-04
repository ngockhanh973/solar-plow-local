import { DOCK } from '../world/geothermal.js';
import { finish } from './finish.js';
import { record } from './event_log.js';
import { FUEL_LIMIT } from './fuel_tank.js';
import { advanceClock } from './advance_clock.js';

export function dock(state) {
  if (state.sector !== DOCK) return 'Return to sector 01 to dock.';
  if (!state.cores.length && !state.delivered.length) return 'Recover a Cryo-Core before ending the expedition.';
  state.delivered.push(...state.cores.splice(0));
  record(state, 'dock', 'Refinery docked');
  finish(state, 'escaped');
  return 'Expedition secured';
}

export function service(state) {
  if (state.sector !== DOCK) return 'Refuel at sector 01.';
  if (state.fuel === FUEL_LIMIT && !state.cores.length) return 'Tank already full.';
  if (!advanceClock(state, 45)) return 'The eclipse reached the refinery.';
  state.fuel = FUEL_LIMIT;
  state.heat = 100;
  state.delivered.push(...state.cores.splice(0));
  record(state, 'service', 'Refinery resupply');
  return 'Refueled. Any towed cores are secured.';
}
