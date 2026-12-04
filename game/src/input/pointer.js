import { STAGE_H, STAGE_W } from '../config/constants.js';
import { commitSelectedRoute } from '../sim/routeAction.js';

export function bindPointer(canvas, getState, onRestart) {
  const onClick = (event) => {
    const rect = canvas.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width) * STAGE_W;
    const y = ((event.clientY - rect.top) / rect.height) * STAGE_H;
    const state = getState();

    if (state.screen === 'menu') {
      state.screen = 'playing';
      return;
    }
    if (state.screen === 'debrief') {
      onRestart();
      return;
    }
    if (state.screen === 'routes') {
      if (x < 810 && y > 80 && y < 445) {
        state.routeCursor = y < 268 ? 0 : 1;
        state.routeOptionCursor[state.routeCursor] = x < 415 ? 0 : 1;
        commitSelectedRoute(state);
      } else if (x > 1160 && y < 70) {
        state.screen = 'playing';
      }
    }
  };
  canvas.addEventListener('click', onClick);
  return () => canvas.removeEventListener('click', onClick);
}
