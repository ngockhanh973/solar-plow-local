import { installed } from './module_rack.js';
import { record } from './event_log.js';

export function anchor(state) {
  if (state.anchors.has(state.sector)) return 'A buoy already holds this sector.';
  if (!state.buoys) return 'Recover buoys from geothermal wrecks.';
  state.anchors.add(state.sector);
  state.buoys--;
  if (installed(state, 'shunt')) state.heat = Math.min(100, state.heat + 8);
  record(state, 'anchor', state.anchors.size === 1 ? 'First buoy' : 'Buoy anchored');
  return 'Thermal buoy anchored. Shortcut held open.';
}
