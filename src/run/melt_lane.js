import { wakeLife } from './wake_decay.js';
import { DOCK } from '../world/geothermal.js';

export function meltLane(state, target, meters) {
  if (target !== DOCK) state.wake.set(target, state.minutes + wakeLife());
  state.meters += meters;
}
