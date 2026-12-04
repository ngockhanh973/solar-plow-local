import { neighbor } from '../world/sector_neighbors.js';
import { record } from './event_log.js';

const approaches = ['right','left','up','down'];

export function forecast(state) {
  for (const direction of approaches) {
    const sector=neighbor(state.sector,direction);
    const expires=state.wake.get(sector);
    if (!expires || state.anchors.has(sector) || expires-state.minutes>120) continue;
    if (state.forecast?.sector===sector && state.forecast.expires===expires) return;
    state.forecast={ sector,safe:state.sector,warned:state.minutes,expires };
    record(state,'forecast','Wake forecast issued');
    return;
  }
}
