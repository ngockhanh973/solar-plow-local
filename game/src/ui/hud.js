import { fuelLabel,FUEL_LIMIT } from '../run/fuel_tank.js';
import { clock,remaining } from '../run/eclipse_clock.js';
import { WRECKS } from '../world/wreck_gen.js';
import { panel } from './panel.js';
import { text } from './typography.js';

export function hud(ctx,state) {
  panel(ctx,18,12,1244,61,remaining(state)<60?'gold':'ice');
  text(ctx,'SOLAR PLOW',34,50,29);
  text(ctx,'FUEL  '+fuelLabel(state.fuel)+(state.shot===3?'':'/'+FUEL_LIMIT),309,50,27);
  text(ctx,'ECLIPSE  '+clock(remaining(state)),610,50,30,{color:remaining(state)<60?'#893d27':'#143e50'});
  text(ctx,state.shot===3 ? 'TOW  '+state.cores.length+'/2' : 'DISCOVERIES  '+state.discovered.length+'/'+WRECKS.size,
    1237,50,26,{align:'right'});
}
