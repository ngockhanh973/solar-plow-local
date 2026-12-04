import { AURELIA_SAT_SECTOR } from '../config/constants.js';
import { drawSunlitNebula } from '../art/backdrop/sunlitNebula.js';
import { drawStarfield } from '../art/backdrop/starfield.js';
import { drawGasGiantBody } from '../art/backdrop/gasGiantBody.js';
import { drawGasGiantStorms } from '../art/backdrop/gasGiantStorms.js';
import { drawGasGiantRim } from '../art/backdrop/gasGiantRim.js';
import { drawRingDepthLayer } from '../art/backdrop/ringDepthLayer.js';
import { drawIceShadow } from '../art/ice/iceShadow.js';
import { drawSectorPlate } from '../art/ice/sectorPlate.js';
import { drawCrackVeins } from '../art/ice/crackVeins.js';
import { drawFrostFacets } from '../art/ice/frostFacets.js';
import { drawFissureGlow } from '../art/ice/fissureGlow.js';
import { drawMeltedWake } from '../art/ice/meltedWake.js';
import { drawBuoyMarker } from '../art/ice/buoyMarker.js';
import { drawSectorLabel } from '../art/ice/sectorLabel.js';
import { drawWreckMarker } from '../art/entities/wreckIcon.js';
import { drawHeroTug } from '../art/entities/tugAssembler.js';
import { drawOverdriveAura } from '../art/fx/overdriveAura.js';
import { drawWakeSteam } from '../art/fx/steamPlume.js';
import { drawParticles } from '../art/fx/particleRenderer.js';
import { drawRoutePreviewArcs } from '../art/fx/routePreviewArc.js';
import { drawFirstMoveBeacon } from '../art/fx/firstMoveBeacon.js';
import { drawEclipseShadow } from '../art/fx/eclipseShadow.js';
import { drawHeatVignette } from '../art/fx/heatVignette.js';
import { createProjector } from '../art/camera.js';
import { eclipseShadowProgress } from '../sim/eclipseEngine.js';
import { getActiveObjective } from '../sim/objectiveEngine.js';
import { getFirstMoveHint } from '../sim/firstMoveHint.js';
import { findWreckBySector } from '../wrecks/wreckRegistry.js';
import { drawTopObjectiveBar } from '../ui/hud/topObjectiveBar.js';
import { drawBandIndicator } from '../ui/hud/bandIndicator.js';
import { drawTelemetryCluster } from '../ui/hud/telemetryCluster.js';
import { drawFieldLogPanel } from '../ui/hud/fieldLogPanel.js';
import { drawFirstMoveBanner } from '../ui/hud/firstMoveBanner.js';
import { drawOverdriveBadge } from '../ui/hud/overdriveBadge.js';
import { drawDiagnosticToast } from '../ui/hud/diagnosticToast.js';
import { drawControlsFooter } from '../ui/hud/controlsFooter.js';
import { drawDockBanner } from '../ui/dock/dockBanner.js';
import { drawMenuScreen } from '../ui/menu/menuScreen.js';
import { drawRoutesScreen } from '../ui/routes/routesScreen.js';
import { drawDebriefScreen } from '../ui/debrief/debriefScreen.js';

export function renderFrame(ctx, state, timeSec) {
  if (state.screen === 'debrief') {
    drawDebriefScreen(ctx, state);
    return;
  }

  // Layer 0 & 1: Sunlit Nebula, Starfield, Curved Gas Giant Limb (~25% top), Deep Parallax Slabs
  drawSunlitNebula(ctx, timeSec);
  drawStarfield(ctx, timeSec);
  drawGasGiantBody(ctx, timeSec);
  drawGasGiantStorms(ctx, timeSec);
  drawGasGiantRim(ctx);
  drawRingDepthLayer(ctx, timeSec, state.camera.x);

  // Layer 2: 36 Ring Ice Sectors (3 Bands)
  const proj = createProjector(state);
  const obj = getActiveObjective(state);
  const firstHint = getFirstMoveHint(state);

  for (const sector of state.world.sectors) {
    const p = proj.toScreen(sector.wx, sector.wy);
    if (p.x + sector.w < -40 || p.x > 1320) continue;
    const isCurrent = sector.id === state.sectorId;
    const isTarget = sector.id === obj.targetSector;

    drawIceShadow(ctx, p.x, p.y, sector.w, sector.h);
    drawSectorPlate(ctx, sector, p.x, p.y, sector.w, sector.h, isCurrent);
    drawCrackVeins(ctx, sector, p.x, p.y, sector.w, sector.h);
    drawFrostFacets(ctx, sector, p.x, p.y, sector.w, sector.h);
    drawFissureGlow(ctx, sector, p.x, p.y, sector.w, sector.h, timeSec);
    drawMeltedWake(ctx, sector, p.x, p.y, sector.w, sector.h, state.clockHours, timeSec);
    drawWakeSteam(ctx, sector, p.x, p.y, sector.w, sector.h, timeSec);
    drawBuoyMarker(ctx, sector, p.x, p.y, sector.w, sector.h, timeSec);
    drawSectorLabel(ctx, sector, p.x, p.y, sector.w, sector.h, isCurrent, isTarget);

    const wreck = findWreckBySector(state.world.wrecks, sector.id);
    if (wreck) {
      const isHeroSat = sector.id === AURELIA_SAT_SECTOR && state.shotMode === 1;
      drawWreckMarker(ctx, wreck, p.x + sector.w * 0.56, p.y + sector.h * 0.5, timeSec, isHeroSat);
    }
    if (firstHint && firstHint.sectorId === sector.id && state.screen === 'playing') {
      drawFirstMoveBeacon(ctx, sector, p.x, p.y, sector.w, sector.h, timeSec);
    }
  }

  if (state.screen === 'routes') {
    drawRoutePreviewArcs(ctx, state.world.sectors, proj.toScreen);
  }

  // Layer 3: Hero Copper/Orange Icebreaker Tug (~18-20% frame presence in Shot 1)
  if (state.screen !== 'menu') {
    const tugPos = proj.toScreen(state.tugVisual.x, state.tugVisual.y);
    const tugScale = state.shotMode === 1 ? 1.54 : (state.shotMode === 3 ? 1.48 : 1.05);
    const drawX = state.shotMode === 1 ? 236 : tugPos.x;
    const drawY = state.shotMode === 1 ? 174 : tugPos.y;
    drawOverdriveAura(ctx, drawX, drawY, timeSec, state.overdrive);
    drawHeroTug(ctx, drawX, drawY, state.tugVisual.angle, tugScale, timeSec, state.overdrive);
    drawParticles(ctx, state.particles, proj.toScreen);
  }

  // Atmospheric Eclipse Shadow & Warm Rim Glint
  drawEclipseShadow(ctx, eclipseShadowProgress(state), timeSec);
  drawHeatVignette(ctx, state.overdrive);

  // Active Screen UI Overlay
  if (state.screen === 'menu') {
    drawMenuScreen(ctx, timeSec);
  } else if (state.screen === 'routes') {
    drawRoutesScreen(ctx, state);
  } else {
    drawTopObjectiveBar(ctx, state);
    drawBandIndicator(ctx, state);
    drawOverdriveBadge(ctx, state);
    drawDockBanner(ctx, state);
    drawTelemetryCluster(ctx, state);
    drawFieldLogPanel(ctx, state);
    if (state.shotMode === 3 || state.freezeEvents.length > 0 || state.activeWarnings.length > 0) {
      drawDiagnosticToast(ctx, state);
    } else {
      drawFirstMoveBanner(ctx, state);
    }
    drawControlsFooter(ctx);
  }
}
