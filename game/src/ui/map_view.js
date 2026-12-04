import { backdrop } from './backdrop.js';
import { text } from './typography.js';
import { button } from './button.js';
import { ringMap } from './ring_map.js';
import { mapLegend } from './map_legend.js';
import { rackView } from './rack_view.js';
import { routeBadge } from './route_badge.js';
import { ROUTES } from '../world/route_catalog.js';
import { fuelLabel } from '../run/fuel_tank.js';
import { remaining,clock } from '../run/eclipse_clock.js';

export function mapView(view,state){
  const {ctx}=view;
  backdrop(ctx);
  text(ctx,'THERMAL ROUTES',24,43,34);
  text(ctx,'FUEL '+fuelLabel(state.fuel)+'  ·  PROW HEAT '+state.heat+'%',992,42,22,{align:'right'});
  button(view,'T · Return to flight',1027,13,229,42,'map');
  text(ctx,'ECLIPSE IN '+clock(remaining(state))+' — VAULT-09 CLOSES AT ECLIPSE',
    627,88,21,{color:'#753f29'});
  text(ctx,'VAULT-09',628,124,22);
  routeBadge(view,state,ROUTES[0],626,132,306,'1');
  routeBadge(view,state,ROUTES[1],941,132,315,'2');
  text(ctx,'HESPERIA  ·  CLOSES AT ECLIPSE',628,233,22);
  routeBadge(view,state,ROUTES[2],626,243,306,'3');
  routeBadge(view,state,ROUTES[3],941,243,315,'4');
  ringMap(ctx,state);
  mapLegend(ctx);
  rackView(view,state);
  if(state.message && !state.shot && state.message.startsWith('Route exceeds'))
    text(ctx,state.message,26,113,18,{color:'#793b29'});
}
