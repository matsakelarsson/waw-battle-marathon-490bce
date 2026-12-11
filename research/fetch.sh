#!/bin/sh
# Fetches what the research scripts read into research/downloads/ (out of git).
# Each block below was added by one piece of research; append, don't overwrite.
set -e
cd "$(dirname "$0")"
mkdir -p downloads
UA="battle-map-research/1.0"

# --- Topography (notes/topography.md): OpenStreetMap extracts from Overpass,
# one per file in queries/, tried on three servers in turn, with backoff when
# all are busy. REFETCH=1 fetches again what is already there.
for q in named water modern roads marsh-works; do
  head -c 1 "downloads/$q.json" 2>/dev/null | grep -q "{" && [ -z "$REFETCH" ] && continue
  wait=15
  for round in 1 2 3 4 5; do
    for ep in https://overpass-api.de/api/interpreter https://overpass.kumi.systems/api/interpreter https://overpass.private.coffee/api/interpreter; do
      curl -s -A "$UA" --data-urlencode "data@queries/$q.overpassql" "$ep" -o "downloads/$q.json" || true
      head -c 1 "downloads/$q.json" 2>/dev/null | grep -q '{' && break 2
      rm -f "downloads/$q.json"
    done
    sleep $wait; wait=$((wait * 2))
  done
  [ -f "downloads/$q.json" ] || { echo "Overpass gave no answer for queries/$q.overpassql; try again later" >&2; continue; }
  echo "downloads/$q.json"
done

# --- Sources (notes/chronology.md, time-of-day.md, forces.md, people.md): the
# ancient authors from the Perseus Digital Library's TEI files on GitHub, from
# Project Gutenberg, tertullian.org and The Latin Library; Suda On Line
# entries; English Wikipedia (plain text through the API, and wikitext for its
# references); modern studies free to read (GRBS, Scientific Culture, BMCR,
# Macan on the Internet Archive); Livius.org. Fails loudly on any error.
# REFETCH=1 fetches again.
src() { # src <file> <url>
  if [ -s "downloads/$1" ] && [ -z "$REFETCH" ]; then return 0; fi
  curl -fsSL --retry 2 -A "$UA" -o "downloads/$1" "$2" || { echo "fetch failed: $2" >&2; exit 1; }
  [ -s "downloads/$1" ] || { echo "fetch gave nothing: $2" >&2; exit 1; }
  echo "downloads/$1"
}
GREEK=https://raw.githubusercontent.com/PerseusDL/canonical-greekLit/master/data
LATIN=https://raw.githubusercontent.com/PerseusDL/canonical-latinLit/master/data
# Herodotus: Godley's translation (1920) and Greek text (Loeb), Macaulay (1890) vol. 2.
src herodotus-eng-godley.xml "$GREEK/tlg0016/tlg001/tlg0016.tlg001.perseus-eng2.xml"
src herodotus-grc.xml "$GREEK/tlg0016/tlg001/tlg0016.tlg001.perseus-grc2.xml"
src herodotus-macaulay-vol2.txt "https://www.gutenberg.org/cache/epub/2456/pg2456.txt"
# Pausanias: Jones's translation (1918) and the Greek.
src pausanias-eng.xml "$GREEK/tlg0525/tlg001/tlg0525.tlg001.perseus-eng2.xml"
src pausanias-grc.xml "$GREEK/tlg0525/tlg001/tlg0525.tlg001.perseus-grc2.xml"
# Plutarch: Lives (Perrin) and Moralia (Goodwin's edition; Babbitt's) where they touch Marathon.
src plutarch-aristides-eng.xml "$GREEK/tlg0007/tlg024/tlg0007.tlg024.perseus-eng2.xml"
src plutarch-aristides-grc.xml "$GREEK/tlg0007/tlg024/tlg0007.tlg024.perseus-grc2.xml"
src plutarch-themistocles-eng.xml "$GREEK/tlg0007/tlg010/tlg0007.tlg010.perseus-eng2.xml"
src plutarch-theseus-eng.xml "$GREEK/tlg0007/tlg001/tlg0007.tlg001.perseus-eng3.xml"
src plutarch-de-herodoti-malignitate-eng.xml "$GREEK/tlg0007/tlg123/tlg0007.tlg123.perseus-eng2.xml"
src plutarch-de-herodoti-malignitate-grc.xml "$GREEK/tlg0007/tlg123/tlg0007.tlg123.perseus-grc2.xml"
src plutarch-de-gloria-atheniensium-eng.xml "$GREEK/tlg0007/tlg088/tlg0007.tlg088.perseus-eng3.xml"
src plutarch-parallela-minora-eng.xml "$GREEK/tlg0007/tlg085/tlg0007.tlg085.perseus-eng3.xml"
src plutarch-quaestiones-convivales-eng.xml "$GREEK/tlg0007/tlg112/tlg0007.tlg112.perseus-eng2.xml"
src plutarch-quaestiones-convivales-grc.xml "$GREEK/tlg0007/tlg112/tlg0007.tlg112.perseus-grc2.xml"
# Plato (Laws 3, Menexenus) and Isocrates (Panegyricus) on the Spartans and the numbers.
src plato-laws-eng.xml "$GREEK/tlg0059/tlg034/tlg0059.tlg034.perseus-eng2.xml"
src plato-menexenus-eng.xml "$GREEK/tlg0059/tlg028/tlg0059.tlg028.perseus-eng2.xml"
src isocrates-panegyricus-eng.xml "$GREEK/tlg0010/tlg011/tlg0010.tlg011.perseus-eng2.xml"
# Aristophanes, Wasps (Greek): the old men's chorus at 1071-90, "towards evening".
src aristophanes-wasps-grc.xml "$GREEK/tlg0019/tlg004/tlg0019.tlg004.perseus-grc2.xml"
# Cornelius Nepos, Miltiades: the Latin, and Watson's translation.
src nepos-miltiades-lat.xml "$LATIN/phi0588/abo001/phi0588.abo001.perseus-lat2.xml"
src nepos-watson.html "https://www.tertullian.org/fathers/nepos.htm"
# Justin's epitome of Trogus: books 1-10 in Watson's translation, and book 2 in Latin.
src justin-watson-1-10.html "https://www.tertullian.org/fathers/justinus_03_books01to10.htm"
src justin-2-lat.html "https://www.thelatinlibrary.com/justin/2.html"
# Lucian, A Slip of the Tongue in Greeting (the Marathon-to-Athens runner).
src lucian-pro-lapsu-eng.xml "$GREEK/tlg0062/tlg058/tlg0062.tlg058.perseus-eng3.xml"
# The Suda, chi 444 "choris hippeis", in the Suda On Line translation.
for e in chi/444 delta/89 iota/544 iota/545; do
  src "suda-$(echo "$e" | tr / -).html" "https://www.cs.uky.edu/~raphael/sol/sol-entries/$e"
