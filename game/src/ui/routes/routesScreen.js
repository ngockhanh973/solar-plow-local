import { ROUTE_DILEMMAS } from '../../world/routes/routeCatalog.js';
import { drawRouteComparisonCard } from './routeCard.js';
import { drawModuleRackPanel } from './moduleRackPanel.js';
import { drawTopObjectiveBar } from '../hud/topObjectiveBar.js';
import { drawBadge } from '../primitives/badge.js';

export function drawRoutesScreen(ctx, state) {
  drawTopObjectiveBar(ctx, state);

  // Two mandatory side-by-side route dilemmas
  drawRouteComparisonCard(
    ctx,
    ROUTE_DILEMMAS[0],
    18,
    66,
    792,
    174,
    state.routeCursor === 0,
    state.routeOptionCursor[0],
  );
  drawRouteComparisonCard(
    ctx,
    ROUTE_DILEMMAS[1],
    18,
    250,
    792,
    174,
    state.routeCursor === 1,
    state.routeOptionCursor[1],
  );

  // 6-Slot Module Rack on the right
  drawModuleRackPanel(ctx, state, 824, 66, 438, 358);

  // Action hint footer
  drawBadge(ctx, 18, 434, 792, 36, 'ARROWS / 1-2 CHOOSE ROUTE   ·   ENTER COMMIT CUT   ·   ESC RETURN TO ICE', {
    bgTop: '#24475e',
    bgBottom: '#162d3d',
    textColor: '#fff5da',
    fontSize: 17,
    radius: 8,
  });
  drawBadge(ctx, 824, 434, 438, 36, 'TAB CYCLE SLOT   ·   DOCK (E) TO MOUNT', {
    bgTop: '#c9621c',
    bgBottom: '#993d0e',
    textColor: '#fff9ec',
    fontSize: 17,
    radius: 8,
  });
}
