import { STAGE_W } from '../../config/constants.js';

export const PLANET_CX = STAGE_W * 0.52;
export const PLANET_CY = -1140;
export const PLANET_R = 1262;

export function clipGasGiantSphere(ctx) {
  ctx.beginPath();
  ctx.arc(PLANET_CX, PLANET_CY, PLANET_R, 0, Math.PI * 2);
  ctx.clip();
}

export function drawGasGiantBody(ctx, timeSec) {
  ctx.save();
  clipGasGiantSphere(ctx);

  // Spherical base tone gradient
  const bodyGrad = ctx.createRadialGradient(
    PLANET_CX - 180, -30, 60,
    PLANET_CX, PLANET_CY + PLANET_R - 10, 820,
  );
  bodyGrad.addColorStop(0.0, '#f9e3b5');
  bodyGrad.addColorStop(0.45, '#e2a458');
  bodyGrad.addColorStop(0.82, '#bd7036');
  bodyGrad.addColorStop(1.0, '#7c4d3a');
  ctx.fillStyle = bodyGrad;
  ctx.fillRect(0, 0, STAGE_W, 140);

  // Curved planetary cloud belts following sphere curvature
  const bands = [
    { dr: 18, thick: 22, color: '#f7e5be', alpha: 0.92 },
    { dr: 36, thick: 16, color: '#cb7b3b', alpha: 0.88 },
    { dr: 52, thick: 18, color: '#f0c47e', alpha: 0.86 },
    { dr: 68, thick: 15, color: '#9e5c34', alpha: 0.78 },
    { dr: 83, thick: 17, color: '#e5cfab', alpha: 0.85 },
    { dr: 98, thick: 16, color: '#7d98ad', alpha: 0.62 },
    { dr: 114, thick: 18, color: '#d8924d', alpha: 0.82 },
  ];

  for (let i = 0; i < bands.length; i++) {
    const b = bands[i];
    const rad = PLANET_R - b.dr;
    ctx.strokeStyle = b.color;
    ctx.globalAlpha = b.alpha;
    ctx.lineWidth = b.thick;
    ctx.beginPath();
    const wobble = Math.sin(timeSec * 0.35 + i) * 1.4;
    ctx.arc(PLANET_CX, PLANET_CY + wobble, rad, Math.PI * 0.28, Math.PI * 0.72);
    ctx.stroke();
  }

  // Subtle spherical limb darkening from upper-right space side
  ctx.globalAlpha = 1;
  const term = ctx.createLinearGradient(0, 0, STAGE_W, 128);
  term.addColorStop(0.0, 'rgba(65,42,36,0.22)');
  term.addColorStop(0.38, 'rgba(255,232,184,0.06)');
  term.addColorStop(0.75, 'rgba(54,48,74,0.18)');
  term.addColorStop(1.0, 'rgba(42,46,68,0.34)');
  ctx.fillStyle = term;
  ctx.fillRect(0, 0, STAGE_W, 145);

  ctx.restore();
}
