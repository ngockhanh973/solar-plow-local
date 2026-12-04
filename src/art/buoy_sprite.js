import { ellipse } from './ellipse.js';
import { line } from './line.js';
import { radial } from './gradient.js';

export function buoySprite(ctx, x, y) {
  ctx.fillStyle = radial(ctx,x,y,38,[[0,'#f8edacac'],[1,'#ffec9400']]);
  ctx.fillRect(x-38,y-38,76,76);
  ellipse(ctx,x,y+7,24,10,'#ffeea791','#ad8249');
  line(ctx,[[x,y+7],[x,y-24]],'#775544',4);
  ellipse(ctx,x,y-24,7,7,'#ffe88a','#a66939');
}
