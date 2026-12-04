import { chamferRectPath } from '../../core/geometry.js';

export function drawIceShadow(ctx, x, y, w, h) {
  ctx.save();
  chamferRectPath(ctx, x + 4, y + 6, w, h, 9);
  ctx.fillStyle = 'rgba(34,68,94,0.22)';
  ctx.fill();
  ctx.restore();
}
