import { playTone } from '../sim/audioSynth.js';

export function handleMenuKey(state, key) {
  if (key === 'Enter' || key === ' ') {
    state.screen = 'playing';
    playTone(520, 0.1);
    return true;
  }
  return false;
}
