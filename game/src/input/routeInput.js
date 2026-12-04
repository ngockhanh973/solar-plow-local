import { ROUTE_DILEMMAS } from '../world/routes/routeCatalog.js';
import { RACK_SLOTS } from '../config/constants.js';
import { commitSelectedRoute } from '../sim/routeAction.js';

export function handleRouteKey(state, key) {
  if (key === 'Escape' || key === 't' || key === 'T') {
    state.screen = 'playing';
    return true;
  }
  if (key === 'ArrowUp' || key === 'ArrowDown') {
    state.routeCursor = (state.routeCursor + 1) % ROUTE_DILEMMAS.length;
    return true;
  }
  if (key === 'ArrowLeft' || key === 'ArrowRight') {
    const idx = state.routeCursor;
    state.routeOptionCursor[idx] = state.routeOptionCursor[idx] === 0 ? 1 : 0;
    return true;
  }
  if (key === '1') {
    state.routeOptionCursor[state.routeCursor] = 0;
    return true;
  }
  if (key === '2') {
    state.routeOptionCursor[state.routeCursor] = 1;
    return true;
  }
  if (key === 'Tab') {
    state.rack.selectedSlot = (state.rack.selectedSlot + 1) % RACK_SLOTS;
    return true;
  }
  if (key === 'Enter') {
    return commitSelectedRoute(state);
  }
  return false;
}
