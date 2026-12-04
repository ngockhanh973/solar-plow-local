export function drawBuoyPod(ctx, cx, cy, timeSec, seed = 1) {
  const pulse = 0.65 + 0.35 * Math.sin(timeSec * 4.2 + seed);
  ctx.save();
  ctx.translate(cx, cy);

  // Radiant thermal ring keeping shortcut permanently thawed
  const glow = ctx.createRadialGradient(0, 0, 2, 0, 0, 22);
  glow.addColorStop(0, 'rgba(255,244,184,0.92)');
  glow.addColorStop(0.55, `rgba(255,158,36,${0.55 * pulse})`);
  glow.addColorStop(1, 'rgba(255,158,36,0)');
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.arc(0, 0, 22, 0, Math.PI * 2);
  ctx.fill();

  // Tripod pylon legs
  ctx.strokeStyle = '#3b2416';
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.moveTo(-7, 9);
  ctx.lineTo(0, -6);
  ctx.lineTo(7, 9);
  ctx.stroke();

  // Copper buoy head & beacon lamp
  ctx.fillStyle = '#e06c1c';
  ctx.beginPath();
  ctx.arc(0, -4, 5.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#fff7d0';
  ctx.beginPath();
  ctx.arc(0, -4, 2.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}
