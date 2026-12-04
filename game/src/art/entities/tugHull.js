export function drawTugHull(ctx) {
  ctx.save();

  // Drop shadow on ice below tug
  ctx.fillStyle = 'rgba(24,52,74,0.28)';
  ctx.beginPath();
  ctx.ellipse(-4, 24, 72, 22, 0, 0, Math.PI * 2);
  ctx.fill();

  // Rear thruster housings
  ctx.fillStyle = '#4c372d';
  ctx.fillRect(-66, -24, 18, 14);
  ctx.fillRect(-66, 10, 18, 14);
  ctx.strokeStyle = '#f2b16b';
  ctx.lineWidth = 1.4;
  ctx.strokeRect(-66, -24, 18, 14);
  ctx.strokeRect(-66, 10, 18, 14);

  // Main armored copper/orange tugboat hull
  const hullGrad = ctx.createLinearGradient(0, -32, 0, 32);
  hullGrad.addColorStop(0.0, '#ffc378');
  hullGrad.addColorStop(0.24, '#ee7f28');
  hullGrad.addColorStop(0.62, '#c85514');
  hullGrad.addColorStop(1.0, '#7c2e0a');
  ctx.fillStyle = hullGrad;
  ctx.beginPath();
  ctx.moveTo(-54, -22);
  ctx.lineTo(18, -28);
  ctx.lineTo(48, -16);
  ctx.lineTo(54, 0);
  ctx.lineTo(48, 16);
  ctx.lineTo(18, 28);
  ctx.lineTo(-54, 22);
  ctx.lineTo(-60, 0);
  ctx.closePath();
  ctx.fill();

  ctx.strokeStyle = '#3d1c0c';
  ctx.lineWidth = 2.2;
  ctx.stroke();

  // Upper sunlit specular bevel ridge
  ctx.strokeStyle = 'rgba(255,244,212,0.82)';
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.moveTo(-48, -17);
  ctx.lineTo(18, -22);
  ctx.lineTo(44, -12);
  ctx.stroke();

  // Armored copper plate seams & industrial rivets
  ctx.strokeStyle = 'rgba(72,28,10,0.52)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(-22, -23);
  ctx.lineTo(-22, 23);
  ctx.moveTo(8, -26);
  ctx.lineTo(8, 26);
  ctx.moveTo(-54, 0);
  ctx.lineTo(46, 0);
  ctx.stroke();

  ctx.fillStyle = '#ffd59a';
  for (const rx of [-44, -32, -12, 0, 20, 32]) {
    ctx.fillRect(rx, -14, 2.5, 2.5);
    ctx.fillRect(rx, 11, 2.5, 2.5);
  }

  // Side thermal radiator fins
  ctx.fillStyle = '#3a4f63';
  ctx.fillRect(-46, -29, 26, 6);
  ctx.fillRect(-46, 23, 26, 6);
  ctx.fillStyle = '#ffad42';
  ctx.fillRect(-42, -28, 18, 2.5);
  ctx.fillRect(-42, 25, 18, 2.5);

  ctx.restore();
}
