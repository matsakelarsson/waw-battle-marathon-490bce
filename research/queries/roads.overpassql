[out:json][timeout:180];
// All named roads and tracks, to trace the old routes (coast road, Vrana road, Kephisia road).
(
  way["highway"]["name"](38.04,23.86,38.21,24.11);
  way["highway"~"^(track|path|unclassified)$"](38.04,23.86,38.21,24.11);
);
out geom;
