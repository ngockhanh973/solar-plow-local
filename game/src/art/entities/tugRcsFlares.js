export function drawTugRcsFlares(ctx, timeSec, overdrive) {
  const flicker = 0.85 + 0.25 * Math.sin(timeSec * 28);
  const scale = overdrive ? 1.75 : 1.0;

  // Twin rear/lateral RCS thruster plumes
  const nozzles = [
    { x: -64, y: -17, len: 56 * scale * flicker, w: 12 * scale },
    { x: -64, y: 17, len: 56 * scale * flicker, w: 12 * scale },
  ];

  for (const n of nozzles) {
    ctx.save();
    ctx.translate(n.x, n.y);

    // Outer cyan-gold RCS cone
    const outer = ctx.createLinearGradient(0, 0, -n.len, 0);
    outer.addColorStop(0.0, '#ffffff');
    outer.addColorStop(0.28, overdrive ? '#ffd65c' : '#7cf3ff');
    outer.addColorStop(0.68, overdrive ? 'rgba(255,126,28,0.75)' : 'rgba(62,196,238,0.68)');
    outer.addColorStop(1.0, 'rgba(255,214,92,0)');
    ctx.fillStyle = outer;
    ctx.beginPath();
    ctx.moveTo(0, -n.w * 0.55);
    ctx.lineTo(-n.len, 0);
    ctx.lineTo(0, n.w * 0.55);
    ctx.closePath();
    ctx.fill();

    // Inner incandescent core
    ctx.fillStyle = '#fffdf0';
    ctx.beginPath();
    ctx.moveTo(0, -n.w * 0.24);
    ctx.lineTo(-n.len * 0.45, 0);
    ctx.lineTo(0, n.w * 0.24);
    ctx.closePath();
    ctx.fill();

    // Bright flare starburst at nozzle lip
    ctx.fillStyle = 'rgba(255,252,230,0.9)';
    ctx.beginPath();
    ctx.arc(0, 0, 5.5 * (overdrive ? 1.3 : 1), 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
}
