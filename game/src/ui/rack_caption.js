import { MODULES } from '../world/module_catalog.js';
import { text } from './typography.js';

export function rackCaption(ctx,state) {
  const selected=MODULES[state.selectedModule];
  if (selected) text(ctx,selected[0].toUpperCase()+'  ·  '+selected[1],242,365,21,{color:'#176855'});
  else if (state.unlocked.includes('coil')) text(ctx,'INDUCTION COIL  +40% MELT SPEED',242,365,23,{color:'#176855'});
  if (!state.shot) text(ctx,'Q · Inspect   SPACE · Fit/remove',1251,365,17,{align:'right'});
}
