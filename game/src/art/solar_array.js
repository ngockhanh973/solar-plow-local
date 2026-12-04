import { linear } from './gradient.js';
import { line } from './line.js';

export function solarArray(ctx, x, y, width) {
  ctx.fillStyle = linear(ctx,x,y,x+width,y+43,[[0,'#263c70'],[.55,'#4c7bb0'],[1,'#8ebdd0']]);
  ctx.fillRect(x,y,width,43);
  ctx.strokeStyle = '#d4edf6';
  ctx.lineWidth = 2;
  ctx.strokeRect(x,y,width,43);
  for (let col=1;col<7;col++) line(ctx,[[x+width*col/7,y],[x+width*col/7,y+43]],'#a4ccdd',1);
  for (let row=1;row<4;row++) line(ctx,[[x,y+43*row/4],[x+width,y+43*row/4]],'#85a9be',1);
}
