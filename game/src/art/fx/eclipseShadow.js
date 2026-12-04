import { STAGE_H, STAGE_W } from '../../config/constants.js';

export function drawEclipseShadow(ctx, progress, timeSec) {
  if (progress <= 0.02) return;
  ctx.save();

  // Curved planetary eclipse umbra sweeping from right edge inward
  const edgeX = STAGE_W - progress * 540;
  const cx = edgeX + 760;
  const cy = STAGE_H * 0.56;
  const rad = 820;

  // Blazing golden solar corona rim along the eclipse edge
  const corona = ctx.createRadialGradient(cx, cy, rad - 26, cx, cy, rad + 42);
  corona.addColorStop(0, 'rgba(48,66,98,0)');
  corona.addColorStop(0.42, 'rgba(255,216,102,0.88)');
  corona.addColorStop(0.62, 'rgba(255,146,42,0.52)');
  corona.addColorStop(1, 'rgba(255,146,42,0)');
  ctx.strokeStyle = corona;
  ctx.lineWidth = 64;
  ctx.beginPath();
  ctx.arc(cx, cy, rad, Math.PI * 0.65, Math.PI * 1.35);
  ctx.stroke();

  // Translucent slate-indigo eclipse shadow (kept atmospheric so scene stays bright >=150)
  const umbra = ctx.createRadialGradient(cx, cy, rad * 0.3, cx, cy, rad);
  umbra.addColorStop(0, `rgba(42,58,86,${0.56 * progress})`);
  umbra.addColorStop(0.84, `rgba(56,74,108,${0.48 * progress})`);
  umbra.addColorStop(1, 'rgba(72,94,132,0.16)');
  ctx.fillStyle = umbra;
  ctx.beginPath();
  ctx.arc(cx, cy, rad, 0, Math.PI * 2);
  ctx.fill();

  // Animated golden corona prominence arcs
  ctx.strokeStyle = 'rgba(255,244,194,0.85)';
  ctx.lineWidth = 3;
  const shift = Math.sin(timeSec * 2.5) * 0.03;
  ctx.beginPath();
  ctx.arc(cx, cy, rad - 2, Math.PI * (0.78 + shift), Math.PI * (1.22 + shift));
  ctx.stroke();

  ctx.restore();
}
