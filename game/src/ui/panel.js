import { linear } from '../art/gradient.js';
import { line } from '../art/line.js';

export function panel(ctx,x,y,w,h,theme='ice') {
  const colors = theme === 'gold' ? ['#fff8e4','#f1d6ab','#a66c48'] :
    theme === 'cyan' ? ['#eafff9','#aee2dd','#549d9b'] :
    theme === 'rose' ? ['#fff5e8','#ecc4ae','#ae745e'] : ['#f5fcf8','#c1dce7','#7298a8'];
  ctx.fillStyle = linear(ctx,x,y,x+w,y+h,[[0,colors[0]],[1,colors[1]]]);
  ctx.strokeStyle = colors[2];
  ctx.lineWidth=1.2;
  ctx.beginPath();
  ctx.moveTo(x+9,y);
  ctx.lineTo(x+w,y);
  ctx.lineTo(x+w,y+h-9);
  ctx.lineTo(x+w-9,y+h);
  ctx.lineTo(x,y+h);
  ctx.lineTo(x,y+9);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  line(ctx,[[x+11,y+2],[x+w-3,y+2]],'#ffffffa0');
}
