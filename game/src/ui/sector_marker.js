import { ellipse } from '../art/ellipse.js';
import { WRECKS } from '../world/wreck_gen.js';
import { hasFissure,SHIFT_MINUTES } from '../world/fissure_shift.js';
import { isOpen } from '../run/wake_decay.js';
import { installed } from '../run/module_rack.js';
import { sectorPosition } from './sector_position.js';
import { text } from './typography.js';

export function sectorMarker(ctx,state,sector) {
  const id=sector.id;
  const [x,y]=sectorPosition(sector);
  const anchored=state.anchors.has(id);
  const active=state.sector===id;
  const wreck=WRECKS.has(id)&&!state.discovered.includes(id);
  const next=installed(state,'sonar')&&hasFissure(id,state.minutes+SHIFT_MINUTES,state.seed);
  if(next) ellipse(ctx,x,y,12,12,null,'#4260a5');
  ellipse(ctx,x,y,active?12:wreck?8:5,active?12:wreck?8:5,
    active?'#a44827':anchored?'#ffcf6b':isOpen(state,id)?'#67e8d2':hasFissure(id,state.minutes,state.seed)?'#f8ffff':wreck?'#43667a':'#b2cfda','#28556d');
  if (id===1 || active) text(ctx,active?'YOU':'DOCK',x,y-14,13,{align:'center'});
}
