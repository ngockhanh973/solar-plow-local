import { PLANET_CX, PLANET_CY, PLANET_R, clipGasGiantSphere } from './gasGiantBody.js';

export function drawGasGiantStorms(ctx, timeSec) {
  ctx.save();
  clipGasGiantSphere(ctx);

  // Swirling Great Amber Anticyclone storm oval
  const sx = PLANET_CX + 185 + Math.sin(timeSec * 0.2) * 5;
  const sy = 80;
  ctx.save();
  ctx.translate(sx, sy);
  ctx.rotate(-0.08);
  const eye = ctx.createRadialGradient(-8, -2, 4, 0, 0, 48);
  eye.addColorStop(0, '#fff2d0');
  eye.addColorStop(0.45, '#e89342');
  eye.addColorStop(0.78, '#b25422');
  eye.addColorStop(1, 'rgba(178,84,34,0)');
  ctx.fillStyle = eye;
  ctx.beginPath();
  ctx.ellipse(0, 0, 52, 16, 0, 0, Math.PI * 2);
  ctx.fill();

  // Inner spiral ribbon inside the storm
  ctx.strokeStyle = 'rgba(255,244,214,0.75)';
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.ellipse(0, 0, 30, 8, 0, 0.3, Math.PI * 1.7);
  ctx.stroke();
  ctx.restore();

  // Secondary turbulent wave eddies along cloud boundaries
  const eddies = [
    { x: 265, y: 74, rx: 46, ry: 9, col: 'rgba(255,243,210,0.58)' },
    { x: 470, y: 95, rx: 64, ry: 11, col: 'rgba(176,96,44,0.52)' },
    { x: 960, y: 66, rx: 52, ry: 10, col: 'rgba(246,216,160,0.56)' },
    { x: 1100, y: 52, rx: 40, ry: 8, col: 'rgba(130,162,188,0.48)' },
  ];
  for (const e of eddies) {
    ctx.fillStyle = e.col;
    ctx.beginPath();
    ctx.ellipse(e.x, e.y, e.rx, e.ry, 0.04, 0, Math.PI * 2);
    ctx.fill();
  }

  // Fine wavy turbulent streamlines
  ctx.strokeStyle = 'rgba(255,246,220,0.34)';
  ctx.lineWidth = 1.6;
  for (let band = 0; band < 3; band++) {
    const r = PLANET_R - 26 - band * 28;
    ctx.beginPath();
    for (let x = 20; x <= 1260; x += 24) {
      const dx = x - PLANET_CX;
      const yBase = PLANET_CY + Math.sqrt(Math.max(1, r * r - dx * dx));
      const wave = Math.sin(x * 0.032 + band * 2.1 + timeSec * 0.5) * 3.2;
      if (x === 20) ctx.moveTo(x, yBase + wave);
      else ctx.lineTo(x, yBase + wave);
    }
    ctx.stroke();
  }

  ctx.restore();
}
