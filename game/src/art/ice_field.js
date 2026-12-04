import { linear } from './gradient.js';
import { facets } from './ice_facets.js';
import { floes } from './ice_floes.js';

export function iceField(ctx, seed) {
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(0, 244);
  ctx.bezierCurveTo(354, 133, 995, 142, 1280, 116);
  ctx.lineTo(1280, 480);
  ctx.lineTo(0, 480);
  ctx.closePath();
  ctx.clip();
  ctx.fillStyle = linear(ctx, 0, 160, 250, 480, [[0,'#8ab7d5'],[.25,'#eef6f4'],[.53,'#bfdcea'],[1,'#d5edf4']]);
  ctx.fillRect(0, 110, 1280, 370);
  floes(ctx, seed);
  facets(ctx, seed + 1);
  ctx.restore();
}
