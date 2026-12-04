import { ROUTES } from '../world/route_catalog.js';
import { RING } from '../world/ring_gen.js';
import { routeQuote } from '../run/route_quote.js';
import { line } from '../art/line.js';
import { sectorPosition } from './sector_position.js';

export function routePaths(ctx,state) {
  for (const route of ROUTES) {
    const green = routeQuote(state,route).green;
    ctx.setLineDash(route.type==='skim'?[5,5]:[]);
    line(ctx,route.path.map(id=>sectorPosition(RING[id-1])),
      route.id==='cut' ? (green?'#167c63':'#ab442d') : route.id==='ridge' ? '#ae663b' :
        route.id==='shelf' ? '#687bab' : '#1d7197', route.id==='cut'?5:3);
  }
  ctx.setLineDash([]);
}
