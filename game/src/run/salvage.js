import { WRECKS } from '../world/wreck_gen.js';
import { FUEL_LIMIT } from './fuel_tank.js';
import { TOW_LIMIT } from './core_tow.js';
import { unlock, installed } from './module_rack.js';
import { record } from './event_log.js';

export function salvage(state) {
  const wreck = WRECKS.get(state.sector);
  if (!wreck) return '';
  if (state.discovered.includes(wreck.id)) {
    if (state.cores.length < TOW_LIMIT && state.abandoned?.delete(wreck.id)) {
      state.cores.push(wreck.id);
      return 'Recovered the core left at ' + wreck.name;
    }
    return '';
  }
  state.discovered.push(wreck.id);
  unlock(state, wreck.module);
  record(state, 'wreck', wreck.name);
  if (wreck.salvage === 'vent') state.buoys++;
  if (wreck.salvage === 'fuel') state.fuel = Math.min(FUEL_LIMIT, state.fuel + 8 + (installed(state, 'foil') ? 8 : 0));
  if (wreck.salvage === 'core') {
    if (state.cores.length < TOW_LIMIT) state.cores.push(wreck.id);
    else (state.abandoned ??= new Set()).add(wreck.id);
  }
  return wreck.name + ' salvaged';
}
