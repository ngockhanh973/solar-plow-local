import { ellipse } from './ellipse.js';
import { solarArray } from './solar_array.js';
import { polygon } from './polygon.js';
import { line } from './line.js';
import { linear } from './gradient.js';

export function satellite(ctx, x, y) {
  ctx.save();
  ctx.translate(x,y);
  ctx.rotate(-.27);
  ellipse(ctx,9,23,174,36,'#37588055');
  line(ctx,[[-145,5],[143,5]],'#475f70',8);
  solarArray(ctx,-157,-14,119);
  solarArray(ctx,42,-15,109);
  polygon(ctx,[[-39,-22],[-6,-39],[42,-15],[42,22],[5,40],[-36,16]],
    linear(ctx,0,-37,0,45,[[0,'#f5e3bb'],[.48,'#bdac8d'],[1,'#626f79']]),'#61717c',2);
  ellipse(ctx,6,-9,27,17,'#ecf2dc','#616d72');
  ellipse(ctx,6,-10,19,10,'#8fa7ae');
  line(ctx,[[6,-9],[19,-55],[30,-60]],'#d7edf0',4);
  polygon(ctx,[[-153,26],[-128,16],[-126,29],[-71,11],[-62,31],[-3,18],[32,34],[91,26],[166,18],[155,50],[-77,58]],
    linear(ctx,0,11,0,57,[[0,'#f5ffffc7'],[1,'#a6d0e4']]),'#effcff');
  ctx.restore();
}
