import { clock } from '../run/eclipse_clock.js';

export function routeDetail(route,quote) {
  if (quote.coil) return 'COIL FITTED · '+clock(quote.minutes);
  if (route.id==='shelf') return 'ZERO HULL STRESS';
  if (quote.heat) return '−'+quote.heat+'% PROW HEAT';
  return route.id==='cut' ? '55% HEAT REQUIRED' : 'LOW FUEL ROUTE';
}
