import { cruiseCheckpoint } from './cruise_checkpoint.js';
import { ECLIPSE } from '../run/eclipse_clock.js';

export function climaxCheckpoint(seed) {
  const state = cruiseCheckpoint(seed);
  Object.assign(state, {
    minutes: ECLIPSE - 25, fuel: 9, sector: 12, previous: 11,
    cores: [17,19], overdrive: true,
    forecast: { sector: 12, safe: 11, warned: 420, expires: 540 },
  });
  state.wake.clear();
  return state;
}
