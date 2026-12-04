import { ellipse } from '../art/ellipse.js';
import { radial } from '../art/gradient.js';
import { linear } from '../art/gradient.js';

export function ringTracks(ctx) {
  for(let band=2;band>=0;band--) {
    const radius = 77+band*32;
    ellipse(ctx,335,207,radius*1.9,radius*.82,
      linear(ctx,95,100,530,305,[[0,['#eec990','#d0f2fb','#e9fbfc'][band]],[1,['#dd985b','#8cbed6','#aacbdc'][band]]]),'#5e8f9f');
  }
  ellipse(ctx,335,207,75,29,radial(ctx,318,197,100,[[0,'#fff8cf'],[.6,'#e4a472'],[1,'#936c6a']]),'#fff4ca');
}
