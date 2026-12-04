export function drawCoreGlyph(ctx, x, y, r = 9) {
  ctx.save();
  ctx.translate(x, y);
  const g = ctx.createRadialGradient(0, 0, 1, 0, 0, r * 1.4);
  g.addColorStop(0, '#ffffff');
  g.addColorStop(0.5, '#68ecff');
  g.addColorStop(1, 'rgba(40,170,210,0)');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(0, 0, r * 1.4, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#1d6f8f';
  ctx.strokeStyle = '#dffbff';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(0, -r);
  ctx.lineTo(r * 0.82, 0);
  ctx.lineTo(0, r);
  ctx.lineTo(-r * 0.82, 0);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.restore();
}
