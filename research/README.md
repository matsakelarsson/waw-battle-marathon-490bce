# Research for the Battle of Marathon (490 BCE)

`downloads/` is git-ignored. Rebuild it with:

```sh
sh research/fetch.sh            # fetch what is missing
REFETCH=1 sh research/fetch.sh  # fetch everything again
```

The script sends the User-Agent `battle-map-research/1.0` and stops at the
first failed request. Each piece of research added its own block to it.

## Sources: texts and modern studies

### Notes

| File | What it holds |
|---|---|
| `notes/chronology.md` | The campaign and the day step by step, from the fall of Eretria to the Soros. Every step is quoted and marked attested or modern. |
| `notes/time-of-day.md` | What the sources say about the hour (nothing), modern start times, how long each phase lasted, distances, and the date (proleptic Julian). |
| `notes/forces.md` | Numbers, the tribes and their order, file depth, frontage, the Persian make-up, the cavalry question, and the ships. |
| `notes/people.md` | Each person to follow: role, where they stood, and what became of them. Inferred places are marked. |

### Downloads

Greek and Latin texts are Perseus TEI XML from the `canonical-greekLit` and
`canonical-latinLit` repositories on GitHub. Cite them by the section numbers
in their `n` attributes.

| File | Text |
|---|---|
| `herodotus-eng-godley.xml`, `herodotus-grc.xml` | Herodotus: Godley's translation (Loeb 1920, modernized by Perseus) and the Greek text |
| `herodotus-macaulay-vol2.txt` | Herodotus: Macaulay's translation (1890), vol. 2 (Project Gutenberg 2456), with notes |
| `pausanias-eng.xml`, `pausanias-grc.xml` | Pausanias: Jones and Ormerod (1918), and the Greek edited by Spiro (1903) |
| `plutarch-aristides-{eng,grc}.xml`, `plutarch-themistocles-eng.xml`, `plutarch-theseus-eng.xml` | Plutarch's Lives, translated by Perrin (1914) |
| `plutarch-de-herodoti-malignitate-{eng,grc}.xml` | *On the Malice of Herodotus* (Goodwin's edition, 1874); ch. 26 gives 6 Boedromion |
| `plutarch-de-gloria-atheniensium-eng.xml` | *On the Glory of the Athenians* (Babbitt, 1936); the runner is in ch. 3 |
| `plutarch-parallela-minora-eng.xml` | *Parallela minora* 1 (Babbitt) |
| `plutarch-quaestiones-convivales-{eng,grc}.xml` | *Table Talk* 1.10.3 (Goodwin); Aiantis on the right, citing Aeschylus |
| `plato-laws-eng.xml`, `plato-menexenus-eng.xml` | Plato, translated by Bury; *Laws* 698, *Menexenus* 240 |
| `isocrates-panegyricus-eng.xml` | Isocrates, *Panegyricus* 85–87 (Norlin) |
| `lucian-pro-lapsu-eng.xml` | Lucian, *Pro lapsu* 3 (Kilburn); Philippides' "we've won" |
| `aristophanes-wasps-grc.xml` | Aristophanes, *Wasps* (Greek only), 1071–1090: "towards evening" |
| `nepos-miltiades-lat.xml`, `nepos-watson.html` | Nepos, *Miltiades*: the Latin (Fleckeisen and Halm) and Watson's translation (1886) |
| `justin-2-lat.html`, `justin-watson-1-10.html` | Justin 2.9: the Latin (The Latin Library) and Watson's translation. Watson's "two thousand" Persian dead is an error; the Latin has *ducenta milia* (200,000). |
| `suda-chi-444.html`, `suda-iota-544.html`, `suda-iota-545.html`, `suda-delta-89.html` | Suda On Line: "choris hippeis", Hippias (two entries), Datis |
| `wp-*.json`, `wp-*.wikitext` | English Wikipedia: plain text from the API, and the wikitext for its references. Articles: Battle of Marathon, First Persian invasion, Pheidippides, Callimachus, Miltiades, Cynaegirus, Epizelus, Datis, Artaphernes, Hippias, Marathon tumuli, Phyle |
| `livius-*.html` | Livius.org (Lendering): the battle, its significance, Datis, Artaphernes, Hippias, Miltiades, Aeschylus |
| `holoka-1997-same-day-march.pdf` | Holoka, "Marathon and the Myth of the Same-Day March", GRBS 38 (1997). This is the main source here for Hammond, Munro, Burn, Green, Lazenby and Doenges on time. |
| `gongaki-2021-dating.pdf` | Gongaki et al., dating the battle by astronomy, *Scientific Culture* 7.2 (2021) |
| `bmcr-2010.11.02-krentz.html`, `bmcr-2015.04.35-fink.html` | Reviews of Krentz (2010) and Fink (2014) |
| `macan-1895-vol1.txt`, `macan-1895-vol2.txt` | Macan, *Herodotus IV–VI* (1895): commentary (vol. 1) and appendices (vol. 2; App. X is Marathon). Internet Archive OCR. |

### What could not be fetched

- Olson, Doescher and Olson, "The Moon and the Marathon", *Sky & Telescope*
  (Sept. 2004). The repository returns 403.
- Not open online: Hammond, JHS 88 (1968); Lazenby, *The Defence of Greece*
  (1993); Krentz's book; Doenges, *Historia* 47 (1998); Shrimpton,
  *Phoenix* 34 (1980); Hignett; Burn; Billows. These are cited only through
  Holoka, Wikipedia, the BMCR review and the Suda On Line notes.
- Not on Perseus GitHub in a usable form: Ctesias (cited via Livius),
  Aelian, Lysias 2, Lycurgus, and an English *Athenaion Politeia*.

## Topography: the ground of 490 BCE

`notes/topography.md` places the hills, marshes, shore, streams, roads,
monuments and the scholars' camps and lines, each with its source and how
sure it is, lists the modern works to leave out of the relief with their
OpenStreetMap ids, and proposes the view.

| File | What it does |
|---|---|
| `queries/*.overpassql`, `queries/wikidata-around.sparql` | The OpenStreetMap and Wikidata queries `fetch.sh` sends. |
| `dem.mjs` | Today's surface (Copernicus GLO-30 in `.terrain-cache/`): `node research/dem.mjs at lon,lat`, `top lon,lat radius_m`, `line lon,lat lon,lat [step_m]`. |
| `osm-features.mjs` | Writes `notes/osm-features.geojson`: today's marshes, coast, streams and the modern works, with their OSM ids. |
| `low-ground.mjs` | Today's low ground behind the beaches (`great 1`, `little 3`), the first guess at the marshes; joined in `notes/low-ground.geojson`. |
| `geometry.mjs` | The outlines `battle.yaml` draws, traced from the above: the sea (today's coastline, clipped to the relief), the beach, the hills above 40 m, the marshes (1 m, its wet margin to 2 m, the Little Marsh to 3 m), the Charadros in its older Sechri bed, the Vrana stream, the marsh's outlet, the Makaria spring and the modern works left out of the relief. `node research/geometry.mjs` prints them as YAML. |
| `battle.in.yaml`, `units.mjs`, `assemble.mjs` | `battle.yaml` is made, not written by hand: `battle.in.yaml` holds everything but the outlines (`@@name@@`, from `geometry.mjs`) and the units (`@@UNITS@@`, from `units.mjs`, which works out their tracks in metres along the battle lines). Edit those two, then `node research/assemble.mjs` writes `battle.yaml`. |

`npm run tracks` checks what the build does not in `battle.yaml`: opposing
units close but neither engaged, friendly blocks over each other, legs faster
than a man runs, events far from their person, and units formed at a point yet
far off at the next. Findings the battle means go in `check-allow.txt`, each
with a reason.
