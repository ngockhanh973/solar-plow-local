import { ICE_STATE } from '../../world/sectors/sectorState.js';

export function drawFissureGlow(ctx, sector, x, y, w, h, timeSec) {
  if (sector.state !== ICE_STATE.FISSURE) return;
  const pulse = 0.72 + 0.28 * Math.sin(timeSec * 3.2 + sector.id);
  ctx.save();

  // Deep sunlit turquoise fissure channel
  ctx.strokeStyle = `rgba(22,126,158,${0.82 * pulse})`;
  ctx.lineWidth = 7.5;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.beginPath();
  ctx.moveTo(x + w * 0.12, y + h * 0.64);
  ctx.lineTo(x + w * 0.38, y + h * 0.42);
  ctx.lineTo(x + w * 0.65, y + h * 0.56);
  ctx.lineTo(x + w * 0.88, y + h * 0.32);
  ctx.stroke();

  // Bright cyan inner core
  ctx.strokeStyle = `rgba(194,250,255,${0.94 * pulse})`;
  ctx.lineWidth = 3;
  ctx.stroke();

  // Cost pill indicator inside fissure tile
  ctx.fillStyle = 'rgba(18,74,98,0.85)';
  ctx.fillRect(x + w - 42, y + 5, 36, 16);
  ctx.fillStyle = '#e8fbff';
  ctx.font = '700 11px "Segoe UI", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('2F', x + w - 24, y + 17);
  ctx.restore();
}
