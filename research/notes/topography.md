# The ground of Marathon, 490 BCE

What the plain was like on the day, for drawing `terrain` in `battle.yaml`:
the frame of hills, the marshes, the shore, the streams, the roads, the
monuments, where modern scholars put the armies, and which modern works to
leave out of the relief. Every coordinate is `[lon, lat]` (WGS 84) with its
source; **sure**, **fair** and **guess** say how far to trust it.

The narrative and the forces are in the other notes of this folder; this note
only places things.

## Files

| File | What it is |
|---|---|
| `queries/named.overpassql`, `water.overpassql`, `modern.overpassql`, `roads.overpassql`, `marsh-works.overpassql` | The OpenStreetMap queries (bbox 38.04–38.21 N, 23.86–24.11 E; the last one only the Great Marsh). |
| `queries/wikidata-around.sparql` | Wikidata items within 11 km of the plain, with Pleiades ids. |
| `fetch.sh` (the blocks marked "Topography") | Fetches all of the above, the Pleiades entries, the Wikipedia articles, the open-access papers and the web pages quoted below into `downloads/`. |
| `dem.mjs` | Samples today's surface (Copernicus GLO-30, the DEM `tools/terrain.mjs` uses): `at`, `top` (highest cell near a point), `line` (profile). |
| `osm-features.mjs` → `notes/osm-features.geojson` | Today's marshes, coast, streams, spring and the modern works to leave out, joined and simplified from the OSM extracts; each feature lists its OSM ids. |
| `low-ground.mjs` → `notes/low-ground.geojson` | Today's low ground behind the beaches (≤ 1 m for the Great Marsh, ≤ 3 m for the Little Marsh), the first guess at the marshes of 490 BCE. |

To rebuild: `sh research/fetch.sh`, then
`node research/osm-features.mjs > research/notes/osm-features.geojson` and
`(node research/low-ground.mjs great 1; node research/low-ground.mjs little 3)`
(the second writes one FeatureCollection per call; `low-ground.geojson` is the
two joined, pieces under 5 ha dropped).

## Sources used

- **Vanderpool 1966**: E. Vanderpool, "A monument to the battle of Marathon",
  *Hesperia* 35, 93–106 (open, ASCSA; `downloads/topo-vanderpool-1966-hesperia.pdf`).
  The trophy column, the Persian camp, the fighting at the ships, the Charadra.
- **Macan 1895**: R. W. Macan, *Herodotus IV–VI*, vol. 2, App. X (Internet
  Archive OCR, fetched by the sources research: `downloads/macan-1895-vol2.txt`).
  The 19th-century history of the question: Leake, Finlay, Lolling, Duncker,
  Busolt.
- **Munro 1926**: J. A. R. Munro, "Marathon", *Cambridge Ancient History* IV,
  ch. VIII (online copy at cristoraul.org; `downloads/topo-cah4-ch8-marathon.txt`).
  The Vrana-camp reconstruction.
- **Sears & Butera 2019**: M. A. Sears and C. J. Butera, *Battles and
  Battlefields of Ancient Greece*, ch. 1, "The Battle of Marathon" (read from
  an online copy, erenow.org; `downloads/topo-erenow-marathon.html`). Gives
  GPS positions of the Soros, the trophy, the Plataean mound and the beach, and
  both camp views.
- **Baeteman 1985**: C. Baeteman, "Late Holocene geology of the Marathon
  Plain", *J. Coastal Research* 1(2), 173–185 (open, VLIZ).
- **Pavlopoulos et al. 2006**: K. Pavlopoulos, P. Karkanas, M. Triantaphyllou,
  E. Karymbalis, Th. Tsourou, N. Palyvos, "Paleoenvironmental evolution of the
  coastal plain of Marathon, Greece, during the Late Holocene", *J. Coastal
  Research* 22(2), 424–438. **Not open**; the abstract only (OpenAlex). The brief
  cites it as *Geomorphology* 77: I found no Marathon paper there; this is the
  2006 paper by that team.
- **Triantaphyllou et al. 2003**: "Brackish marsh benthic microfauna and
  paleoenvironmental changes during the last 6000 years at the coastal plain of
  Marathon", *Riv. Ital. Paleont. Strat.* (open).
- **Maroukian, Zamani & Pavlopoulos 1993**: "Coastal retreat in the plain of
  Marathon", *Geologica Balcanica* 23(2), 67–72 (abstract via OpenAlex; the PDF
  is behind a bot check and was not fetched).
- **Wilkie 2001**: N. C. Wilkie, "From the President: Olympic Battle",
  *Archaeology* 54.4 — the only account I found of **Richard Dunn's** 1996–97
  drilling (20 bore holes, 8 m deep) for the ASCSA. Dunn's own report, and any
  "Shaw", I could not find.
- **Sarika et al. 2023**: "Vegetation of the coastal dunes and wetland of
  Schinias National Park", *Hacquetia* (open): the marsh today, its drainage
  and the dunes.
- **Sears 2010**: review of Krentz, *The Battle of Marathon* (2010), BMCR
  2010.11.02; **Krentz 2012**: review of Buraselis & Meidani (eds.), *Marathon:
  the battle and the ancient deme*, AJA 116.2. Krentz's own book was not read.
