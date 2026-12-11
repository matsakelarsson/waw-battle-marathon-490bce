[out:json][timeout:120];
// Everything built or tagged as land use in and round the Great Marsh (Schinias):
// the rowing centre's grounds, the transmitter station, the old airstrip, drains.
(
  nwr["landuse"](38.134,23.995,38.175,24.065);
  nwr["man_made"](38.134,23.995,38.175,24.065);
  nwr[~"^(aeroway|disused:aeroway|abandoned:aeroway|was:aeroway)$"~"."](38.134,23.995,38.175,24.065);
  nwr["military"](38.134,23.995,38.175,24.065);
  nwr["leisure"](38.134,23.995,38.175,24.065);
  nwr["amenity"="parking"](38.134,23.995,38.175,24.065);
  way["highway"](38.134,23.995,38.175,24.065);
  nwr["natural"](38.134,23.995,38.175,24.065);
  nwr["waterway"](38.134,23.995,38.175,24.065);
);
out geom;
