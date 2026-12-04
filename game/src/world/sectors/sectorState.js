export const ICE_STATE = {
  THICK: 'thick',
  FISSURE: 'fissure',
  MELTED: 'melted',
  BUOYED: 'buoyed',
  REFROZEN: 'refrozen',
};

export function isWarmSector(sector) {
  return sector.state === ICE_STATE.MELTED || sector.state === ICE_STATE.BUOYED;
}
