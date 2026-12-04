import { cruiseCheckpoint } from './cruise_checkpoint.js';
import { climaxCheckpoint } from './climax_checkpoint.js';
import { ledgerReplay } from './ledger_replay.js';

export function shotState(shot,seed) {
  const state = shot===4 ? ledgerReplay(seed) : shot===3 ? climaxCheckpoint(seed) : cruiseCheckpoint(seed);
  if (shot===2) state.mode='map';
  state.shot=shot;
  return state;
}
