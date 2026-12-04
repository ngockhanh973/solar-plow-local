# SOLAR PLOW — Architecture & Spec Outline

## Core Concept
Pure offline HTML5 Canvas 2D thermal-icebreaker expedition game (`1280x480` panoramic contact-sheet native stage, zero external libraries). Unified mechanic: **"Melt lanes, don't chart them."** Pilot a copper/orange thermal icebreaker tug plowing glowing wakes through a sunlit gas-giant ice ring before Total Eclipse freezes the ring solid.

## Exact Verified Spec Numbers (Code-Matched in `game/src/config/constants.js`)
- **36 Ring Sectors** across **3 Bands** (`12` sectors each): **Inner Amber Dust** (`01–12`), **Mid Cobalt Ice** (`13–24`), **Outer Diamond Frost** (`25–36`).
- **18 Derelict Wrecks & Cryo-Vaults** (`w01`–`w18`), including `Aurelia Array-02` (frozen solar-array satellite, Sec 06), `Vault-09` (Sec 18), and `Hesperia Probe Shelf` (Sec 22).
- **12 Hull/Thermal Modules** (`m01`–`m12`) mountable into a **6-Slot Module Rack**.
- **6 Thermal Buoys** (`START_BUOYS = 6`): anchoring keeps a sector wake permanently thawed as a shortcut.
- **Starting Resources**: **120 Slag-Fuel** + **14.0h** (`14:00 LEFT` hard Total Eclipse deadline at `T+14.0h`).
- **Movement Costs**: Thick ice **6 Fuel + 0.5h**; Fissure slip **2 Fuel + 0.2h**; Warm/Buoyed wake **1 Fuel + 0.1h**; Wait (`H`) **+0.5h**.
- **Ring Timers**: Melted lanes refreeze after **3.0h** (2.0h forecast warning lead); Fissures shift every **2.0h**; **OVERDRIVE +200%** (`R`) halves thick-ice melt time and boosts extraction.
- **Direct In-Game Route Comparisons**:
  - **Vault-09**: `NORTH FISSURE` (**19 Fuel / 2.5h**) vs `CORE CUT` (**38 Fuel / 1.0h**).
  - **Hesperia Probe Shelf**: `SHELF FISSURE` (**24 Fuel / 3.5h**) vs `RIDGE` (**42 Fuel / 1.5h, -18% Prow Heat**).
- **Controls**: `ENTER` launch/commit/restart · `ARROWS` steer/melt · `T` routes + module rack · `B` anchor buoy · `R` overdrive +200% · `H` wait · `E` dock/salvage · `ESC` back.
- **Postmortem Diagnostic**: Generated from live run wake telemetry (`diagnosticEngine.js`), matching: `WAKE FROZE AT SECTOR 12 — BUOY NOT ANCHORED BY HOUR 9, FORECAST WARNED 2H AHEAD — LAST SAFE CHANCE: ANCHOR BUOY AT SECTOR 11`.

## File Structure by System (`155` files under `game/`)
- **Entry & Config (`4`)**: `game/index.html`, `game/style.css`, `game/src/main.js`, `game/src/config/constants.js`.
- **Core Math & Palette (`10`)**: `game/src/core/{rng,math,color,format,events,clock,geometry,grid,palette,typography}.js`.
- **Ring World, Bands & Routes (`15`)**: `game/src/world/worldBuilder.js`, `bands/{innerAmber,midCobalt,outerDiamond,bandIndex}.js`, `sectors/{sectorLayout,sectorState,bandDecor,sectorFactory,fissureCycle,refreezeEngine,sectorGraph}.js`, `routes/{vault09Route,hesperiaRoute,routeCatalog}.js`.
- **18 Wrecks & Cryo-Vaults (`19`)**: `game/src/wrecks/wreckRegistry.js` + `w01_aurelia_array.js` through `w18_alabaster_ark.js`.
- **12 Modules & 6-Slot Rack (`15`)**: `game/src/modules/{moduleRegistry,moduleRack,moduleStats}.js` + `m01_copper_plow.js` through `m12_eclipse_capacitor.js`.
- **Simulation Engines (`20`)**: `game/src/sim/{gameState,fieldLog,heatEngine,wakeTracker,eclipseEngine,moveAction,buoyAction,overdriveAction,waitAction,salvagePool,dockAction,routeAction,diagnosticEngine,scoreCalc,ledgerEngine,objectiveEngine,firstMoveHint,particles,audioSynth,stepLoop}.js`.
- **Input (`7`)**: `game/src/input/{keyboard,pointer,menuInput,playInput,routeInput,dockInput,debriefInput}.js`.
- **Multi-Layer Art & FX (`31`)**: `game/src/art/camera.js`, `backdrop/{sunlitNebula,starfield,gasGiantBody,gasGiantStorms,gasGiantRim,ringDepthLayer}.js`, `ice/{iceShadow,sectorPlate,crackVeins,frostFacets,fissureGlow,meltedWake,buoyMarker,sectorLabel}.js`, `entities/{buoyPod,tugRcsFlares,tugHull,tugCabin,tugPlow,tugAssembler,solarSatellite,wreckIcon,coreGlow}.js`, `fx/{eclipseShadow,overdriveAura,steamPlume,particleRenderer,routePreviewArc,firstMoveBeacon,heatVignette}.js`.
- **UI & Screens (`28`)**: `game/src/ui/primitives/{panel,badge,meter,keycap}.js`, `hud/{topObjectiveBar,bandIndicator,telemetryCluster,fieldLogPanel,firstMoveBanner,overdriveBadge,diagnosticToast,controlsFooter}.js`, `menu/{menuBackdrop,menuHeader,menuKeyGrid,menuScreen}.js`, `routes/{deltaTag,routeCard,moduleSlot,moduleRackPanel,routesScreen}.js`, `dock/dockBanner.js`, `debrief/{blueprintBackdrop,rankSeal,timelineBar,ledgerTable,postmortemStrip,debriefScreen}.js`.
- **Contact-Sheet Presets & Scene (`6`)**: `game/src/shots/{shot1PlasmaWake,shot2RouteWindow,shot3LastLight,shot4ExpeditionLedger,shotDirector,renderScene}.js`.
