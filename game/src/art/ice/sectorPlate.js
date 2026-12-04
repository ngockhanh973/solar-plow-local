import { chamferRectPath } from '../../core/geometry.js';
import { bandForSector } from '../../world/bands/bandIndex.js';
import { ICE_STATE } from '../../world/sectors/sectorState.js';

export function drawSectorPlate(ctx, sector, x, y, w, h, isCurrent) {
  const band = bandForSector(sector.id);
  ctx.save();

  // Lower 3D ice shelf edge (depth thickness)
  chamferRectPath(ctx, x, y + 4, w, h, 9);
  ctx.fillStyle = band.iceBottom;
  ctx.fill();

  // Main ice surface gradient
  chamferRectPath(ctx, x, y, w, h, 9);
  const grad = ctx.createLinearGradient(x, y, x + w * 0.35, y + h);
  if (sector.state === ICE_STATE.REFROZEN) {
    grad.addColorStop(0, '#c8e4f2');
    grad.addColorStop(0.5, '#89bfd6');
    grad.addColorStop(1, '#5d95b2');
  } else {
    grad.addColorStop(0, band.iceTop);
    grad.addColorStop(0.55, band.iceMid);
    grad.addColorStop(1, band.iceBottom);
  }
  ctx.fillStyle = grad;
  ctx.fill();

  // Top-left sunlit specular bevel highlight
  ctx.strokeStyle = isCurrent ? '#fff9d6' : 'rgba(255,252,240,0.72)';
  ctx.lineWidth = isCurrent ? 3 : 1.6;
  ctx.stroke();
  ctx.restore();
}
