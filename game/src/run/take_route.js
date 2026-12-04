import { routeQuote } from './route_quote.js';
import { advanceClock } from './advance_clock.js';
import { leaveRouteWake } from './route_transit.js';
import { arrive } from './arrive.js';

export function takeRoute(state, route) {
  const quote = routeQuote(state, route);
  if (!quote.available) return 'Route exceeds the current fuel, heat or eclipse window.';
  state.fuel -= quote.fuel;
  state.heat -= quote.heat;
  advanceClock(state, quote.minutes);
  leaveRouteWake(state,route,quote.minutes);
  state.mode = 'flight';
  return arrive(state, route.target) || 'Reached ' + route.name;
}
