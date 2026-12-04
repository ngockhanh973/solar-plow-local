# Solar Plow

Melt lanes and haul Cryo-Cores to Refinery 01 before eclipse. Launch from the menu, spend fuel and time to move, salvage wrecks, anchor shortcuts, then dock with a core to secure the expedition. The clock advances on actions. Arrows or the flight buttons steer. T opens routes, B anchors, R toggles overdrive, F resupplies at the refinery, H waits, and E docks.

## Belt and salvage

- `world/ring_gen.js` builds 36 sectors in three bands of 12. `bands.js` names Inner Amber Dust, Mid Cobalt Ice, and Outer Diamond Frost. `sector_neighbors.js` connects adjacent spokes and bands. `fissure_shift.js` shifts fissures every 2.0h.
- `world/wreck_manifest.js` and `wreck_gen.js` place 18 named derelicts and cryo-vaults. Each grants one of 12 modules listed in `module_catalog.js`. `run/salvage.js` recovers fuel, cores, or the six buoys cached at geothermal vents. `module_rack.js` enforces six equipped slots. Inspect and fit parts in the map.

## Heat, time, and routes

- `run/expedition_state.js`, `fuel_tank.js`, and `eclipse_clock.js` start at 120 Slag-Fuel and 14.0h to eclipse. `world/ice_types.js` and `run/melt_economy.js` charge 6 Fuel / 0.5h for thick ice and 2 Fuel / 0.2h to skim a fissure. Overdrive adds 200% thrust and costs extra fuel.
- `run/melt_lane.js` and `wake_decay.js` keep lanes open for 3.0h. `buoy_anchor.js` makes an open shortcut permanent. `forecast.js` warns about nearby closure within two hours. `core_tow.js` caps the tow at two and values each core at 240 points.
- `world/route_catalog.js`, `run/route_quote.js`, and `take_route.js` share the route math. Vault-09 closes at eclipse. North Fissure costs 19 Fuel / 2.5h and Core Cut 38 Fuel / 1.0h at base. Induction Coil adds 40% melt speed, so Core Cut drops to about 43 minutes and turns green. Hesperia's Outer Crystal Shelf costs 24 Fuel / 3.5h with zero hull stress. Shattered Glacier Ridge costs 42 Fuel / 1.5h and reduces base Prow Heat by 18 percentage points.

## Flight and outcomes

- `ui/render_2d.js` selects the menu, flight, map, or ledger. `art/flight_scene.js` composes the gas giant, ice, wake, satellite, tug, tow, and eclipse shadow. Tug art spans `tug_hull.js`, `tug_nacelle.js`, `tug_canopy.js`, `plasma_prow.js`, and `engine_flare.js`. `ui/hud.js` and `field_log.js` display fuel, eclipse, discoveries, and named salvage.
- `run/refinery.js` unloads cores. `advance_clock.js` enforces the eclipse at T+14h. `finish.js`, `score.js`, and `postmortem.js` compute the result and diagnose losses. `ui/ledger_timeline.js` traces the actionable events and `guide_icons.js` shows Melt, Anchor, Escape.

## Deterministic frames

1. `shots/cruise_checkpoint.js` opens on the brass tug and Peregrine Array. Fuel 84/120, eclipse 06:30, discoveries 7/18.
2. The same checkpoint opens the tactical ring map and fitted six-slot rack. The route window is 06:30.
3. `shots/climax_checkpoint.js` has fuel 09, eclipse 00:25, two cores, +200% thrust, and a frozen wake at Sector 12.
4. `shots/ledger_replay.js` runs the actual action dispatcher. Its seed-41 expedition earns Rank B with 10/18 wrecks, 2,700m melted, 1,080 points, one core delivered, and one buoy anchored. It anchors in Hour 3, misses the Sector 11 anchor by Hour 9, and loses one 240-point core after the Sector 12 lane freezes. The forecast gave two hours' warning. Eclipse ends the run at Hour 14.
