import { WRECKS } from '../world/wreck_gen.js';
import { panel } from './panel.js';
import { text } from './typography.js';

export function fieldLog(ctx,state) {
  panel(ctx,21,152,274,141);
  text(ctx,'FIELD LOG',37,178,22);
  const entries = state.discovered.slice(-3).reverse();
  if (!entries.length) text(ctx,'No salvage recovered',37,215,21);
  entries.forEach((id,index) => {
    text(ctx,WRECKS.get(id).name,38,211+index*31,22);
  });
}
