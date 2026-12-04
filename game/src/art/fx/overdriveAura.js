export function drawOverdriveAura(ctx, x, y, timeSec, active) {
  if (!active) return;
  ctx.save();
  ctx.translate(x, y);

  for (let i = 0; i < 3; i++) {
    const phase = ((timeSec * 1.6 + i * 0.33) % 1);
    const rx = 56 + phase * 95;
    const ry = 32 + phase * 52;
    ctx.strokeStyle = `rgba(255,222,102,${(1 - phase) * 0.78})`;
    ctx.lineWidth = 3.5 - phase * 2;
    ctx.beginPath();
    ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
    ctx.stroke();
  }

  // High-energy thermal streaks
  ctx.strokeStyle = 'rgba(255,246,196,0.75)';
  ctx.lineWidth = 2.4;
  for (let i = -2; i <= 2; i++) {
    const ly = i * 22;
    ctx.beginPath();
    ctx.moveTo(-135 - Math.abs(i) * 14, ly);
    ctx.lineTo(-55, ly);
    ctx.stroke();
  }
  ctx.restore();
}
