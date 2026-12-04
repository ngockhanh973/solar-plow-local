import { WRECKS } from '../world/wreck_gen.js';
import { neighbor } from '../world/sector_neighbors.js';
import { panel } from './panel.js';
import { text } from './typography.js';

export function approachLabel(ctx,state) {
  const next=neighbor(state.sector,'right');
  const wreck=WRECKS.get(next);
  if (!wreck || state.discovered.includes(next)) return;
  panel(ctx,898,306,349,45,'ice');
  text(ctx,'→  '+wreck.name,1072,335,22,{align:'center'});
}
