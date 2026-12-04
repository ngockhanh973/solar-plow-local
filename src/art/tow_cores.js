import { line } from './line.js';
import { polygon } from './polygon.js';
import { ellipse } from './ellipse.js';
import { linear } from './gradient.js';

export function towCores(ctx, x, y, count) {
  for (let i = 0; i<count; i++) {
    const px = x - 239 - i*88;
    const py = y + 29 + i*33;
    line(ctx,[[px+32,py],[px+56,py-12],[i ? px+72 : x-120, i ? py-33 : y+28]],'#805a35',3);
    ellipse(ctx,px,py+15,44,17,'#163e6655');
    polygon(ctx,[[px-39,py-12],[px-23,py-24],[px+23,py-22],[px+40,py-9],[px+34,py+12],[px-29,py+17]],
      linear(ctx,px,py-25,px,py+17,[[0,'#fffbd1'],[.5,'#63d9de'],[1,'#256f8b']]),'#2d6177',2);
    line(ctx,[[px-19,py-21],[px-17,py+14]],'#f2bb72',7);
    line(ctx,[[px+20,py-19],[px+21,py+11]],'#efba6b',7);
    line(ctx,[[px-10,py-7],[px+12,py-7]],'#ecffff',3);
  }
}
