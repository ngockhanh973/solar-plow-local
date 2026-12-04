import { roundRectPath } from '../../core/geometry.js';
import { clamp } from '../../core/math.js';

export function drawMeter(ctx, x, y, w, h, ratio, colorA = '#f59c2e', colorB = '#d45a16') {
  const r = clamp(ratio, 0, 1);
  ctx.save();
  roundRectPath(ctx, x, y, w, h, 4);
  ctx.fillStyle = 'rgba(28,46,64,0.22)';
  ctx.fill();

  if (r > 0.01) {
    roundRectPath(ctx, x + 1, y + 1, Math.max(4, (w - 2) * r), h - 2, 3);
    const g = ctx.createLinearGradient(x, y, x + w, y);
    g.addColorStop(0, colorA);
    g.addColorStop(1, colorB);
    ctx.fillStyle = g;
    ctx.fill();
  }
  ctx.strokeStyle = 'rgba(28,46,64,0.45)';
  ctx.lineWidth = 1.2;
  roundRectPath(ctx, x, y, w, h, 4);
  ctx.stroke();
  ctx.restore();
}
