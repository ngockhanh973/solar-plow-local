import { installed } from './module_rack.js';
export const TOW_LIMIT = 2;
export const CORE_POINTS = 240;
export const towSurcharge = (state, frozenWake) => frozenWake && state.cores.length ? state.cores.length : 0;

export function loseCore(state, reason, sector) {
  if (!state.cores.length || (reason === 'wake' && installed(state, 'coupler'))) return;
  state.lost.push({ core: state.cores.pop(), reason, sector, forecast: state.forecast });
}
