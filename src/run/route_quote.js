import { remaining } from './eclipse_clock.js';
import { installed } from './module_rack.js';

export function routeQuote(state, route) {
  const coil = route.id === 'cut' && installed(state, 'coil');
  const minutes = route.minutes / (coil ? 1.4 : 1);
  const heat = route.heat / (installed(state, 'lining') ? 2 : 1);
  return {
    fuel: route.fuel, minutes, heat, coil, green: route.id !== 'cut' || coil,
    available: state.fuel >= route.fuel && remaining(state) > minutes &&
      state.heat >= Math.max(heat, route.minimumHeat ?? 0),
  };
}
