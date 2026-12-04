import { polygon } from '../art/polygon.js';
import { buoySprite } from '../art/buoy_sprite.js';
import { line } from '../art/line.js';
import { text } from './typography.js';

export function guideIcons(ctx) {
  polygon(ctx,[[710,378],[727,356],[736,374],[752,377],[736,383],[728,402],[721,382]],'#39abaf','#34777e',2);
  buoySprite(ctx,919,387);
  line(ctx,[[1077,391],[1128,371],[1107,369],[1128,371],[1116,387]],'#36748a',5);
  [['MELT',731],['ANCHOR',919],['ESCAPE',1104]].forEach(([label,x])=>text(ctx,label,x,432,24,{align:'center'}));
  text(ctx,'→',815,410,24);
  text(ctx,'→',1004,410,24);
}
