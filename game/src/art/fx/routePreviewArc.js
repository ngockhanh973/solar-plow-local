export function drawRoutePreviewArcs(ctx, sectors, toScreen) {
  const sec10 = sectors[9];
  const sec18 = sectors[17];
  if (!sec10 || !sec18) return;

  const p0 = toScreen(sec10.wx + sec10.w * 0.5, sec10.wy + sec10.h * 0.5);
  const p1 = toScreen(sec18.wx + sec18.w * 0.5, sec18.wy + sec18.h * 0.5);
  ctx.save();
  ctx.setLineDash([8, 6]);

  // North Fissure arc (cyan)
  ctx.strokeStyle = 'rgba(26,158,194,0.85)';
  ctx.lineWidth = 3.5;
  ctx.beginPath();
  ctx.moveTo(p0.x, p0.y);
  ctx.quadraticCurveTo((p0.x + p1.x) * 0.5, Math.min(p0.y, p1.y) - 55, p1.x, p1.y);
  ctx.stroke();

  // Core Cut arc (copper-amber)
  ctx.strokeStyle = 'rgba(224,104,26,0.9)';
  ctx.beginPath();
  ctx.moveTo(p0.x, p0.y);
  ctx.quadraticCurveTo((p0.x + p1.x) * 0.5, Math.max(p0.y, p1.y) + 28, p1.x, p1.y);
  ctx.stroke();

  ctx.restore();
}