done
# English Wikipedia.
for p in Battle_of_Marathon Pheidippides "Callimachus_(polemarch)" Miltiades Cynaegirus Epizelus Datis "Artaphernes_(nephew_of_Darius_I)" "Hippias_(tyrant)" Marathon_tumuli First_Persian_invasion_of_Greece Phyle; do
  f=$(echo "$p" | tr -d '()')
  q=$(echo "$p" | sed 's/(/%28/g; s/)/%29/g')
  src "wp-$f.json" "https://en.wikipedia.org/w/api.php?action=query&prop=extracts&explaintext=1&format=json&formatversion=2&redirects=1&titles=$q"
  src "wp-$f.wikitext" "https://en.wikipedia.org/w/index.php?title=$q&action=raw"
  sleep 1 # Wikipedia limits the request rate
done
# Modern studies that are free to read: Holoka on the time-frame of the day
# (GRBS 38, 1997), Gongaki et al. on the date (Scientific Culture 7.2, 2021),
# and the BMCR reviews of Krentz (2010) and Fink (2014).
src holoka-1997-same-day-march.pdf "https://grbs.library.duke.edu/index.php/grbs/article/download/2531/5895/15795"
src gongaki-2021-dating.pdf "https://sci-cult.com/wp-content/uploads/7.2/7_2_6_Gongaki_et_al.pdf"
src bmcr-2010.11.02-krentz.html "https://bmcr.brynmawr.edu/2010/2010.11.02/"
src bmcr-2015.04.35-fink.html "https://bmcr.brynmawr.edu/2015/2015.04.35/"
# Macan's commentary on Herodotus 4-6 (1895): vol. 1 text and notes, vol. 2
# appendices (Appendix X is on Marathon), as OCR text from the Internet Archive.
src macan-1895-vol1.txt "https://archive.org/download/herodotusfourthf01hero/herodotusfourthf01hero_djvu.txt"
src macan-1895-vol2.txt "https://archive.org/download/herodotusfourthf02hero/herodotusfourthf02hero_djvu.txt"
# Livius.org: the battle, its significance, the people.
src livius-marathon.html "https://www.livius.org/articles/battle/marathon-490-bce/"
src livius-marathon-significance.html "https://www.livius.org/articles/battle/marathon-490-bce/the-significance-of-marathon/"
for p in datis artaphernes hippias miltiades aeschylus; do
  src "livius-$p.html" "https://www.livius.org/articles/person/$p/"
