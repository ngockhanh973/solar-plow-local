import { neighbor } from '../world/sector_neighbors.js';
import { meltCost } from './melt_economy.js';
import { advanceClock } from './advance_clock.js';
import { meltLane } from './melt_lane.js';
import { arrive } from './arrive.js';
import { installed } from './module_rack.js';
import { loseCore } from './core_tow.js';
import { record } from './event_log.js';

export function move(state, direction) {
  const target = neighbor(state.sector, direction);
  if (target === null) return 'Ring boundary';
  const cost = meltCost(state, target);
  if (cost.fuel > state.fuel) return 'Insufficient fuel. Toggle overdrive off or find an open wake.';
  state.fuel -= cost.fuel;
  if (!advanceClock(state, cost.minutes)) return 'Eclipse overtook the tug.';
  if (cost.frozen) {
    loseCore(state, 'wake', target);
    record(state, 'miss', 'Missed anchor', state.forecast.expires);
    state.forecast = null;
  }
  if (cost.type === 'skim' && installed(state, 'radiator')) state.heat = Math.min(100, state.heat + 4);
  if (cost.type === 'skim' && installed(state, 'brine')) state.heat = Math.min(100, state.heat + 2);
  meltLane(state, target, cost.meters);
  return arrive(state, target) || (cost.frozen ? 'Wake froze. Tow line under stress.' : 'Sector ' + target + ' · ' + cost.type);
}
