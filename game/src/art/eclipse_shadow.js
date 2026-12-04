import { linear } from './gradient.js';

export function eclipseShadow(ctx, fraction) {
  if (fraction <= 0) return;
  const edge = 85 + fraction * 630;
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(0,0);
  ctx.lineTo(edge-180,0);
  ctx.bezierCurveTo(edge+90,180,edge-250,367,edge+90,480);
  ctx.lineTo(0,480);
  ctx.closePath();
  ctx.fillStyle=linear(ctx,0,0,edge+92,0,[[0,'#273653b8'],[.43,'#405d84a0'],[.87,'#526f9855'],[1,'#88a2b512']]);
  ctx.fill();
  ctx.strokeStyle='#687e9c78';
  ctx.lineWidth=3;
  ctx.stroke();
  ctx.restore();
}
