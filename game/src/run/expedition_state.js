import { FUEL_LIMIT } from './fuel_tank.js';
import { DOCK } from '../world/geothermal.js';
export function expedition(seed) {
  return {
    seed, sector: DOCK, previous: DOCK, minutes: 0, fuel: FUEL_LIMIT, heat: 100,
    discovered: [], unlocked: [], rack: [], wake: new Map(), anchors: new Set(),
    buoys: 0, cores: [], delivered: [], lost: [], events: [], meters: 0,
    overdrive: false, status: 'active', mode: 'menu', message: '', forecast: null, best: false, previousBest: 0, abandoned: new Set(),
  };
}
