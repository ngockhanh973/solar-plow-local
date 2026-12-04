export function drawSectorLabel(ctx, sector, x, y, w, h, isCurrent, isTarget) {
  ctx.save();
  ctx.font = '800 13px "Segoe UI", sans-serif';
  ctx.textAlign = 'left';
  ctx.fillStyle = 'rgba(23,35,48,0.82)';
  ctx.fillText(String(sector.id).padStart(2, '0'), x + 8, y + 17);

  if (isTarget) {
    ctx.strokeStyle = '#ff981a';
    ctx.lineWidth = 3;
    ctx.strokeRect(x + 2, y + 2, w - 4, h - 4);
  }
  if (isCurrent) {
    ctx.strokeStyle = '#fff8d6';
    ctx.lineWidth = 2.5;
    ctx.strokeRect(x + 1, y + 1, w - 2, h - 2);
  }
  ctx.restore();
}