done

# --- Topography: Wikidata items round the plain (queries/wikidata-around.sparql).
if ! head -c 1 downloads/wikidata-around.json 2>/dev/null | grep -q "{" || [ -n "$REFETCH" ]; then
  curl -s -A "$UA" -H "Accept: application/sparql-results+json" --data-urlencode "query@queries/wikidata-around.sparql" https://query.wikidata.org/sparql -o downloads/wikidata-around.json
  echo downloads/wikidata-around.json
fi

# --- Topography: Pleiades gazetteer entries for the places round the plain.
for p in 580021 580022 580106 580003 580091 580125 580039 774102407 226716587 877327047 580117; do
  if ! head -c 1 "downloads/pleiades-$p.json" 2>/dev/null | grep -q "{" || [ -n "$REFETCH" ]; then
    curl -sL -A "$UA" -o "downloads/pleiades-$p.json" "https://pleiades.stoa.org/places/$p/json"
    echo "downloads/pleiades-$p.json"
  fi
done

# --- Topography: Wikipedia articles on the ground (English and Greek), raw wikitext.
for p in en:Marathon_tumuli en:Marathon,_Greece en:Schinias_Olympic_Rowing_and_Canoeing_Centre en:Probalinthus en:Tricorythus en:Oenoe_\(Marathon\) en:Marathon_Dam el:Μάχη_του_Μαραθώνα; do
  lang=${p%%:*}; t=${p#*:}; f="downloads/topo-wp-$lang-$(echo "$t" | tr -d '\\()' | tr '/' '_').wikitext"
  if [ ! -s "$f" ] || [ -n "$REFETCH" ]; then
    q=$(python3 -I -c 'import sys, urllib.parse; print(urllib.parse.quote(sys.argv[1].replace("\\", "")))' "$t")
    curl -s -A "$UA" -o "$f" "https://$lang.wikipedia.org/w/index.php?title=$q&action=raw" || true
    if head -c 20 "$f" | grep -q "<!DOCTYPE"; then rm -f "$f"; echo "Wikipedia refused $p" >&2; fi
    echo "$f"; sleep 2
  fi
done

# --- Topography: open-access papers on the plain's coast, marshes and streams.
topo_get() { # file url
  if [ ! -s "downloads/$1" ] || [ -n "$REFETCH" ]; then
    curl -sL -A "$UA" -o "downloads/$1" "$2" || true; echo "downloads/$1"
  fi
}
topo_get topo-baeteman-1985.pdf "https://www.vliz.be/imisdocs/publications/ocrd/278731.pdf"
topo_get topo-jusseret-baeteman-2011.pdf "https://www.vliz.be/imisdocs/publications/346698.pdf"
topo_get topo-vanderpool-1966-hesperia.pdf "https://www.ascsa.edu.gr/uploads/media/hesperia/147299.pdf"
topo_get topo-triantaphyllou-2003.pdf "https://riviste.unimi.it/index.php/RIPS/article/download/5522/5568"
topo_get topo-schinias-vegetation-2023.pdf "https://sciendo.com/pdf/10.2478/hacq-2022-0013"
for f in downloads/topo-*.pdf; do [ -s "${f%.pdf}.txt" ] || pdftotext -layout "$f" "${f%.pdf}.txt" 2>/dev/null || true; done

# --- Topography: web pages quoted in notes/topography.md (ToposText places, the
# Cambridge Ancient History chapter, the Wikipedia battle map, a site guide).
for pair in \
  "topostext-381240SHer.html https://topostext.org/place/381240SHer" \
  "topostext-381239BMtG.html https://topostext.org/place/381239BMtG" \
  "topostext-381240DMar.html https://topostext.org/place/381240DMar" \
  "topostext-382240FStT.html https://topostext.org/place/382240FStT" \
  "topo-cah4-ch8-marathon.html https://cristoraul.org/ENGLISH/readinghall/THIRDMILLENNIUMLIBRARY/PERSIAN-EMPIRE/CHAPTER-8-MARATHON.html" \
  "topo-erenow-marathon.html https://erenow.org/ancient/battles-battlefields-ancient-greece-guide-history-topography-archaeology/2.php" \
  "topo-wp-map-phase1.svg https://upload.wikimedia.org/wikipedia/commons/3/30/First_phase_of_the_Battle_of_Marathon-_the_two_armies_form_their_lines.svg"; do
  set -- $pair
  if [ ! -s "downloads/$1" ] || [ -n "$REFETCH" ]; then curl -sL -A "$UA" -o "downloads/$1" "$2" || true; echo "downloads/$1"; fi
done
