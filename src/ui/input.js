import { command } from './keys.js';
import { hitTest } from './pointer.js';

export function bindInput(canvas,view,getState,dispatch) {
  window.addEventListener('keydown',event=>{
    const input=command(event.key,getState());
    if (!input) return;
    event.preventDefault();
    if (!event.repeat) dispatch(...input);
  });
  canvas.addEventListener('pointerup',event=>{
    const hit=hitTest(canvas,view.hit,event);
    if (hit) dispatch(hit.action,hit.value);
  });
  canvas.addEventListener('pointermove', event=>{
    canvas.style.cursor=hitTest(canvas,view.hit,event)?'pointer':'default';
  });
}
