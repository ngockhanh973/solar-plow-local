import { polygon } from './polygon.js';
import { line } from './line.js';
import { linear } from './gradient.js';
import { ellipse } from './ellipse.js';

export function dockStructure(ctx, x, y) {
  ctx.save();
  ctx.translate(x,y);
  ellipse(ctx,0,43,157,48,'#34557055');
  polygon(ctx,[[-151,20],[-71,-34],[81,-39],[146,4],[114,53],[-95,61]],
    linear(ctx,0,-39,0,60,[[0,'#fffadb'],[.52,'#b9b8a4'],[1,'#627784']]),'#566f7d',3);
  polygon(ctx,[[-138,23],[-59,-23],[62,-27],[112,1],[80,31],[-94,44]],'#326375','#fbdf99',3);
  line(ctx,[[-107,20],[-54,-12],[58,-14],[86,0],[68,19],[-86,31],[-107,20]],'#f9e5ae',2);
  for (let i=0;i<6;i++) line(ctx,[[-133+i*17,36],[-122+i*17,48]],'#f2b755',5);
  polygon(ctx,[[23,-28],[24,-83],[72,-100],[122,-83],[121,-23],[78,0]],'#dca263','#684d3c',2);
  polygon(ctx,[[24,-83],[72,-100],[122,-83],[78,-62]],'#fff0b8');
  polygon(ctx,[[35,-74],[75,-58],[75,-42],[35,-57]],'#264f62');
  polygon(ctx,[[80,-61],[114,-74],[114,-57],[80,-45]],'#498a9a');
  line(ctx, [[93,-91],[93,-122],[108,-126]],'#654d47',4);
  ellipse(ctx,108,-126,5,5,'#e88945');
  ctx.restore();
}
