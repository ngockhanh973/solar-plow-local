export function drawParticles(ctx, particles, toScreen) {
  ctx.save();
  for (const p of particles) {
    const pos = toScreen(p.x, p.y);
    const alpha = Math.max(0, p.life / p.maxLife);
    if (p.kind === 'spark') {
      ctx.fillStyle = `rgba(255,222,102,${alpha})`;
    } else if (p.kind === 'buoy') {
      ctx.fillStyle = `rgba(255,158,36,${alpha})`;
    } else {
      ctx.fillStyle = `rgba(244,252,255,${alpha * 0.75})`;
    }
    ctx.beginPath();
    ctx.arc(pos.x, pos.y, p.size * (0.5 + alpha * 0.7), 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}
