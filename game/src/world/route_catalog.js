export const ROUTES = [
  { id: 'north', name: 'North Fissure', target: 19, fuel: 19, minutes: 150, heat: 0, path: [14, 15, 16, 17, 18, 19], type: 'skim' },
  { id: 'cut', name: 'Core Cut', target: 19, fuel: 38, minutes: 60, heat: 0, path: [18, 19], type: 'thick', minimumHeat: 55 },
  { id: 'shelf', name: 'Outer Crystal Shelf', target: 21, fuel: 24, minutes: 210, heat: 0, path: [25, 26, 27, 28, 29, 30, 31, 32, 33, 21], type: 'skim' },
  { id: 'ridge', name: 'Shattered Glacier Ridge', target: 21, fuel: 42, minutes: 90, heat: 18, path: [14, 16, 18, 20, 21], type: 'thick' },
];
