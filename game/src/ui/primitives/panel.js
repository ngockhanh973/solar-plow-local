import { roundRectPath } from '../../core/geometry.js';

export function drawTexturedPanel(ctx, x, y, w, h, opts = {}) {
  const {
    radius = 10,
    topColor = 'rgba(255,244,214,0.88)',
    midColor = 'rgba(240,224,192,0.86)',
    bottomColor = 'rgba(202,228,238,0.88)',
    borderColor = '#a66328',
    borderWidth = 2,
    gridAlpha = 0.11,
  } = opts;

  ctx.save();
  roundRectPath(ctx, x, y, w, h, radius);
  const g = ctx.createLinearGradient(x, y, x + w * 0.85, y + h);
  g.addColorStop(0, topColor);
  g.addColorStop(0.52, midColor);
  g.addColorStop(1, bottomColor);
  ctx.fillStyle = g;
  ctx.fill();

  // Internal drafting grid + subtle diagonal sunlit sheen to prevent flat monochrome regions
  ctx.save();
  ctx.clip();
  const sheen = ctx.createLinearGradient(x, y, x + w, y);
  sheen.addColorStop(0, 'rgba(255,252,236,0.28)');
  sheen.addColorStop(0.45, 'rgba(255,220,150,0.06)');
  sheen.addColorStop(0.75, 'rgba(130,205,232,0.16)');
  sheen.addColorStop(1, 'rgba(255,246,216,0.22)');
  ctx.fillStyle = sheen;
  ctx.fillRect(x, y, w, h);

  ctx.strokeStyle = `rgba(24,78,104,${gridAlpha})`;
  ctx.lineWidth = 1;
  for (let gx = x + 16; gx < x + w; gx += 20) {
    ctx.beginPath();
    ctx.moveTo(gx, y);
    ctx.lineTo(gx, y + h);
    ctx.stroke();
  }
  for (let gy = y + 16; gy < y + h; gy += 20) {
    ctx.beginPath();
    ctx.moveTo(x, gy);
    ctx.lineTo(x + w, gy);
    ctx.stroke();
  }
  ctx.restore();

  roundRectPath(ctx, x, y, w, h, radius);
  ctx.strokeStyle = borderColor;
  ctx.lineWidth = borderWidth;
  ctx.stroke();
  ctx.restore();
}
