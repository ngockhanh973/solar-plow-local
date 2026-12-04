import { ellipse } from './ellipse.js';
import { linear, radial } from './gradient.js';
import { planetBands } from './planet_bands.js';

export function planet(ctx) {
  ctx.save();
  ellipse(ctx, 472, -106, 737, 254, null, '#f9ddac85');
  ctx.clip();
  ctx.fillStyle = linear(ctx, 160, 0, 260, 165, [[0,'#9b6863'],[.4,'#e4ad78'],[.82,'#fff1bb'],[1,'#fffce6']]);
  ctx.fillRect(0, 0, 1280, 200);
  planetBands(ctx);
  ctx.fillStyle = radial(ctx, 470, 180, 250, [[0,'#fff6cb95'],[1,'#fff0b000']]);
  ctx.fillRect(0, 0, 1280, 200);
  ctx.restore();
  ellipse(ctx, 472, -106, 737, 254, null, '#fff0cf');
}
