import { drawFrozenSolarSatellite } from './solarSatellite.js';

export function drawWreckMarker(ctx, wreck, cx, cy, timeSec, heroSat = false) {
  if (wreck.kind === 'solar-satellite') {
    drawFrozenSolarSatellite(ctx, cx, cy, heroSat ? 1.15 : 0.72, wreck.salvaged);
    return;
  }

  ctx.save();
  ctx.translate(cx, cy);
  const pulse = 0.7 + 0.3 * Math.sin(timeSec * 3.8 + wreck.sectorId);

  if (wreck.kind === 'cryo-vault') {
    // Pressurized Cryo-Vault canister
    ctx.fillStyle = wreck.salvaged ? 'rgba(42,164,132,0.32)' : `rgba(255,172,42,${0.42 * pulse})`;
    ctx.beginPath();
    ctx.arc(0, 0, 17, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = wreck.salvaged ? '#589488' : '#2a5a78';
    ctx.strokeStyle = '#fff5d6';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(-13, -9, 26, 18, 5);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = wreck.salvaged ? '#9ef5d8' : '#7ef4ff';
    ctx.fillRect(-5, -5, 10, 10);
  } else {
    // Derelict hulk rib icon
    ctx.fillStyle = wreck.salvaged ? '#6e8c9c' : '#c96722';
    ctx.strokeStyle = '#241812';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(-12, 6);
    ctx.lineTo(-4, -9);
    ctx.lineTo(12, -5);
    ctx.lineTo(7, 9);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = wreck.salvaged ? '#9ef5d8' : '#ffe588';
    ctx.beginPath();
    ctx.arc(2, 0, 3, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}
