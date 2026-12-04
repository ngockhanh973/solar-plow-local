import { RING } from '../world/ring_gen.js';
import { BANDS } from '../world/bands.js';
import { ringTracks } from './ring_tracks.js';
import { routePaths } from './route_paths.js';
import { sectorMarker } from './sector_marker.js';
import { text } from './typography.js';

export function ringMap(ctx,state) {
  ringTracks(ctx);
  routePaths(ctx,state);
  RING.forEach(sector=>sectorMarker(ctx,state,sector));
  BANDS.forEach((band,index)=>text(ctx,band,25+index*197,334,18));
}
