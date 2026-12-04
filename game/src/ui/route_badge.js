import { remaining } from '../run/eclipse_clock.js';
import { routeQuote } from '../run/route_quote.js';
import { panel } from './panel.js';
import { routeDetail } from './route_details.js';
import { text } from './typography.js';

export function routeBadge(view,state,route,x,y,w,key) {
  const {ctx}=view;
  const quote=routeQuote(state,route);
  panel(ctx,x,y,w,78,quote.green?(route.type==='skim'?'ice':'cyan'):'rose');
  const title = route.name.toUpperCase();
  text(ctx,(state.shot?'':key+' · ')+title,x+12,y+22,route.id==='ridge'?17:19);
  const hours = (route.minutes/60).toFixed(1)+'H';
  text(ctx,route.fuel+' FUEL / '+hours,x+12,y+48,23);
  const detail = routeDetail(route,quote);
  text(ctx,quote.available?detail:remaining(state)<=quote.minutes?'CLOSED · ECLIPSE':'CHECK FUEL / HEAT',
    x+12,y+69,17,{color:quote.available?'#265966':'#813722'});
  view.hit.push({x,y,w,h:78,action:'route',value:route});
}
