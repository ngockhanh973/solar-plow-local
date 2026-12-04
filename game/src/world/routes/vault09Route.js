export const VAULT_09_ROUTE = {
  id: 'vault-09',
  targetName: 'VAULT-09',
  targetSector: 18,
  bandLabel: 'MID COBALT ICE',
  options: [
    {
      id: 'north-fissure',
      label: 'NORTH FISSURE',
      fuelCost: 19,
      hoursCost: 2.5,
      prowHeatDelta: 0,
      summary: '19 FUEL / 2.5H',
      tag: 'LOW FUEL',
      pathSectors: [9, 13, 17, 18],
    },
    {
      id: 'core-cut',
      label: 'CORE CUT',
      fuelCost: 38,
      hoursCost: 1.0,
      prowHeatDelta: -6,
      summary: '38 FUEL / 1.0H',
      tag: 'FAST -1.5H',
      pathSectors: [10, 14, 18],
    },
  ],
  deltaSummary: '+19 FUEL vs -1.5H SAVED',
};
