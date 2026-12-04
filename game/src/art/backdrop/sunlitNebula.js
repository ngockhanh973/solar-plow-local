import { STAGE_H, STAGE_W } from '../../config/constants.js';

export function drawSunlitNebula(ctx, timeSec) {
  const base = ctx.createLinearGradient(0, 0, STAGE_W, STAGE_H);
  base.addColorStop(0.0, '#f5deb0');
  base.addColorStop(0.28, '#e8cda0');
  base.addColorStop(0.56, '#c7e3ee');
  base.addColorStop(0.82, '#9ecbe0');
  base.addColorStop(1.0, '#dceaf0');
  ctx.fillStyle = base;
  ctx.fillRect(0, 0, STAGE_W, STAGE_H);

  // Layered warm sunlit dust nebulae to break up any uniform color zones
  const clouds = [
    { x: 210, y: 185, rx: 320, ry: 120, c0: 'rgba(255,240,198,0.68)', c1: 'rgba(255,220,160,0)' },
    { x: 640, y: 270, rx: 390, ry: 145, c0: 'rgba(130,206,232,0.52)', c1: 'rgba(130,206,232,0)' },
    { x: 1030, y: 210, rx: 340, ry: 135, c0: 'rgba(248,214,154,0.55)', c1: 'rgba(248,214,154,0)' },
    { x: 420, y: 390, rx: 360, ry: 110, c0: 'rgba(92,166,204,0.44)', c1: 'rgba(92,166,204,0)' },
    { x: 910, y: 395, rx: 320, ry: 120, c0: 'rgba(255,235,190,0.48)', c1: 'rgba(255,235,190,0)' },
  ];
  for (let i = 0; i < clouds.length; i++) {
    const c = clouds[i];
    const drift = Math.sin(timeSec * 0.25 + i * 1.4) * 14;
    ctx.save();
    ctx.translate(c.x + drift, c.y);
    ctx.scale(1, c.ry / c.rx);
    const g = ctx.createRadialGradient(0, 0, 12, 0, 0, c.rx);
    g.addColorStop(0, c.c0);
    g.addColorStop(1, c.c1);
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(0, 0, c.rx, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // Sunlit diagonal atmospheric light shafts
  ctx.save();
  for (let i = 0; i < 6; i++) {
    const sx = 90 + i * 220;
    const beam = ctx.createLinearGradient(sx, 0, sx + 150, STAGE_H);
    beam.addColorStop(0, 'rgba(255,249,224,0.22)');
    beam.addColorStop(0.5, 'rgba(255,232,175,0.08)');
    beam.addColorStop(1, 'rgba(255,249,224,0)');
    ctx.fillStyle = beam;
    ctx.beginPath();
    ctx.moveTo(sx, 0);
    ctx.lineTo(sx + 88, 0);
    ctx.lineTo(sx + 230, STAGE_H);
    ctx.lineTo(sx + 125, STAGE_H);
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();
}
