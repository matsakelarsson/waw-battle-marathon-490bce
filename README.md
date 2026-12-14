# The Battle of Marathon, 490 BCE

The battle minute by minute, from the Athenian camp before first light to the
Persian fleet putting out to sea: part of
[World at War](https://matsakelarsson.github.io/world-at-war/#/war/first-persian-invasion-of-greece/4),
where it opens from the First Persian invasion of Greece's step "Marathon".

**Site:** https://matsakelarsson.github.io/waw-battle-marathon-490bce/
(`#/t/09:40/follow/callimachus` follows the polemarch into the fight at the
ships).

- 38 units: the ten Athenian tribes and the Plataeans, with the thinned centre
  and the strong wings; the Persians and Sakai of the Persian centre and its
  two wings; the fleet on Schinias beach and at anchor, and the seven ships
  the Athenians took.
- 8 people to follow: Miltiades, Callimachus, Aristides, Themistocles,
  Cynegirus, Aeschylus and Arimnestos; Datis.
- 12 moments: the march out, Miltiades' day, the run over eight stades, the
  long fight, the broken centre and the closing wings, the rout into the
  marsh, the fight at the ships and the return to the city. Where the sources
  and the modern reconstructions disagree (the date, the hour, where the lines
  stood, the Persian cavalry, the same-day march) the text says so.

Herodotus gives the order of events but no hour, no date and no numbers, so
the clock is a modern sketch between Hammond's (attack at dawn) and Holoka's
(not before half past seven), on the conventional date of 12 September 490
BCE (Julian), in local solar time. The lines follow Vanderpool (1966); other
placements are described in the notes in `battle.yaml`.

## Sources

- Herodotus, Histories 6.94-120 (Godley's translation, Perseus Digital
  Library), with Macan's commentary and appendices (1895)
- Pausanias, Plutarch, Cornelius Nepos and Justin, for what Herodotus leaves
  out
- E. Vanderpool, "A monument to the battle of Marathon", Hesperia 35 (1966)
- J. P. Holoka, "Marathon and the myth of the same-day march", GRBS 38
  (1997); E. Gongaki et al., on the date (2021)
- Livius.org and English Wikipedia; Lazenby, Krentz, Hammond, Munro, and
  Sears and Butera, cited through these
- OpenStreetMap (the coast, the marshes, the streams and today's works)

What each source says, step by step and marked attested or modern, is in
`research/notes/`.

## The ground

The ground is the battle's, not today's. The relief is estimated: today's
elevation (Copernicus GLO-30 DEM, © DLR e.V. 2010–2014 and © Airbus Defence and
Space GmbH 2014–2018, provided under COPERNICUS by the European Union and ESA)
smoothed to its broad lie, with the Olympic rowing course of 2004, the
airfield in the Avlona valley, quarries, the pine wood on the dunes and the
Soros left out and filled in from the ground round them. Contours are every
20 m.

The shore is today's: the sea has stood near its present level since
Classical times. The Great Marsh is drawn from today's ground at or below
1 m, with a wet margin to 2 m, and the Little Marsh to 3 m; the Charadros runs
in its older western bed, the Sechri. The roads, the Herakleion's place and
the Little Marsh are guesses, and are described as such. How each outline was
traced: `research/README.md`.

## Working on it

Made from [waw-battle-template](https://github.com/matsakelarsson/waw-battle-template):
its README tells the `battle.yaml` format and BATTLES.md how battle sites
work. `npm install`, `npm test`, `npm run build`, `node tools/serve.mjs`.
`battle.yaml` is made from `research/battle.in.yaml` and `research/units.mjs`
by `node research/assemble.mjs` (research/README.md): edit those, not it.
`npm run tracks` checks the tracks; findings the battle means are in
`research/check-allow.txt`.

GPL-3.0 (LICENSE), with the attribution terms in NOTICE.md.
