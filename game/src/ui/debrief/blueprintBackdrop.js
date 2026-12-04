import { STAGE_H, STAGE_W } from '../../config/constants.js';

export function drawBlueprintBackdrop(ctx) {
  // Multi-stop sunlit amber-to-cyan drafting parchment (brightness ~180, zero flat zones >10%)
  const bg = ctx.createLinearGradient(0, 0, STAGE_W, STAGE_H);
  bg.addColorStop(0.0, '#f9e4b4');
  bg.addColorStop(0.32, '#edd09c');
  bg.addColorStop(0.62, '#c8e4ee');
  bg.addColorStop(1.0, '#9fcbe0');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, STAGE_W, STAGE_H);

  // Soft sunlit nebula puffs & curved gas giant rings watermark
  ctx.save();
  const glow = ctx.createRadialGradient(260, 140, 20, 260, 140, 420);
  glow.addColorStop(0, 'rgba(255,248,224,0.55)');
  glow.addColorStop(1, 'rgba(255,248,224,0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, STAGE_W, STAGE_H);

  for (let i = 0; i < 8; i++) {
    ctx.strokeStyle = i % 2 === 0 ? 'rgba(196,120,44,0.22)' : 'rgba(34,122,158,0.20)';
    ctx.lineWidth = 14 + i * 5;
    ctx.beginPath();
    ctx.arc(STAGE_W * 0.84, STAGE_H * 0.2, 130 + i * 68, 0, Math.PI * 2);
    ctx.stroke();
  }

  // Blueprint drafting grid
  ctx.strokeStyle = 'rgba(26,76,102,0.12)';
  ctx.lineWidth = 1;
  for (let x = 0; x <= STAGE_W; x += 24) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, STAGE_H);
    ctx.stroke();
  }
  for (let y = 0; y <= STAGE_H; y += 24) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(STAGE_W, y);
    ctx.stroke();
  }
  ctx.restore();
}
