[out:json][timeout:180];
// Streams, ditches, lakes, wetlands and the coastline, with geometry.
(
  way["waterway"](38.04,23.86,38.21,24.11);
  relation["waterway"](38.04,23.86,38.21,24.11);
  way["natural"~"^(water|wetland|coastline|beach|bay|spring)$"](38.04,23.86,38.21,24.11);
  relation["natural"~"^(water|wetland|bay)$"](38.04,23.86,38.21,24.11);
  node["natural"="spring"](38.04,23.86,38.21,24.11);
  way["water"](38.04,23.86,38.21,24.11);
  way["landuse"~"^(reservoir|basin)$"](38.04,23.86,38.21,24.11);
);
out geom;
