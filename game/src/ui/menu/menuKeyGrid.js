import { drawKeycapItem } from '../primitives/keycap.js';

const KEYS = [
  ['ENTER', 'LAUNCH'],
  ['ARROWS', 'STEER'],
  ['T', 'ROUTES'],
  ['B', 'ANCHOR BUOY'],
  ['R', 'OVERDRIVE'],
  ['H', 'WAIT'],
  ['E', 'DOCK'],
  ['ESC', 'BACK'],
];

export function drawMenuKeyGrid(ctx) {
  const startX = 128;
  const startY = 216;
  const colW = 244;
  const rowH = 64;
  const gapX = 16;
  const gapY = 16;

  for (let i = 0; i < KEYS.length; i++) {
    const col = i % 4;
    const row = Math.floor(i / 4);
    const x = startX + col * (colW + gapX);
    const y = startY + row * (rowH + gapY);
    drawKeycapItem(ctx, x, y, colW, rowH, KEYS[i][0], KEYS[i][1]);
  }
}
