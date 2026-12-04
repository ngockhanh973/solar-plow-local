import { flightScene } from '../art/flight_scene.js';
import { panel } from './panel.js';
import { text } from './typography.js';
import { button } from './button.js';

export function menuView(view,state,time) {
  const {ctx}=view;
  flightScene(ctx,state,time);
  panel(ctx,25,41,404,388,'gold');
  text(ctx,'SOLAR',47,114,65,{weight:900});
  text(ctx,'PLOW',45,176,76,{weight:900});
  text(ctx,'Melt lanes. Escape the eclipse.',48,220,23);
  text(ctx,'Recover cores and haul them',48,264,21);
  text(ctx,'back to Refinery 01 in 14 hours.',48,293,21);
  button(view,'ENTER · LAUNCH',47,319,355,53,'start',undefined,'cyan');
  text(ctx,'Arrows steer  ·  T opens routes',48,401,21);
}
