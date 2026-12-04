import { neighborSectorId } from '../../core/grid.js';

const DIRS = [
  { dCol: 1, dRow: 0, key: 'ArrowRight', label: '→' },
  { dCol: -1, dRow: 0, key: 'ArrowLeft', label: '←' },
  { dCol: 0, dRow: -1, key: 'ArrowUp', label: '↑' },
  { dCol: 0, dRow: 1, key: 'ArrowDown', label: '↓' },
];

export function getAdjacentSectors(sectorId, sectors) {
  const result = [];
  for (const dir of DIRS) {
    const nid = neighborSectorId(sectorId, dir.dCol, dir.dRow);
    if (nid !== null) {
      result.push({ dir, sector: sectors[nid - 1] });
    }
  }
  return result;
}
