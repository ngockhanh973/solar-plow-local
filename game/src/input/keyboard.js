import { handleMenuKey } from './menuInput.js';
import { handlePlayKey } from './playInput.js';
import { handleRouteKey } from './routeInput.js';
import { dismissDockToast } from './dockInput.js';
import { handleDebriefKey } from './debriefInput.js';

const PREVENT_KEYS = new Set([
  'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', ' ', 'Tab',
]);

export function bindKeyboard(getState, onRestart) {
  const onKeyDown = (event) => {
    const state = getState();
    const key = event.key;
    if (PREVENT_KEYS.has(key)) event.preventDefault();

    if (state.screen === 'menu') {
      handleMenuKey(state, key);
    } else if (state.screen === 'routes') {
      handleRouteKey(state, key);
    } else if (state.screen === 'debrief') {
      handleDebriefKey(state, key, onRestart);
    } else if (state.screen === 'playing') {
      if (!dismissDockToast(state, key)) handlePlayKey(state, key);
    }
  };
  window.addEventListener('keydown', onKeyDown);
  return () => window.removeEventListener('keydown', onKeyDown);
}
