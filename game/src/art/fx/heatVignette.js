import { STAGE_H, STAGE_W } from '../../config/constants.js';

export function drawHeatVignette(ctx, overdrive) {
  ctx.save();
  const g = ctx.createRadialGradient(
    STAGE_W * 0.5, STAGE_H * 0.52, 260,
    STAGE_W * 0.5, STAGE_H * 0.52, 740,
  );
  g.addColorStop(0, 'rgba(255,244,206,0)');
  g.addColorStop(1, overdrive ? 'rgba(255,192,72,0.22)' : 'rgba(255,236,192,0.14)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, STAGE_W, STAGE_H);
  ctx.restore();
}
