import { drawTugRcsFlares } from './tugRcsFlares.js';
import { drawTugHull } from './tugHull.js';
import { drawTugCabin } from './tugCabin.js';
import { drawTugPlow } from './tugPlow.js';

export function drawHeroTug(ctx, x, y, angle, scale, timeSec, overdrive) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  ctx.scale(scale, scale);

  drawTugRcsFlares(ctx, timeSec, overdrive);
  drawTugHull(ctx);
  drawTugCabin(ctx, timeSec);
  drawTugPlow(ctx, timeSec, overdrive);

  ctx.restore();
}
