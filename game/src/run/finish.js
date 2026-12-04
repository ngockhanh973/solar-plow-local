import { record } from './event_log.js';
import { score } from './score.js';
import { loseCore } from './core_tow.js';

export function finish(state, outcome) {
  if (state.status !== 'active') return;
  state.status = outcome;
  state.mode = 'ledger';
  if (outcome === 'eclipse') {
    record(state, 'eclipse', 'Eclipse');
    while (state.cores.length) loseCore(state, 'eclipse', state.sector);
  }
  if (outcome === 'stranded') {
    record(state, 'stranded', 'Fuel exhausted');
    while (state.cores.length) loseCore(state, 'fuel', state.sector);
  }
  state.best = score(state) > state.previousBest;
}
