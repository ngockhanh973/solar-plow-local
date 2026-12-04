import { bandForSector } from '../../world/bands/bandIndex.js';
import { chamferRectPath } from '../../core/geometry.js';

export function drawCrackVeins(ctx, sector, x, y, w, h) {
  const band = bandForSector(sector.id);
  ctx.save();
  chamferRectPath(ctx, x + 1, y + 1, w - 2, h - 2, 8);
  ctx.clip();

  for (const c of sector.decor.crackAngles) {
    const sx = x + c.x0 * w;
    const sy = y + c.y0 * h;
    const ex = sx + Math.cos(c.angle) * c.len * w;
    const ey = sy + Math.sin(c.angle) * c.len * h;
    const mx = sx + (ex - sx) * c.branch;
    const my = sy + (ey - sy) * c.branch;
    const bx = mx + Math.cos(c.angle + 0.85) * c.len * w * 0.45;
    const by = my + Math.sin(c.angle + 0.85) * c.len * h * 0.45;

    // Dark fracture shadow
    ctx.strokeStyle = band.veinDark;
    ctx.globalAlpha = 0.48;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(sx, sy);
    ctx.lineTo(mx, my);
    ctx.lineTo(ex, ey);
    ctx.moveTo(mx, my);
    ctx.lineTo(bx, by);
    ctx.stroke();

    // Bright crystalline specular edge
    ctx.strokeStyle = band.veinLight;
    ctx.globalAlpha = 0.65;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(sx + 1, sy + 1);
    ctx.lineTo(mx + 1, my + 1);
    ctx.lineTo(ex + 1, ey + 1);
    ctx.stroke();
  }
  ctx.restore();
}
