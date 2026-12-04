import { roundRectPath } from '../../core/geometry.js';

export function drawKeycapItem(ctx, x, y, w, h, keyLabel, actionLabel) {
  ctx.save();
  // Outer translucent pill
  roundRectPath(ctx, x, y, w, h, 9);
  const bg = ctx.createLinearGradient(x, y, x, y + h);
  bg.addColorStop(0, 'rgba(255,250,236,0.95)');
  bg.addColorStop(1, 'rgba(232,218,188,0.92)');
  ctx.fillStyle = bg;
  ctx.fill();
  ctx.strokeStyle = '#9c5c26';
  ctx.lineWidth = 2;
  ctx.stroke();

  // Key badge on left
  const keyW = Math.min(108, w * 0.42);
  roundRectPath(ctx, x + 6, y + 6, keyW, h - 12, 6);
  const kg = ctx.createLinearGradient(x + 6, y + 6, x + 6, y + h - 6);
  kg.addColorStop(0, '#2a4054');
  kg.addColorStop(1, '#162432');
  ctx.fillStyle = kg;
  ctx.fill();

  ctx.fillStyle = '#ffe29a';
  ctx.font = '800 20px "Segoe UI", system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(keyLabel, x + 6 + keyW * 0.5, y + h * 0.52, keyW - 8);

  // Action text on right
  ctx.fillStyle = '#172432';
  ctx.font = '800 20px "Segoe UI", system-ui, sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText(actionLabel, x + keyW + 16, y + h * 0.52, w - keyW - 22);
  ctx.restore();
}