- **Langdon 1982**, *Some Attic Walls*, and the ToposText gazetteer (Stavrokoraki
  tower, Mandra tis Grias, the Herakleion); **Pleiades**; **Wikidata**;
  **OpenStreetMap** (ids below); Wikipedia ("Marathon tumuli", "Battle of
  Marathon", Greek "Μάχη του Μαραθώνα").
- **Frazer**, *Pausanias's Description of Greece* II (1898), on Marathon: quoted
  only from a search-engine extract of textbase.scriptorium.ro (the page itself
  did not load), so treat his words here as unchecked.
- **Diakakis 2017**, "Flood history analysis … the case of Marathonas",
  *Bull. Geol. Soc. Greece* (abstract via OpenAlex; the PDF is behind a bot
  check).
- **Copernicus GLO-30** through `dem.mjs` for heights (a surface model: tops
  of trees and roofs; a few metres' error).

Not fetched: the *Karten von Attika* sheet XIX (Marathon, Curtius & Kaupert,
1880s), the best map of the plain before the drainage, is in Heidelberg's
digital library behind a JavaScript bot check (`digi.ub.uni-heidelberg.de/diglit/curtius1881ga`);
Hammond 1968 (*JHS* 88), van der Veer 1982 (*Mnemosyne* 35), Pritchett 1960,
Vanderpool's AJA 70 (1966) paper on the Herakleion, Krentz 2010 and Goette &
Weber 2004 are not open. Greek Wikipedia has no articles on Agrieliki, the
tumuli, Schinias or Brexiza.

## 1. The plain's frame

### Hills

| Feature | Summit [lon, lat] | Height | Source | Sure? |
|---|---|---|---|---|
| **Agrieliki** (Αγριλίκι), the south-west wall of the plain, a spur of Pentelikon | 23.94896, 38.10532 | 558 m (OSM), 552 m (DEM) | OSM node 1178935731; Wikidata Q25117352 | sure |
| Mikro Agrieliki, its southern top above Nea Makri | 23.94895, 38.08203 | 391 m | OSM node 8638754189 | sure |
| **Kotroni** (Κοτρώνι), the hill between the Vrana valley and Marathon town (west) | 23.95300, 38.14571 | 235 m (OSM), 239 m at 23.95049, 38.14515 (DEM) | OSM node 8639486436; Wikidata Q25023381 | sure (not the other Kotroni, 366 m, by Aphidna, OSM 8726344643) |
| **Aphorismos / Skarpa**, the ridge behind Vrana (west) | 23.92162, 38.12294 | 573 m | OSM node 1178937850 (Σκάρπα); saddle Αφορισμός 430 m at 23.92068, 38.12806 (OSM 12475686371) | sure; Sears & Butera call this ridge "Mt Aphorismos" |
| **Stavrokoraki** (north side of the plain, east of Marathon town) | west end 23.98136, 38.15493 (308 m DEM, Classical round tower; ToposText 23.9817, 38.1552); highest 23.98722, 38.16605 (313 m DEM) | 310 m (Langdon) | ToposText 382240FStT (Langdon 1982); DEM | fair: the ridge is clear, the name is not in OSM; OSM's "Στράτι" 273 m (23.97669, 38.15292) is its western shoulder |
| **Drakonera** (north-east, between the Great Marsh and the open sea) | Karoumbalo 24.04795, 38.15860 | 242 m | OSM node 8723660336; Wikidata Q25081499 ("Drakonera" hill, same point) | sure for the hill; the mass runs on NE by Megali Koryfi 264 m (24.04339, 38.17540) and Pounta 229 m (24.06529, 38.16641) to Cape Drakonera (Wikidata 24.0833, 38.1667, a rough point) |
| Trikorynthos hill, the knoll by the Makaria spring | 24.00093, 38.16091 | 82 m | OSM node 8639486447; Wikidata/Pleiades Trikorynthos | sure for the knoll |

The plain itself is 5–9 m above the sea from the Soros to the trophy (DEM
profile 23.9783, 38.1179 → 24.0002, 38.1408), falling to 2–5 m towards the
Makaria spring and to about 0 m in the Great Marsh.

### Kynosoura, the bay and Schinias

- **Kynosoura** (Κυνόσουρα, "dog's tail"): the low peninsula closing the bay on
  the east. Tip (OSM "Ακρωτήρι Μαραθώνα", Cape Marathon) **24.05721, 38.12195**
  (OSM node 5796462567; Wikidata Q25018940 "Kynosoura" cape at 24.05714,
  38.12227); highest point Mytikas 92 m at **24.05971, 38.12962** (OSM
  8723660326); Pleiades 580003 at 24.0566, 38.1338. Its outline is today's
  coastline, OSM way 129832713 (it runs round the peninsula and on north).
  Sure.
- **Bay of Marathon**: OSM node 5796468101 (label) at 24.025, 38.105; Wikidata
  Q25018942 at 24.02194, 38.10056.
- **Schinias beach** (Σχοινιάς; *Schoinia* in some modern authors): the beach
  from **24.0194, 38.1361** to **24.0504, 38.1429**, about 2.8 km, is OSM
  coastline way 129832711; the sand is OSM relation 1751267 (91 ha). Behind it
  the stabilised dunes carry the Schinias pine wood (OSM way 129832714, 95 ha;
  3 km × 450 m, *Pinus pinea* and *P. halepensis*: Sarika et al. 2023).
  Sears & Butera give the beach at 24.04042, 38.14285. Sure for today; see 2
  for then.
- The beach of the plain south of the Charadros, from Brexiza (23.9806,
  38.1033) to the Charadros mouths (23.9975, 38.1218): OSM coastline way
  1030148461; on north to Schinias, way 8892088.

### The two valleys

- **Vrana valley**: the inlet of the plain running west between Agrieliki
  (south) and Kotroni (north) to Vrana at its head. Vrana village (OSM node
  1855701570) **23.94750, 38.12233**. At its mouth (along 23.962) the flat
  floor runs from the foot of Agrieliki at 38.110 to a spur of Kotroni at
  38.127, about 1.9 km wide; at Vrana it narrows to 300 m (DEM). Munro 1926:
  "about a mile wide at its mouth … defended on both sides by impassable rocky
  slopes". Sure.
- **Avlona valley**: the side valley coming down to Vrana from the north,
  behind (west of) Kotroni, from the low ridge that divides it from the valley
  of Marathon town (Munro 1926). Its floor runs about 23.940–23.950,
  38.130–38.148 (DEM low ground at 23.945, 38.131–38.134; OSM road "Αυλώνος",
  way 102542342, centred 23.9447, 38.1360). **The Kotroni military airfield
  (LGKN) lies in it** (see 6). Fair.
- **Valley of Oinoe**: the Charadros' gorge west of Marathon town, from the
  Marathon dam (23.906, 38.167) to the town (23.958, 38.157). Outside the
  proposed view except its mouth.

### Roads and passes to Athens

- **Coastal road south, by Brexiza** (to Probalinthos and Pallene, then between
  Pentelikon and Hymettos to Athens; about 40 km): it leaves the plain through
  the gap between the eastern foot of Agrieliki and the Little Marsh. Along
  38.109 the slope ends at about 23.964 (10 m) and the marsh ground begins at
  about 23.973 (≤ 3 m): **firm ground about 800 m wide** (DEM). Frazer: "the
  only carriage road … runs through this strip at the foot of Mount
  Agrieliki"; Munro: "the main road to Athens between Pentelicus and the sea".
  Today's Marathonos Avenue (EO83) follows it: OSM ways listed in
  `osm-features.geojson` ("Marathonos Avenue (EO83) in view", 108 ways, e.g.
  25457179, 25481154, 684526370). Draw the road of 490 BCE as an **estimate**
  along the foot of the hills: Soros junction **23.9697, 38.1158** → **23.9665,
  38.1090** → **23.9690, 38.1040** → south along the Agrieliki foot into Nea
  Makri (**23.9740, 38.0900**). Fair for the line through the gap, a guess
  elsewhere; south of the view it ran by Probalinthos (if at the plain's south
  end) and Pallene (Gerakas/Pallini).
- **Inland road by Vrana**, over the hills to Kephisia: up the Vrana valley to
  Vrana (23.9475, 38.1223), on to its head (23.932, 38.121; OSM track way
  539211419), over the Aphorismos saddle (430 m, **23.92068, 38.12806**) and
  down by Stamata (23.8804, 38.1255) to Kephisia; about 35 km. Munro: "several
  roads or tracks converge on this neighbourhood from the west — two through
  Stamata … and one through the ancient Icaria" (Ikarion, at Dionysos,
  23.9005, 38.0956). A **guess** for the line; only the stretch Vrana → valley
  head lies in the proposed view. The modern road Nea Makri → Dionysos
  ("Διονύσου", 53 secondary ways) is a different, modern route up Pentelikon.
- **North**, out of the plain past Marathon town by the Charadros gorge to Oinoe
  and Aphidna, and **north-east** past Trikorynthos to Rhamnous: outside the
  battle, not drawn.

## 2. The marshes and the shore in 490 BCE

### What the studies say

1. **Baeteman 1985** (drill holes in the Great Marsh): a lagoon behind a beach
   barrier filled between before 5000 BP and 3500 BP; at about 3500 BP the
   beach of coarse sand and gravel lay **about 500 m south (seaward) of
   today's**; after that the basin was a shallow lagoon that quickly turned to
   a fresh-water marsh, "wet … in the rainy season alternating with areas of
   dry land surface", and finally the Haradros (Charadros) and smaller streams
   spread alluvium over the whole plain except the north and east of the
   basin. Her conclusion: "in 490 BC, when the Greeks and Persians were
   fighting in the Shinias area, the shoreline was located farther inland than
   today and the landscape was dominated by a densely vegetated muddy marsh."
   She gives no distance for 490 BCE, and her own 3500 BP shore lies seaward of
   today's, so "farther inland" rests on little.
2. **Pavlopoulos et al. 2006** (abstract): lagoon carbonate muds to 3500 cal BP;
   then "a relatively abrupt change to palustrine mud deposition. The embayment
   was frequently exposed, and communication with the sea was not perennial.
   This period, terminated at about 2400 cal BP" (about 450 BCE); then fluvial
   sediments "in a wetland with no recorded communication with the sea".
   Uplift of 0.4–0.5 mm/yr nearly offsets sea-level rise, which explains "the
   relative geomorphological stability, since at least Classical times". So in
   490 BCE: **a seasonal fresh-to-brackish marsh, no open lagoon, the sea
   level within a few decimetres of today's.** Jusseret & Baeteman 2011 dispute
   the uplift figure, not the marsh.
3. **Triantaphyllou et al. 2003** (same cores): from about 2500 BP only
   fresh-to-oligohaline marsh fauna; "the high-middle marsh conditions were
   restricted to the southern [seaward] part of the plain, while the northern
   part towards the landward area was probably exposed frequently."
4. **Dunn 1996–97** (via Wilkie 2001): "a marshy area behind a protective
   barrier-beach", as Herodotus describes it; the rowing-centre site "was not
   beneath the sea 2,500 years ago".
5. **Maroukian et al. 1993**: the Charadros' fan has an older western channel
   (Sechri Rema) and a younger eastern one (Kenourio Rema); since the Marathon
   dam (1920s) the coast at the Kenourio mouth has retreated **about 1 m a
   year** (air photos 1938–1988). Sarika et al. 2023: retreat of about 2 m a
   year in the 1950s–60s; the marsh is "only seasonally inundated … and is
   completely dry in the summer", fed by karst springs on its north and east
   edges; "drainage projects conducted about a hundred years ago … resulted in
   the partial drying up of the Schinias marsh", the dried part was farmed,
   built on and used for long-abandoned military works.

### What to draw, and how sure

- **No sea or lagoon inland of today's coast.** All four studies that bear on
  it agree on a marsh behind a barrier; none supports open water reaching
  inland in 490 BCE. **Shore = today's coastline (OSM ways 8891971,
  1030148461, 8892088, 129832711, 129832713), fair, ±150 m.** Two local
  corrections, both guesses: (a) the Kenourio Rema did not yet exist (it is the
  "new river" of the 17th-century consul Giraud and of Clarke in 1801;
  Vanderpool 1966, n. 24), so its small delta round **24.0018, 38.1246** was not
  there; (b) where the older channel met the sea (Sechri mouth, about
  **23.992, 38.119**) the shore may have stood a little seaward.
