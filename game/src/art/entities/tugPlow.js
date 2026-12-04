export function drawTugPlow(ctx, timeSec, overdrive) {
  const pulse = 0.82 + 0.18 * Math.sin(timeSec * 14);
  ctx.save();

  // Radiant thermal glow ahead of the heated plow blade
  const glowR = overdrive ? 68 : 44;
  const glow = ctx.createRadialGradient(64, 0, 4, 66, 0, glowR);
  glow.addColorStop(0.0, 'rgba(255,252,226,0.96)');
  glow.addColorStop(0.35, overdrive ? 'rgba(255,186,48,0.88)' : 'rgba(255,152,38,0.68)');
  glow.addColorStop(1.0, 'rgba(255,120,24,0)');
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.arc(64, 0, glowR, 0, Math.PI * 2);
  ctx.fill();

  // Curved heavy heated copper-steel plow blade
  const blade = ctx.createLinearGradient(36, -34, 72, 34);
  blade.addColorStop(0.0, '#8d360d');
  blade.addColorStop(0.42, '#f07c22');
  blade.addColorStop(0.75, '#ffd068');
  blade.addColorStop(1.0, '#fff9de');
  ctx.fillStyle = blade;
  ctx.beginPath();
  ctx.moveTo(36, -32);
  ctx.quadraticCurveTo(68, -22, 74, 0);
  ctx.quadraticCurveTo(68, 22, 36, 32);
  ctx.quadraticCurveTo(50, 0, 36, -32);
  ctx.closePath();
  ctx.fill();

  ctx.strokeStyle = '#471b08';
  ctx.lineWidth = 2;
  ctx.stroke();

  // White-hot thermal cutting edge
  ctx.strokeStyle = `rgba(255,253,234,${pulse})`;
  ctx.lineWidth = overdrive ? 5.2 : 3.4;
  ctx.beginPath();
  ctx.moveTo(41, -28);
  ctx.quadraticCurveTo(70, -18, 75, 0);
  ctx.quadraticCurveTo(70, 18, 41, 28);
  ctx.stroke();
  ctx.restore();
}
