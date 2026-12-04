import { STAGE_H, STAGE_W } from '../../config/constants.js';

const SLABS = [
  { x: 95, y: 158, w: 155, h: 42, tilt: -0.09, band: 'amber' },
  { x: 340, y: 404, w: 190, h: 48, tilt: 0.05, band: 'amber' },
  { x: 580, y: 148, w: 175, h: 38, tilt: -0.04, band: 'cobalt' },
  { x: 840, y: 416, w: 205, h: 44, tilt: 0.06, band: 'cobalt' },
  { x: 1090, y: 172, w: 165, h: 40, tilt: -0.08, band: 'diamond' },
  { x: 160, y: 315, w: 120, h: 34, tilt: 0.08, band: 'amber' },
];

export function drawRingDepthLayer(ctx, timeSec, camX) {
  ctx.save();
  // Sweeping orbital ring dust arcs in mid-depth background
  for (let i = 0; i < 4; i++) {
    ctx.strokeStyle = i % 2 === 0 ? 'rgba(255,244,214,0.34)' : 'rgba(92,174,206,0.28)';
    ctx.lineWidth = 10 + i * 5;
    ctx.beginPath();
    ctx.ellipse(STAGE_W * 0.52, -740, 1280 + i * 95, 960 + i * 62, 0, Math.PI * 0.3, Math.PI * 0.7);
    ctx.stroke();
  }

  // Deep parallax floating ring icebergs (Layer 1 depth)
  for (let i = 0; i < SLABS.length; i++) {
    const s = SLABS[i];
    const px = ((s.x - camX * 0.18 + Math.sin(timeSec * 0.3 + i) * 6) % (STAGE_W + 200) + STAGE_W + 200) % (STAGE_W + 200) - 100;
    ctx.save();
    ctx.translate(px, s.y);
    ctx.rotate(s.tilt);
    const g = ctx.createLinearGradient(0, -s.h / 2, 0, s.h / 2);
    if (s.band === 'amber') {
      g.addColorStop(0, 'rgba(250,224,174,0.46)');
      g.addColorStop(1, 'rgba(198,144,80,0.32)');
    } else if (s.band === 'cobalt') {
      g.addColorStop(0, 'rgba(202,240,252,0.48)');
      g.addColorStop(1, 'rgba(84,158,194,0.34)');
    } else {
      g.addColorStop(0, 'rgba(240,250,255,0.52)');
      g.addColorStop(1, 'rgba(130,192,218,0.34)');
    }
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.moveTo(-s.w * 0.45, -s.h * 0.45);
    ctx.lineTo(s.w * 0.48, -s.h * 0.32);
    ctx.lineTo(s.w * 0.38, s.h * 0.48);
    ctx.lineTo(-s.w * 0.5, s.h * 0.36);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  // Subtle sunlit floor horizon frost mist
  const mist = ctx.createLinearGradient(0, STAGE_H - 72, 0, STAGE_H);
  mist.addColorStop(0, 'rgba(220,242,250,0)');
  mist.addColorStop(1, 'rgba(232,244,248,0.42)');
  ctx.fillStyle = mist;
  ctx.fillRect(0, STAGE_H - 72, STAGE_W, 72);
  ctx.restore();
}
