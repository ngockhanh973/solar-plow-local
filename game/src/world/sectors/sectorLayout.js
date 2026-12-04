import { GRID_COLS, GRID_ROWS } from '../../config/constants.js';

export function sectorWorldPos(col, row) {
  const spacingX = 128;
  const spacingY = 76;
  const arcOffset = Math.pow((col - (GRID_COLS - 1) / 2) / 4.2, 2) * 34;
  return {
    wx: col * spacingX + (row % 2) * 14,
    wy: row * spacingY - arcOffset,
    w: 114,
    h: 64,
  };
}
