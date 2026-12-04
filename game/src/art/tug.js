import { ellipse } from './ellipse.js';
import { thrustSparks } from './thrust_sparks.js';
import { nacelle } from './tug_nacelle.js';
import { tugHull } from './tug_hull.js';
import { canopy } from './tug_canopy.js';
import { plasmaProw } from './plasma_prow.js';

export function tug(ctx, x, y, scale, rotation, boost, time) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rotation);
  ctx.scale(scale, scale);
  ellipse(ctx, 0, 28, 138, 63, '#163f5661');
  thrustSparks(ctx,time,boost);
  nacelle(ctx, -46);
  nacelle(ctx, 49);
  tugHull(ctx);
  canopy(ctx);
  plasmaProw(ctx);
  ctx.restore();
}
