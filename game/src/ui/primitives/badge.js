import { roundRectPath } from '../../core/geometry.js';

export function drawBadge(ctx, x, y, w, h, text, opts = {}) {
  const {
    bgTop = '#e88224',
    bgBottom = '#ba4d12',
    textColor = '#fffaf0',
    fontSize = 18,
    radius = 7,
  } = opts;

  ctx.save();
  roundRectPath(ctx, x, y, w, h, radius);
  const g = ctx.createLinearGradient(x, y, x, y + h);
  g.addColorStop(0, bgTop);
  g.addColorStop(1, bgBottom);
  ctx.fillStyle = g;
  ctx.fill();
  ctx.strokeStyle = 'rgba(255,248,224,0.65)';
  ctx.lineWidth = 1.5;
  ctx.stroke();

  ctx.fillStyle = textColor;
  ctx.font = `800 ${fontSize}px "Segoe UI", system-ui, sans-serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, x + w * 0.5, y + h * 0.52, w - 10);
  ctx.restore();
}
