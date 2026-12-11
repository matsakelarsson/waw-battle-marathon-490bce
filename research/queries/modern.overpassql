[out:json][timeout:180];
// Modern works to leave out of the relief: the rowing centre, the airfield, main roads,
// quarries, built-up land, reservoirs and dams.
(
  nwr["aeroway"](38.04,23.86,38.21,24.11);
  nwr["sport"~"rowing|canoe"](38.04,23.86,38.21,24.11);
  nwr["leisure"~"^(sports_centre|stadium|track|marina|golf_course)$"](38.04,23.86,38.21,24.11);
  way["highway"~"^(motorway|trunk|primary|secondary|tertiary)(_link)?$"](38.04,23.86,38.21,24.11);
  nwr["landuse"~"^(quarry|residential|industrial|commercial|retail|military|landfill|construction|brownfield)$"](38.04,23.86,38.21,24.11);
  nwr["man_made"~"^(dam|embankment|breakwater|pier|groyne|reservoir_covered|wastewater_plant)$"](38.04,23.86,38.21,24.11);
  nwr["waterway"="dam"](38.04,23.86,38.21,24.11);
  nwr["water"~"reservoir|basin|canal|lagoon"](38.04,23.86,38.21,24.11);
  nwr["landuse"~"^(reservoir|basin)$"](38.04,23.86,38.21,24.11);
  nwr["military"](38.04,23.86,38.21,24.11);
);
out geom;
