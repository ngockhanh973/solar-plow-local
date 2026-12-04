import { STAGE_H, STAGE_W } from '../../config/constants.js';

const STARS = [];
for (let i = 0; i < 110; i++) {
  const s = (i * 2654435761) >>> 0;
  STARS.push({
    x: (s % STAGE_W),
    y: ((s >>> 10) % STAGE_H),
    r: 0.9 + ((s >>> 20) % 18) * 0.11,
    phase: (i * 0.73) % (Math.PI * 2),
    warm: i % 3 === 0,
  });
}

export function drawStarfield(ctx, timeSec) {
  ctx.save();
  for (const st of STARS) {
    const twinkle = 0.55 + 0.45 * Math.sin(timeSec * 1.8 + st.phase);
    ctx.fillStyle = st.warm
      ? `rgba(255,248,214,${0.5 + twinkle * 0.45})`
      : `rgba(255,255,255,${0.45 + twinkle * 0.5})`;
    ctx.beginPath();
    ctx.arc(st.x, st.y, st.r, 0, Math.PI * 2);
    ctx.fill();
    if (st.r > 2.1) {
      ctx.strokeStyle = `rgba(255,244,204,${0.38 * twinkle})`;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(st.x - 5, st.y);
      ctx.lineTo(st.x + 5, st.y);
      ctx.moveTo(st.x, st.y - 5);
      ctx.lineTo(st.x, st.y + 5);
      ctx.stroke();
    }
  }
  ctx.restore();
}
