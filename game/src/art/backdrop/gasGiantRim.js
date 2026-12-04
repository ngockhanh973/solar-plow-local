import { PLANET_CX, PLANET_CY, PLANET_R } from './gasGiantBody.js';

export function drawGasGiantRim(ctx) {
  ctx.save();
  // Outer sunlit cyan-gold atmospheric scatter halo along curved horizon
  const halo = ctx.createRadialGradient(
    PLANET_CX, PLANET_CY, PLANET_R - 8,
    PLANET_CX, PLANET_CY, PLANET_R + 34,
  );
  halo.addColorStop(0.0, 'rgba(255,244,206,0.0)');
  halo.addColorStop(0.24, 'rgba(255,240,192,0.88)');
  halo.addColorStop(0.46, 'rgba(155,232,250,0.68)');
  halo.addColorStop(1.0, 'rgba(155,232,250,0.0)');

  ctx.strokeStyle = halo;
  ctx.lineWidth = 38;
  ctx.beginPath();
  ctx.arc(PLANET_CX, PLANET_CY, PLANET_R + 6, Math.PI * 0.25, Math.PI * 0.75);
  ctx.stroke();

  // Crisp luminous rim edge highlight
  ctx.strokeStyle = 'rgba(255,252,232,0.92)';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(PLANET_CX, PLANET_CY, PLANET_R, Math.PI * 0.25, Math.PI * 0.75);
  ctx.stroke();
  ctx.restore();
}
