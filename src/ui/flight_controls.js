import { button } from './button.js';
import { panel } from './panel.js';
import { text } from './typography.js';
import { neighbor } from '../world/sector_neighbors.js';
import { meltCost } from '../run/melt_economy.js';
import { clock,remaining } from '../run/eclipse_clock.js';
import { RING } from '../world/ring_gen.js';
import { nextShift } from '../world/fissure_window.js';

export function flightControls(view,state) {
  const {ctx}=view;
  panel(ctx,18,85,493,51);
  text(ctx,'SECTOR '+String(state.sector).padStart(2,'0')+'  ·  '+RING[state.sector-1].name,33,117,23);
  panel(ctx,843,85,419,51,'gold');
  text(ctx,'BUOYS '+state.buoys+'  ·  TOW '+state.cores.length+'/2  ·  HEAT '+state.heat+'%',1052,117,22,{align:'center'});
  panel(ctx,18,364,1244,52);
  text(ctx,state.message || 'Melt a path. Recover salvage. Return to the refinery before eclipse.',35,397,20);
  text(ctx,'FISSURES SHIFT IN '+clock(nextShift(state.minutes)),1244,397,19,{align:'right'});
  const dirs=[['←','left'],['→','right'],['↑','up'],['↓','down']];
  dirs.forEach(([label,direction],i)=>{
    const sector=neighbor(state.sector,direction);
    const cost=sector===null?null:meltCost(state,sector);
    const x=18+i*166;
    button(view,cost ? label+' '+cost.fuel+'F / '+clock(cost.minutes) : label+'  EDGE',x,428,157,38,'move',direction,cost?.type==='thick'?'gold':'cyan');
  });
  const controls = [['T · Routes','map'],['B · Anchor','anchor'],['R · Boost','overdrive'],
    state.sector===1?['F · Supply','service']:['H · Wait','wait'],['E · Dock','dock']];
  controls.forEach(([label,action],i)=>button(view,label,687+i*115,428,110,38,action,undefined,action==='overdrive'&&state.overdrive?'gold':'ice'));
  const warning = state.forecast;
  if(warning && !state.anchors.has(warning.safe)){
    const left=warning.expires-state.minutes;
    panel(ctx,22,294,490,44,'gold');
    text(ctx,'SECTOR '+warning.sector+' '+(left>0?'CLOSES IN '+clock(left):'REFROZEN')+
      ' · ANCHOR AT '+warning.safe,39,323,20);
  }
  if (remaining(state)<60) text(ctx,'REFINERY 01',1118,170,23,{align:'center'});
}
