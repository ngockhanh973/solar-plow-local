import { wakeLife } from './wake_decay.js';
import { THICK } from '../world/ice_types.js';

export function leaveRouteWake(state, route, duration) {
  const segmentTime=duration/route.path.length;
  const lifetime=wakeLife();
  for (const [index,sector] of route.path.entries()) {
    const expires=state.minutes-duration+segmentTime*(index+1)+lifetime;
    if (expires>state.minutes) state.wake.set(sector,expires);
    if (route.type==='thick') state.meters+=THICK.meters;
  }
}
