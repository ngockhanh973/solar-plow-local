import { backdrop } from './backdrop.js';
import { panel } from './panel.js';
import { text } from './typography.js';
import { button } from './button.js';
import { timeline } from './ledger_timeline.js';
import { guideIcons } from './guide_icons.js';
import { postmortem } from '../run/postmortem.js';
import { rank,score } from '../run/score.js';
import { WRECKS } from '../world/wreck_gen.js';
import { clock,remaining } from '../run/eclipse_clock.js';

export function ledgerView(view,state) {
  const {ctx}=view;
  backdrop(ctx);
  text(ctx,'EXPEDITION LEDGER',27,49,40,{weight:900});
  text(ctx,'ECLIPSE '+clock(remaining(state)),805,48,29);
  if(state.best) {
    panel(ctx,1066,13,190,47,'gold');
    text(ctx,'NEW BEST',1161,45,26,{align:'center'});
  }
  panel(ctx,25,78,598,378);
  panel(ctx,637,78,619,378,'gold');
  text(ctx,state.status==='escaped'?'REFINERY SECURED':state.status==='stranded'?'TUG STRANDED':'ECLIPSE · TUG LOST',47,116,25);
  const numbers=[
    [state.discovered.length+'/'+WRECKS.size,'WRECKS'],
    [state.meters.toLocaleString('en-US')+'m','ICE MELTED'],
    ['RANK '+rank(state),''],
  ];
  numbers.forEach(([value,label],i)=>{
    const x=47+i*190;
    panel(ctx,x,138,173,86,i===2?'gold':'cyan');
    text(ctx,value,x+12,176,30);
    text(ctx,label,x+12,206,19);
  });
  text(ctx,score(state)+' PTS  ·  '+state.delivered.length+' CORES HOME  ·  '+state.anchors.size+' BUOYS',47,262,23);
  timeline(ctx,state);
  button(view,'ENTER · NEW EXPEDITION',48,402,350,40,'restart',undefined,'cyan');
  text(ctx,'POSTMORTEM',659,118,29);
  postmortem(state).forEach((entry,i)=>text(ctx,entry,660,156+i*37,i===0?25:21,
    {color:i===0?'#793f2a':'#143e50'}));
  guideIcons(ctx);
}
