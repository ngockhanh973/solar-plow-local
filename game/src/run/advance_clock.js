import { ECLIPSE } from './eclipse_clock.js';
import { expireWake } from './wake_decay.js';
import { finish } from './finish.js';

export function advanceClock(state, minutes) {
  state.minutes = Math.min(ECLIPSE, state.minutes + minutes);
  expireWake(state);
  if (state.minutes === ECLIPSE) finish(state, 'eclipse');
  return state.status === 'active';
}
