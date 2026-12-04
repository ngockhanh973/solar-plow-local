export function drawFrozenSolarSatellite(ctx, cx, cy, scale = 1, salvaged = false) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(scale, scale);
  ctx.rotate(-0.22);

  // Translucent ice crust burying lower half of satellite
  const frost = ctx.createRadialGradient(0, 6, 8, 0, 6, 62);
  frost.addColorStop(0, 'rgba(218,248,255,0.84)');
  frost.addColorStop(0.65, 'rgba(116,204,234,0.52)');
  frost.addColorStop(1, 'rgba(116,204,234,0)');
  ctx.fillStyle = frost;
  ctx.beginPath();
  ctx.ellipse(0, 8, 62, 26, 0, 0, Math.PI * 2);
  ctx.fill();

  // Twin gridded blue photovoltaic solar wings
  for (const side of [-1, 1]) {
    const wx = side < 0 ? -56 : 14;
    const wg = ctx.createLinearGradient(wx, -14, wx + 42, 14);
    wg.addColorStop(0, '#1e5b88');
    wg.addColorStop(0.5, '#3b92c4');
    wg.addColorStop(1, '#184266');
    ctx.fillStyle = wg;
    ctx.fillRect(wx, -12, 42, 24);
    ctx.strokeStyle = '#d9f6ff';
    ctx.lineWidth = 1.6;
    ctx.strokeRect(wx, -12, 42, 24);

    // Solar cell grid lines
    ctx.strokeStyle = 'rgba(190,238,255,0.68)';
    ctx.lineWidth = 1;
    for (let gx = wx + 10.5; gx < wx + 40; gx += 10.5) {
      ctx.beginPath();
      ctx.moveTo(gx, -12);
      ctx.lineTo(gx, 12);
      ctx.stroke();
    }
    ctx.beginPath();
    ctx.moveTo(wx, 0);
    ctx.lineTo(wx + 42, 0);
    ctx.stroke();
  }

  // Gold Kapton-foil hexagonal satellite bus
  const bus = ctx.createLinearGradient(-12, -14, 12, 14);
  bus.addColorStop(0, '#ffe896');
  bus.addColorStop(0.5, '#d9932c');
  bus.addColorStop(1, '#8c5212');
  ctx.fillStyle = bus;
  ctx.beginPath();
  ctx.moveTo(-10, -14);
  ctx.lineTo(10, -14);
  ctx.lineTo(15, 0);
  ctx.lineTo(10, 14);
  ctx.lineTo(-10, 14);
  ctx.lineTo(-15, 0);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#47280a';
  ctx.lineWidth = 1.8;
  ctx.stroke();

  // Dish antenna + status beacon
  ctx.strokeStyle = '#eefaff';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(0, -19, 8, Math.PI * 0.15, Math.PI * 0.85);
  ctx.stroke();
  ctx.fillStyle = salvaged ? '#2ad49c' : '#ff9f1c';
  ctx.beginPath();
  ctx.arc(0, 0, 3.5, 0, Math.PI * 2);
  ctx.fill();

  // Ice crystal shards overlapping wing edges
  ctx.fillStyle = 'rgba(232,250,255,0.78)';
  ctx.beginPath();
  ctx.moveTo(-36, 12);
  ctx.lineTo(-22, -2);
  ctx.lineTo(-12, 14);
  ctx.closePath();
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(22, 14);
  ctx.lineTo(35, -3);
  ctx.lineTo(44, 13);
  ctx.closePath();
  ctx.fill();

  ctx.restore();
}
