import { forecast } from './forecast.js';
import { salvage } from './salvage.js';

export function arrive(state, target) {
  state.previous = state.sector;
  state.sector = target;
  forecast(state);
  return salvage(state);
}
