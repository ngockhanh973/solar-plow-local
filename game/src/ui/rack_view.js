import { MODULES } from '../world/module_catalog.js';
import { RACK_SIZE,installed } from '../run/module_rack.js';
import { text } from './typography.js';
import { button } from './button.js';
import { rackCaption } from './rack_caption.js';

export function rackView(view,state) {
  const {ctx}=view;
  text(ctx,'MODULE RACK',25,365,24);
  rackCaption(ctx,state);
  for(let i=0;i<RACK_SIZE;i++){
    const id=state.rack[i];
    button(view,id?MODULES[id][0]:'Empty',24+i*206,377,197,44,'module',id,id && id===state.selectedModule?'gold':id==='coil'?'cyan':'ice');
  }
  const spare = state.unlocked.filter(id=>!installed(state,id));
  if (spare.length) spare.forEach((id,i)=>button(view,MODULES[id][0],24+i*206,430,197,37,'module',id,'gold'));
  else text(ctx,'Select a module to remove or fit it. Green Core Cut indicates the coil is fitted.',25,455,19);
}