- **The Great Marsh**: draw the basin at or below 1 m today,
  `notes/low-ground.geojson` (527 ha; from **24.0116 to 24.0550 E** and
  **38.1388 to 38.1696 N**). It covers OSM's wetland (ways 115133005,
  115133013, 115133008, 502857342: 427 ha) and the drained ground and rowing
  centre between them. Fair for its outline (the DEM surface includes reeds
  and the 2004 earthworks; the drains and fills of the last century are
  mostly within it). Vanderpool puts the church of the trophy (24.0003,
  38.1411) "only a few hundred meters from the edge of the Great Marsh" and
  Leake/Bankes "near the south-western angle of the Great Marsh, and about a
  quarter of a mile from the sea": the 1 m line passes 1 km east of the
  church, the 2 m line (697 ha, west edge 24.006) 500 m; **use 1 m, and draw
  the strip between it and the 2 m line as wet meadow**. In late summer
  (August or September) much of it would be dry or soft ground with reed beds,
  not open water (Sarika et al.; Pavlopoulos et al.) — Pausanias' Persians
  "fell into it through ignorance of the roads" (I 32.7).
- **The Little Marsh (Brexiza)**: today's marsh is OSM way 130045242 (17.8 ha,
  23.9700–23.9804, 38.1018–38.1045). The ≤ 3 m low ground (`low-ground.geojson`,
  two pieces, 47 ha) runs from **23.9722, 38.0987** to **23.9821, 38.1110**,
  between the Agrieliki foot and the beach. Draw it **from the ≤ 3 m outline,
  guess**: no ancient text names it (Pausanias mentions one marsh, the great
  one); it is inferred from the modern swamp (Frazer's "Vrexisa"), which
  Herodes Atticus' sanctuary of the Egyptian gods was built on in the 2nd
  century AD.
- **The spring Makaria**: OSM node 1433530981, **24.00580, 38.15999**
  ("Μακαρία πηγή"), at the foot of the Trikorynthos knoll, on the north-west
  edge of the Great Marsh. Pausanias (I 32.6) only says it is "in Marathon",
  and names it just before the marsh; the spot is a modern identification with
  the karst springs of Kato Souli (OSM; Sears & Butera: "near the northern end
  of the modern rowing course"). Fair.
- **The marsh's outlet**: Pausanias (I 32.7): "Out of the lake flows a river,
  affording near the lake itself water suitable for cattle, but near its mouth
  it becomes salt and full of sea fish"; and "above the lake are the stone
  stables of Artaphernes' horses, and marks of his tent on the rocks". Today
  two ditches drain the marsh (Sarika et al.): the western one from the Makaria
  spring down the marsh's west side to the sea at the west end of Schinias
  beach (OSM ways 130045232, 130045236, 130045230, 130045237, 179091129 …
  130045233; mouth **24.0188, 38.1358**), the eastern one to the sea by the
  Kynosoura neck (ways 697935261, 866003928; mouth **24.0522, 38.1427**). Which
  of the two, if either, follows Pausanias' river is not known: draw one
  outlet as a guess, the western one fits a spring-fed stream best.
- **The dunes**: a belt about 450 m deep behind Schinias beach (the pine wood,
  OSM 129832714). Whether pine then, unknown; draw it as dune scrub or open
  pine, guess.

## 3. The streams

- **Charadros** (Χάραδρος, the Charadra; also the Oinoe stream / "Inois"):
  today from the dam through the Oinoe gorge (OSM 232267020), under Marathon
  town (115491127, 1390558093), across the fan as "Ρέμα Οινόης" (1446992276) to
  its apex at **23.97039, 38.14118**, then in the **Kenourio Rema** ("new
  stream", 179138865, 1569094220, 1569094221, 878031825, 878031824) to the sea
  at **24.00182, 38.12460**. From the same apex the **Sechri Rema** (1446992275,
  1569094216–1569094219, 1569094210) runs south-east to the sea at **23.99235,
  38.11872**.
  - The Sechri is **the older western channel** (Maroukian et al. 1993); Munro
    1926 has the Charadra "perhaps reached the sea about half-a-mile to the
    south-west of its present issue", which is where the Sechri ends. The
    Kenourio is attested as a new river from the late 17th century (Giraud,
    "Neopotami") and on Clarke's map of 1801 and the British Admiralty chart of
    1845; the *Karten von Attika* show both channels (Vanderpool 1966, n. 24).
  - Vanderpool: "a river that must always have existed … no doubt changed its
    course more than once"; it was "no serious obstacle". A. R. Burn's view
    that it "was not there in antiquity" he calls going too far.
  - **Draw**: Charadros of 490 BCE = Oinoe stream to the apex, then the Sechri
    to the sea (`osm-features.geojson`, "Sechri Rema"); **fair for the
    channel's general line, guess for the exact bed**. Leave out the Kenourio.
    It ran 1.0–1.5 km north-east of the Soros, between the Soros and the trophy.
    In late summer it would carry little or no water (it is intermittent today;
    Diakakis 2017 studies its floods).
- **Vrana stream** (Ρέμα Βρανά, also "Σκόρπιο ποτάμι"): OSM way 124522918, from
  the Agrieliki–Skarpa gullies (23.92915, 38.11022) past Vrana out onto the
  plain, where OSM ends it at **23.96388, 38.12297**; intermittent. Munro's
  "little burn" by Vrana. Its tributary from the north (OSM
  "Κιμπιτούγιος", ways 539211421, 539210542 …) drains the Avlona side. Beyond
  23.964 its course to the sea is not known: draw it to the OSM end, fair.

## 4. Monuments and sites

| Site | [lon, lat] | Source | Existed in 490 BCE? |
|---|---|---|---|
| **Soros**, tumulus of the 192 Athenians | **23.97835, 38.11792** (centre); park OSM way 130045246 | OSM node 13519528194; Pleiades 580106 (Google Earth check 23.978343, 38.117935); Sears & Butera 23.97867, 38.11768 | **Raised after the battle**: draw from the burial on. About 50 m across and 9–12 m high (Wikipedia: c. 40 ft; DEM top 9.4 m above sea on a 6–7 m plain — the DEM blurs it). Stais excavated it 1890–91 (cremations, pottery of 490). Spyropoulos argues it was reshaped or made by Herodes Atticus (Greek Wikipedia); a minority view. Sure for place. |
| **Tumulus of the Plataeans** (Vrana) | **23.94900, 38.12323** | OSM node 1433530997; Pleiades 774102407; Sears & Butera 23.94873, 38.12335 | Raised after the battle, if it is theirs: Marinatos 1970, about 3 m high; early 5th c. BCE inhumations (11 men, Greek Wikipedia; "nine men and one boy", Sears & Butera). The identification is doubted (inhumation, 3 km from the Soros; early travellers saw a small mound near the Soros: Clarke, Leake, via Vanderpool). Sure for place, fair for identity. |
| **Marble trophy** (Ionic column; the place of the trophy) | Column remains in a medieval tower **23.99994, 38.14087** (OSM 8915664414; Wikidata Q108612705); church of **Panagia Mesosporitissa 24.00034, 38.14107** (OSM way 464285266); modern replica 24.00000, 38.14076 (OSM 1433530987); Sears & Butera 24.00020, 38.14080 | Vanderpool 1966 | **Not in 490**: the column (c. 10 m, Ionic, statue on top) dates to the second quarter of the 5th century BCE (c. 460s); right after the battle an improvised trophy of armour on a post stood here or near. Vanderpool identifies the column as Pausanias' "trophy of white marble" and its place as near the heaviest Persian losses by the marsh. Sure for place, fair for the identification. |
| **Herakleion**, Athenian camp, candidate 1: **Valaria**, just north of the Little Marsh | about **23.9745, 38.1092** (ToposText 381240SHer, low confidence); the street "Ηρακλέους" at 23.9776, 38.1069 (OSM way 480924028) | Vanderpool 1966 (Hesperia n. 23; AJA 70); inscriptions: the Herakleia regulations (IG I³ 3, c. 490–480, "near south edge of Marathon plain") and a victory dedication to Herakles (SEG 51.48) from Valaria (atticinscriptions.com) | The sanctuary existed (the games regulations are of c. 490–480). Nothing visible; the stele was carried off by its finder, so the find-spot is approximate. Fair for the area, guess for a point. |
| Herakleion candidate 2: **Vrana valley** | near Vrana, **23.947, 38.122**, by the stream | Munro 1926 ("lower down near Vrana and its little burn"); Sears & Butera ("behind Vrana, on the slopes of Aphorismos and Kotroni"); Hammond 1968 is said to hold it (not read) | Guess for a point. |
| Herakleion candidate 2b: **Avlona valley**, at its head by the Mandra tis Grias | about **23.940, 38.140** | Lolling 1876 ("established the Herakleion in the valley of Avlona"), followed by Duncker and Busolt and by Macan 1895 (App. X; "may now be regarded as fixed", `downloads/macan-1895-vol2.txt`); Munro 1926 rejects the Mandra site as "remote and waterless" | Guess; no inscription or remains. |
| Herakleion candidate 2c: **slopes of Agrieliki** by the main pass | about **23.962, 38.106** | Finlay 1839 (via Macan 1895), on remains that Lolling ascribed to Herodes Atticus; perhaps the OSM "fort" below | Guess. |
| Herakleion candidate 3: **Agios Dimitrios** | not found | — | I found no church of Agios Dimitrios at Vrana in OSM, Wikidata or the sources read. OSM's "Άγιος Δημήτριος" is a 356 m peak north of Marathon town (23.97687, 38.17151; Wikidata Q117821980 "Agios Dimitrios fortification", 23.9762, 38.1711), not by Vrana. Left open. |
| (Not a Herakleion candidate) "Φρούριο Μαραθωνομάχων", "fort of the Marathon fighters", on the Agrieliki slope above Valaria | 23.96073, 38.10557 | OSM node 10962144519 (historic=ruins) | Unknown: a local name with no source found. Do not draw without one. |
| **Deme of Marathon** | **Plasi** view: 23.9948, 38.1232; Barrington/Pleiades points: 23.96092, 38.15519 (at Marathonas town) and 23.97937, 38.13792 | Weber in Buraselis & Meidani 2010 (Plasi, "about 1 km east of the mound", via Krentz 2012); Pleiades 580021 | Existed (Cleisthenic deme, 508/7). Where its centre was is disputed: Plasi near the shore, or the area of the modern town. Guess. |
| **Probalinthos** | Barrington/Pleiades: 23.9504, 38.1219 (at Vrana); Wikidata Q2111495: 23.9697, 38.1033 (above Brexiza, south end) | Pleiades 580091; Wikipedia "south-east of modern Vrana" (Barrington 59); Lolling 1876 identified Vrana with Probalinthos (Macan 1895) | Existed; place unknown within the south-west of the plain. Guess. |
| **Trikorynthos** | **24.0064, 38.1657** (Pleiades 580125, DARMC 21335); knoll 24.00093, 38.16091 (Wikidata, OSM peak 82 m) | Pleiades; geophysical survey "north of Schinias rowing centre … at the site of ancient Trikorynthos" (title only) | Existed; fair (NE corner, by Makaria and the marsh). |
| **Oinoe** | 23.9444, 38.1670 (Pleiades 580039); 23.9327, 38.1560 (Wikidata, by the Pythion and the Oinoe tower) | Pleiades; Wikidata Q13423604 | Existed; fair. In the Charadros valley west of Marathon town, at or past the view's north-west corner. |
| **Plasi** (Bronze Age and Archaic site) | **23.99475, 38.12326** (OSM way 1178776373) | Pleiades 226716587; ToposText (EH fortified site, MH settlement, Archaic sanctuary) | The Bronze Age settlement was long abandoned (ruins); the **Archaic sanctuary existed**. Sure for place. 1.5 km east of the Soros, 250 m from the shore. |
| **Brexiza, sanctuary of the Egyptian gods** | 23.97916, 38.10339 (OSM way 415240000; baths 415240001; "Μπρεξίζα" site 361045094) | OSM start_date 160; ToposText ("2nd century AD") | **No** (Herodes Atticus, c. AD 160). Leave out. |
| **Mandra tis Grias** (Μάντρα της Γριάς) | gateway about **23.9375, 38.1426** (ToposText 381239BMtG, medium) | ToposText; Munro 1926 | **No**: a rubble wall about 3.3 km round, with a gate inscribed for Herodes and Regilla (2nd century AD), on the western foothills of Kotroni at the head of the Avlona valley. Once proposed as the Athenian camp; Munro rejects it ("remote and waterless"). Leave out. |
| Pyrgos, medieval tower of ancient blocks 600 m north of the Soros; Classical tomb enclosure | 23.97776, 38.12378 (OSM 8915664415; site 1178787326; Wikidata Q119058918) | Vanderpool 1966 | The enclosure is ancient (sometimes taken for Miltiades' monument); date not checked. Optional. |
| Tsepi, Early Bronze Age cemetery | 23.96634, 38.12877 (OSM way 1178784769) | Pleiades 877327047 | Ancient graves, not visible in 490. Leave out. |
| Mycenaean tholos tomb at Arnos | 23.95463, 38.12133 (OSM way 1178783076) | Wikidata Q106809675 | A buried tomb, perhaps a low mound. Leave out or show as a small mound, guess. |

## 5. Where modern scholars put things

### The Athenian camp and line

- **South view (Brexiza / Valaria)**. Vanderpool 1966: the Herakleion and
  camp "just north of the small Brexisa marsh"; "on the day of the battle the
  Athenians lined up here **at right angles to the sea**"; the Persians "having
  crossed the Charadra … lined up south of it facing the Athenians at a
  distance of not less than eight stades"; "the main battle was fought in the
  area of the Soros". Sears & Butera's first candidate (camp "on the eastern
  slopes of Agrieliki just north of Nea Makri … Agrieliki to cover their left
  flank and the smaller marsh … to protect their right", the lines
  "northwest–south-east, perpendicular to the coast", Persians facing
  south-west). Wikipedia's maps (Goran tek-en, 2021, not a scholarly source)
  draw this view. **Placed** (my reading of Vanderpool, guess): Athenian line
  from the Agrieliki foot **23.9640, 38.1110** to the Little Marsh/beach
  **23.9820, 38.1120** (about 1.6 km); Persian line about 1.5 km
  north-east, **23.9760, 38.1240** to **23.9930, 38.1220**, with the Charadros
  (Sechri) behind it and the Soros between the lines.
- **West view (Vrana)**. Munro 1926: camp "near Vrana and its little burn"; the
  Persians "faced the mouth of the valley … from the little marsh of Vrexisa on
  the left to the Charadra … on the right"; the Soros "at about the middle of
  this position … about a mile from the mouth of the valley and half-a-mile
  from the shore"; Persians "with their backs to the sea", their centre
  pursuing the Athenians "inland … up the valley". Sears & Butera's second
  candidate (lines "parallel to the coast along a north–south axis",
  Persians facing west). Hammond 1968 is usually cited for a Vrana camp (not
  read). **Placed** (my reading of Munro, guess): Persian line **23.9745,
  38.1060** → **23.9800, 38.1180** (Soros) → **23.9860, 38.1270**; Athenian line
  across the valley mouth about 1.5 km west, **23.9620, 38.1100** to
  **23.9640, 38.1290**.
- **Avlona view, the 19th-century consensus** (Lolling 1876, Duncker 1886,
  Busolt, Macan 1895 App. X): the Athenians camp at the Herakleion in the
  Avlona valley and at Vrana; the Persians, "south of the Charadra, en route
  for the open pass, between Agrieliki and Brexisa", have "the sea, with their
  fleet close to land, immediately to their rear … the marsh (of Brexisa) on
  their left flank … the Charadra on their right"; the battle is fought "on
  the right (south) bank of the Charadra, on the portion of the plain, about
  two miles square, between the Charadra and Agrieliki, Kotroni and the sea",
  which suits the Soros and the Pyrgos. Macan also thinks the Persian cavalry
  was not on the field. Lines as in the west view above, guess.
- **Krentz 2010** (as reviewed by Sears 2010): Krentz doubts that the Soros
  marks the fiercest fighting and places the main fighting **north-east of the
  Soros**, the Greeks crossing the widest part of the plain; the trophy marks
  where the Persian line was turned. No coordinates can be taken from the
  review; Sears & Butera (2019) still take the Soros to mark roughly the
  centre of the Athenian line.
- Sears & Butera's caution on the Plataean mound: if it is theirs, 3 km from
  the Soros is too far for their place in the line.

### The Persian camp and ships

- **Ships on Schinias beach**, 24.0194–24.0504 E (OSM 129832711): all views
  (Vanderpool: "drawn up along the Schoinia beach … in the most sheltered part
  of the bay"; Sears & Butera; Wilkie on Dunn). Fair.
- **Camp**: Vanderpool, "partly on the dunes, but the main part … probably west
  of the marsh where there is a broad stretch of level ground with a good
  source of water, the Makaria spring, not far off" — about **24.000–24.012,
  38.140–38.158**, guess. Munro, "conjectured … along the left bank of the
  Charadra, between that rivulet and the great marsh" — about **23.985–24.005,
  38.125–38.145**, guess. Sears & Butera: the camp at the north-east of the
  plain near Schoinia, the **cavalry** apart "near the ancient Makaria spring
  … near the northern end of the modern rowing course, with the cavalry camp
  … in the plain north of the course, in modern Kato Souli" — about **24.005–
  24.020, 38.158–38.165**, guess.

### The fighting at the ships

- Vanderpool: the routed Persians reached the ships "only along the narrow
  coastal strip between the marsh and the sea. This bottleneck was the scene
  of heavy fighting"; the seven ships taken were "no doubt those at the western
  end of the beach"; those cut off tried the landward side and died in the
  marsh, and the trophy stands near there. **Place**: the strip between the
  Great Marsh's south-west corner and the sea, about **24.012–24.030,
  38.137–38.145** (the dunes are about 450 m deep), the ships from **24.019,
  38.136** eastward; the marsh deaths **24.005–24.020, 38.140–38.150**. Fair as
  Vanderpool's view, which Sears & Butera follow.

## 6. Modern works to leave out of the relief

All in `notes/osm-features.geojson` with their ids.

| Work | OSM | Note |
|---|---|---|
| Olympic rowing centre (2004), whole grounds | way 106363577 (landuse=recreation_ground, 161 ha, 24.0125, 38.1499) | Course water: relation 2389936 (74 ha, 24.0116–24.0180 E, 38.1402–38.1604 N). Dug into the marsh, banks raised: flatten to marsh. |
| Kotroni military airfield (LGKN) | way 394440966 (139 ha; 23.942–23.958 E, 38.134–38.148 N); runways 36723554, 241942388; apron 36723575 | In the Avlona valley floor west of Kotroni. |
| The old airstrip and military works in the Great Marsh | not mapped in OSM | Sarika et al.: military works "long abandoned" on the drained part. Wikidata Q12693817 "Marathon airport" at 24.0144, 38.1464 (a point only), and the Kato Souli naval transmitter (Q1898407, 24.0292, 38.1546) inside today's wetland polygon. The ≤ 1 m outline already flattens them. |
| Marathonos Avenue (EO83) | 108 ways in view (geojson) | Embankments of a few decimetres; smoothing at the template's scale should take them; list kept for an explicit cut. |
| Other main roads (Souliou, Schinia, Poseidonos, Marathonomachon, Kallinikou) | 89 secondary ways in view (geojson) | as above |
| Marathon town, built-up | way 25457518 (167 ha) | |
| Nea Makri, built-up | way 25458104 (1,064 ha, much of it south of the view) | |
| Schinias, Kato Souli and Karavi, built-up | ways 129832709, 129832710, 203263537, 450710495, 450710499, 450710502, 450710518, 450710519 | |
| Quarries in view | ways 121528200, 121528254 (north-east corner, 24.05, 38.173) | The big Dionysos marble quarries (e.g. 121528195, 43 ha, 23.909, 38.101) and the Pentelikon quarries lie west of the view. |
| Marathon dam and lake | dam relation 6188061 (23.905, 38.167, built 1926–29); lake relation 1712983 (23.873–23.909 E) | **West of the view.** The dam cut the Charadros' sediment, so the coast at its mouth has retreated since (see 2). |
| Kenourio Rema | ways 179138865 … 878031824 | A post-medieval channel (see 3), not modern works, but not of 490 either. |
| Drains of the Great Marsh | the canals and the two ditches beside the pine wood (Sarika et al.) | In marsh-works.json as waterways; flatten. |

## The view

**Centre [23.997, 38.135], size [12, 8.5] km** (west 23.929, east 24.065,
south 38.097, north 38.173).

- West: takes in the Agrieliki summit (23.949), the Plataean mound and Vrana
  (23.947–23.949), the Vrana valley to its head and the Avlona valley, Kotroni
  (23.953) and the Mandra tis Grias (23.9375). The Skarpa/Aphorismos ridge
  (23.922) falls 600 m outside; its east slope shows.
- South: the Little Marsh (south edge 38.0987) and the Brexiza gap, with 1.5 km
  of Nea Makri's ground for the road south.
- East: Kynosoura to its tip (24.057, 38.122) and the bay; the open sea east of
  the peninsula is cut at 24.065.
- North: the whole Great Marsh (north edge 38.1696), the Makaria spring
  (38.160), Trikorynthos, Stavrokoraki and Marathon town (38.153), and
  Drakonera's Karoumbalo (38.1586).
- 12 × 8.5 km is about 1.4 : 1. The Soros (23.978, 38.118) sits 1.7 km
  south-west of centre, between the two camp views; both views' lines, the
  Charadros, the trophy and the ships all fall in the middle two-thirds.
- For the main fight a moment can zoom to about **[23.985, 38.122], 6 × 4 km**
  (Agrieliki foot to the trophy); for the ships, **[24.020, 38.143], 4 × 3
  km**.

`osm-features.mjs` clips its filtered sets (quarries, roads) to a slightly
larger box (23.925–24.070, 38.094–38.176).

## Uncertainties, in short

- Shore: today's line ±150 m (fair); no lagoon (fair to sure).
- Great Marsh: the ≤ 1 m outline (fair); wetter edge to 2 m (guess); in late
  summer soft ground and reeds more than water (fair).
- Little Marsh: ≤ 3 m outline (guess; not in the ancient texts).
- Charadros: the Sechri line (fair for the line, guess for the bed).
- Camps and lines: two schools (south/Valaria and west/Vrana–Avlona), with Krentz's
  north-east shift of the main fight; my placements of each are guesses from
  their words.
- Probalinthos and the deme centre of Marathon: unknown within a few km.
- Agios Dimitrios as a Herakleion candidate: not found.
