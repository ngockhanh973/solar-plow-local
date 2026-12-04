export function drawTugCabin(ctx, timeSec) {
  ctx.save();
  // Armored dorsal bridge housing
  const cab = ctx.createLinearGradient(0, -14, 0, 14);
  cab.addColorStop(0, '#f5d29c');
  cab.addColorStop(0.5, '#d97a2c');
  cab.addColorStop(1, '#8c3b10');
  ctx.fillStyle = cab;
  ctx.beginPath();
  ctx.roundRect(-20, -13, 36, 26, 6);
  ctx.fill();
  ctx.strokeStyle = '#3d1c0c';
  ctx.lineWidth = 1.8;
  ctx.stroke();

  // Illuminated cyan bridge viewport glass
  const glass = ctx.createLinearGradient(2, -9, 16, 9);
  glass.addColorStop(0, '#e3feff');
  glass.addColorStop(0.45, '#5ae2f5');
  glass.addColorStop(1, '#1d7e9e');
  ctx.fillStyle = glass;
  ctx.beginPath();
  ctx.moveTo(2, -10);
  ctx.lineTo(15, -7);
  ctx.lineTo(15, 7);
  ctx.lineTo(2, 10);
  ctx.closePath();
  ctx.fill();

  // Diagonal reflection glint on canopy
  ctx.strokeStyle = 'rgba(255,255,255,0.85)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(4, -7);
  ctx.lineTo(12, -2);
  ctx.stroke();

  // Pulsing navigation lights & deck beacon
  const blink = 0.55 + 0.45 * Math.sin(timeSec * 6.0);
  ctx.fillStyle = `rgba(255,244,160,${blink})`;
  ctx.beginPath();
  ctx.arc(-10, 0, 3.2, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#7affd4';
  ctx.beginPath();
  ctx.arc(20, -24, 2.8, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#ff6a3c';
  ctx.beginPath();
  ctx.arc(20, 24, 2.8, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}
