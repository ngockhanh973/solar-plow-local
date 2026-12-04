import { expedition } from '../run/expedition_state.js';
import { WRECKS } from '../world/wreck_gen.js';
import { unlock } from '../run/module_rack.js';

export function cruiseCheckpoint(seed) {
  const state = expedition(seed);
  Object.assign(state, {
    sector: 7, previous: 6, minutes: 450, fuel: 84, mode: 'flight',
    discovered: [2, 4, 6, 8, 25, 15, 17], buoys: 1,
  });
  state.discovered.forEach(id => unlock(state,WRECKS.get(id).module));
  state.wake.set(6, 495);
  return state;
}
