import { chamferRectPath } from '../../core/geometry.js';
import { REFREEZE_HOURS } from '../../config/constants.js';
import { ICE_STATE } from '../../world/sectors/sectorState.js';

export function drawMeltedWake(ctx, sector, x, y, w, h, clockHours, timeSec) {
  if (sector.state !== ICE_STATE.MELTED && sector.state !== ICE_STATE.BUOYED) return;
  ctx.save();
  chamferRectPath(ctx, x + 4, y + 4, w - 8, h - 8, 7);

  const warmRatio = sector.buoyed || sector.refreezeAt === null
    ? 1
    : Math.max(0.15, Math.min(1, (sector.refreezeAt - clockHours) / REFREEZE_HOURS));

  const grad = ctx.createLinearGradient(x, y, x + w, y + h);
  if (sector.buoyed) {
    grad.addColorStop(0, '#ffe89e');
    grad.addColorStop(0.5, '#f6a83b');
    grad.addColorStop(1, '#d96f1e');
  } else {
    grad.addColorStop(0, warmRatio > 0.45 ? '#ffe39c' : '#cbe8f2');
    grad.addColorStop(0.5, warmRatio > 0.45 ? '#f29a38' : '#7ec2db');
    grad.addColorStop(1, '#c8641d');
  }
  ctx.fillStyle = grad;
  ctx.fill();

  // Glowing thermal ripple lines
  const wave = Math.sin(timeSec * 3.5 + sector.id) * 2.5;
  ctx.strokeStyle = 'rgba(255,250,224,0.72)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(x + 14, y + h * 0.48 + wave);
  ctx.quadraticCurveTo(x + w * 0.5, y + h * 0.34 - wave, x + w - 14, y + h * 0.52 + wave);
  ctx.stroke();

  // Refreeze countdown pill if unbuoyed
  if (!sector.buoyed && sector.refreezeAt !== null) {
    const rem = Math.max(0, sector.refreezeAt - clockHours);
    ctx.fillStyle = rem <= 2.0 ? 'rgba(196,46,28,0.92)' : 'rgba(28,44,62,0.82)';
    ctx.fillRect(x + 6, y + h - 20, 48, 15);
    ctx.fillStyle = '#fff9ea';
    ctx.font = '700 11px "Segoe UI", sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText(`${rem.toFixed(1)}H`, x + 10, y + h - 9);
  }
  ctx.restore();
}
