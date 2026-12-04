import { ICE_STATE } from '../../world/sectors/sectorState.js';

export function drawWakeSteam(ctx, sector, x, y, w, h, timeSec) {
  if (sector.state !== ICE_STATE.MELTED && sector.state !== ICE_STATE.BUOYED) return;
  ctx.save();
  for (let i = 0; i < 3; i++) {
    const t = ((timeSec * 0.7 + i * 0.33 + sector.id * 0.17) % 1);
    const sx = x + w * (0.24 + i * 0.26) + Math.sin(timeSec * 2 + i) * 5;
    const sy = y + h * 0.55 - t * 24;
    const r = 6 + t * 11;
    ctx.fillStyle = `rgba(255,252,240,${(1 - t) * 0.36})`;
    ctx.beginPath();
    ctx.arc(sx, sy, r, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}
