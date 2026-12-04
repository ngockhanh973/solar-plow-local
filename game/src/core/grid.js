import { GRID_COLS, GRID_ROWS } from '../config/constants.js';

export function sectorIdFromCoords(col, row) {
  return col * GRID_ROWS + row + 1;
}

export function coordsFromSectorId(id) {
  const zero = id - 1;
  return {
    col: Math.floor(zero / GRID_ROWS),
    row: zero % GRID_ROWS,
  };
}

export function neighborSectorId(id, dCol, dRow) {
  const { col, row } = coordsFromSectorId(id);
  const nc = col + dCol;
  const nr = row + dRow;
  if (nc < 0 || nc >= GRID_COLS || nr < 0 || nr >= GRID_ROWS) return null;
  return sectorIdFromCoords(nc, nr);
}

export function gridDistance(idA, idB) {
  const a = coordsFromSectorId(idA);
  const b = coordsFromSectorId(idB);
  return Math.abs(a.col - b.col) + Math.abs(a.row - b.row);
}
