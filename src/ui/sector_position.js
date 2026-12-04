export function sectorPosition(sector) {
  const angle = (sector.spoke - 3) * Math.PI / 6;
  const radius = 62 + sector.band * 32;
  return [335+Math.cos(angle)*radius*1.9,207+Math.sin(angle)*radius*.82];
}
