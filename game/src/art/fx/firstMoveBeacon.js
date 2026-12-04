export function drawFirstMoveBeacon(ctx, sector, x, y, w, h, timeSec) {
  const bob = Math.sin(timeSec * 5.2) * 5;
  ctx.save();
  ctx.strokeStyle = '#ff9818';
  ctx.lineWidth = 4;
  ctx.strokeRect(x - 2, y - 2, w + 4, h + 4);

  const cx = x + w * 0.5;
  const cy = y - 14 + bob;
  ctx.fillStyle = '#ff9818';
  ctx.strokeStyle = '#1b2632';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(cx, cy + 12);
  ctx.lineTo(cx - 11, cy - 4);
  ctx.lineTo(cx + 11, cy - 4);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.restore();
}
