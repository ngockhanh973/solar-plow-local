import { chamferRectPath } from '../../core/geometry.js';

export function drawFrostFacets(ctx, sector, x, y, w, h) {
  ctx.save();
  chamferRectPath(ctx, x + 2, y + 2, w - 4, h - 4, 7);
  ctx.clip();

  for (const f of sector.decor.facets) {
    const fx = x + f.x * w;
    const fy = y + f.y * h;
    const fw = f.w * w;
    const fh = f.h * h;
    ctx.fillStyle = `rgba(255,253,246,${f.alpha})`;
    ctx.beginPath();
    ctx.moveTo(fx, fy + fh * 0.4);
    ctx.lineTo(fx + fw * 0.55, fy);
    ctx.lineTo(fx + fw, fy + fh * 0.65);
    ctx.lineTo(fx + fw * 0.35, fy + fh);
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();
}
