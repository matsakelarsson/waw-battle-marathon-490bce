[out:json][timeout:120];
// Named natural features, places, historic and archaeological sites round the plain of Marathon.
(
  nwr["natural"~"^(peak|hill|ridge|saddle|valley|wetland|beach|spring|cape|bay|peninsula|cliff|sand|scrub|heath)$"](38.04,23.86,38.21,24.11);
  nwr["place"](38.04,23.86,38.21,24.11);
  nwr["historic"](38.04,23.86,38.21,24.11);
  nwr["archaeological_site"](38.04,23.86,38.21,24.11);
  nwr["tourism"~"^(attraction|museum|viewpoint)$"](38.04,23.86,38.21,24.11);
  nwr["amenity"="place_of_worship"](38.04,23.86,38.21,24.11);
  nwr["mountain_pass"](38.04,23.86,38.21,24.11);
  nwr["leisure"="nature_reserve"](38.04,23.86,38.21,24.11);
  nwr["boundary"="protected_area"](38.04,23.86,38.21,24.11);
);
out tags center;
