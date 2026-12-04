import { STAGE_H, STAGE_W } from './config/constants.js';
import { createAnimClock } from './core/clock.js';
import { createGameState } from './sim/gameState.js';
import { stepSimulation } from './sim/stepLoop.js';
import { updateCamera } from './art/camera.js';
import { bindKeyboard } from './input/keyboard.js';
import { bindPointer } from './input/pointer.js';
import { parseBootQuery, applyShotPreset } from './shots/shotDirector.js';
import { renderFrame } from './shots/renderScene.js';

const canvas = document.getElementById('stage');
const ctx = canvas.getContext('2d');
canvas.width = STAGE_W;
canvas.height = STAGE_H;

const boot = parseBootQuery();
let state = createGameState(boot.seed);
const clock = createAnimClock();

if (boot.shot) {
  applyShotPreset(state, boot.shot);
  clock.setStatic(2.4);
} else {
  updateCamera(state, 1, true);
}

function restartExpedition(toMenu = false) {
  state = createGameState(boot.seed);
  state.screen = toMenu ? 'menu' : 'playing';
  updateCamera(state, 1, true);
}

bindKeyboard(() => state, restartExpedition);
bindPointer(canvas, () => state, restartExpedition);

// Expose read-only inspection hook for playtesting & verification
window.__SOLAR_PLOW__ = {
  getState: () => state,
};

function frame(nowMs) {
  const { dt, elapsed } = clock.step(nowMs);
  if (!boot.shot) {
    stepSimulation(state, dt, elapsed);
    updateCamera(state, dt, false);
  }
  renderFrame(ctx, state, boot.shot ? 2.4 : elapsed);
  requestAnimationFrame(frame);
}

renderFrame(ctx, state, 2.4);
requestAnimationFrame(frame);
