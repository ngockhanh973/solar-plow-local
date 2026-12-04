import { executeSteerMove } from '../sim/moveAction.js';
import { anchorThermalBuoy } from '../sim/buoyAction.js';
import { toggleOverdrive } from '../sim/overdriveAction.js';
import { waitExpeditionStep } from '../sim/waitAction.js';
import { executeDockSalvage } from '../sim/dockAction.js';

export function handlePlayKey(state, key) {
  if (key === 'ArrowRight' || key === 'd' || key === 'D') return executeSteerMove(state, 1, 0);
  if (key === 'ArrowLeft' || key === 'a' || key === 'A') return executeSteerMove(state, -1, 0);
  if (key === 'ArrowUp' || key === 'w' || key === 'W') return executeSteerMove(state, 0, -1);
  if (key === 'ArrowDown' || key === 's' || key === 'S') return executeSteerMove(state, 0, 1);
  if (key === 'b' || key === 'B') return anchorThermalBuoy(state);
  if (key === 'r' || key === 'R') return toggleOverdrive(state);
  if (key === 'h' || key === 'H') return waitExpeditionStep(state);
  if (key === 'e' || key === 'E') return executeDockSalvage(state);
  if (key === 't' || key === 'T') {
    state.screen = 'routes';
    return true;
  }
  if (key === 'Escape') {
    state.screen = 'menu';
    return true;
  }
  return false;
}
