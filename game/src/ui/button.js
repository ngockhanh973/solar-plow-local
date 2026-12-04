import { panel } from './panel.js';
import { text } from './typography.js';

export function button(view, label, x, y, w, h, action, value, theme) {
  panel(view.ctx,x,y,w,h,theme);
  text(view.ctx,label,x+w/2,y+h/2+7,19,{align:'center'});
  view.hit.push({x,y,w,h,action,value});
}
