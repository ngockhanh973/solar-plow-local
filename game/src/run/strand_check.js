import { neighbor } from '../world/sector_neighbors.js';
import { DOCK } from '../world/geothermal.js';
import { ROUTES } from '../world/route_catalog.js';
import { routeQuote } from './route_quote.js';
import { meltCost } from './melt_economy.js';
import { finish } from './finish.js';

export function checkStranded(state) {
  if (state.status !== 'active' || state.sector === DOCK || state.fuel >= 2) return;
  const normal = { ...state, overdrive: false };
  const canMove = ['left', 'right', 'up', 'down']
    .map(dir => neighbor(state.sector, dir))
    .some(id => id !== null && meltCost(normal, id).fuel <= state.fuel);
  if (!canMove && state.fuel === 0 && !ROUTES.some(route => routeQuote(state, route).available))
    finish(state, 'stranded');
}
