// Today's ground round Marathon from the OpenStreetMap extracts in downloads/
// (./fetch.sh): the marshes, coast and streams as they are now, and the modern
// works the relief should leave out. Prints GeoJSON (lon/lat, 5 decimals,
// simplified to about 8 m); each feature carries the OSM ids it was built from.
//   node research/osm-features.mjs > research/notes/osm-features.geojson
// notes/topography.md says which of these stand for the ground of 490 BCE.
import { readFileSync, existsSync } from 'node:fs';

const dl = (f) => new URL(`downloads/${f}`, import.meta.url).pathname;
const elements = new Map();
for (const f of ['water.json', 'modern.json', 'roads.json', 'named.json', 'marsh-works.json']) {
  if (!existsSync(dl(f))) { console.error(`missing downloads/${f}; run research/fetch.sh`); continue; }
  for (const e of JSON.parse(readFileSync(dl(f))).elements) {
    const key = `${e.type}/${e.id}`, old = elements.get(key);
    if (!old || (e.geometry || e.members) && !(old.geometry || old.members)) elements.set(key, e);
  }
}
const get = (type, id) => {
  const e = elements.get(`${type}/${id}`);
  if (!e) throw new Error(`${type} ${id} is not in the downloads`);
  return e;
};

// The map's view (notes/topography.md, "The view"), used to clip filtered sets.
const VIEW = { w: 23.925, s: 38.094, e: 24.070, n: 38.176 };
const inView = (g) => g.some((p) => p.lon >= VIEW.w && p.lon <= VIEW.e && p.lat >= VIEW.s && p.lat <= VIEW.n);

const kx = 87700, ky = 111000; // metres per degree at 38.1° N
function simplify(pts, tol = 8) {
  if (pts.length < 3) return pts;
  const [a, b] = [pts[0], pts[pts.length - 1]];
  const dx = (b.lon - a.lon) * kx, dy = (b.lat - a.lat) * ky, L = Math.hypot(dx, dy) || 1;
  let worst = 0, at = 0;
  for (let i = 1; i < pts.length - 1; i++) {
    const px = (pts[i].lon - a.lon) * kx, py = (pts[i].lat - a.lat) * ky;
    const d = L === 1 && !dx && !dy ? Math.hypot(px, py) : Math.abs(px * dy - py * dx) / L;
    if (d > worst) { worst = d; at = i; }
  }
  if (worst <= tol) return [a, b];
  return [...simplify(pts.slice(0, at + 1), tol).slice(0, -1), ...simplify(pts.slice(at), tol)];
}
const coords = (pts) => simplify(pts).map((p) => [+p.lon.toFixed(5), +p.lat.toFixed(5)]);
const same = (p, q) => p.lat === q.lat && p.lon === q.lon;

// Joins way geometries end to end into as few lines (or rings) as they allow.
function chain(geoms) {
  const left = geoms.map((g) => [...g]), out = [];
  while (left.length) {
    let line = left.shift(), grew = true;
    while (grew) {
      grew = false;
      for (let i = 0; i < left.length; i++) {
        const g = left[i];
        if (same(line.at(-1), g[0])) line = [...line, ...g.slice(1)];
        else if (same(line.at(-1), g.at(-1))) line = [...line, ...[...g].reverse().slice(1)];
        else if (same(line[0], g.at(-1))) line = [...g, ...line.slice(1)];
        else if (same(line[0], g[0])) line = [...[...g].reverse(), ...line.slice(1)];
        else continue;
        left.splice(i, 1); grew = true; break;
      }
    }
    out.push(line);
  }
  return out;
}

function rings(ref) {
  const [type, id] = ref.split('/'), e = get(type, id);
  if (type === 'way') return [e.geometry];
  return chain(e.members.filter((m) => m.type === 'way' && m.role !== 'inner' && m.geometry).map((m) => m.geometry));
}

const features = [];
function area(name, kind, refs, props = {}) {
  const polys = refs.flatMap(rings).filter((r) => r.length > 3).map((r) => [coords(r)]);
  features.push({ type: 'Feature', properties: { name, kind, osm: refs, ...props },
    geometry: polys.length === 1 ? { type: 'Polygon', coordinates: polys[0] } : { type: 'MultiPolygon', coordinates: polys } });
}
function line(name, kind, refs, props = {}) {
  const lines = chain(refs.map((r) => get(...r.split('/')).geometry)).map(coords);
  features.push({ type: 'Feature', properties: { name, kind, osm: refs, ...props },
    geometry: lines.length === 1 ? { type: 'LineString', coordinates: lines[0] } : { type: 'MultiLineString', coordinates: lines } });
}
function point(name, kind, ref, props = {}) {
  const e = get(...ref.split('/')), c = e.center || (e.lat ? e : { lat: (e.bounds.minlat + e.bounds.maxlat) / 2, lon: (e.bounds.minlon + e.bounds.maxlon) / 2 });
  features.push({ type: 'Feature', properties: { name, kind, osm: [ref], ...props }, geometry: { type: 'Point', coordinates: [+c.lon.toFixed(5), +c.lat.toFixed(5)] } });
}
const ways = (test) => [...elements.values()].filter((e) => e.type === 'way' && e.geometry && test(e.tags || {}) && inView(e.geometry)).map((e) => `way/${e.id}`);
const w = (...ids) => ids.map((i) => `way/${i}`);

// The ground today, for comparison with 490 BCE.
area('Great Marsh (Schinias wetland) today', 'wetland-now', w(115133005, 115133013, 115133008, 502857342));
area('Little Marsh (Brexiza) today', 'wetland-now', w(130045242));
line('Coastline today', 'coast-now', w(8891971, 1030148461, 8892088, 129832711, 129832713));
line('Charadros today (dam to Marathon town, Oinoe stream, Kenourio Rema to the sea)', 'stream-now',
  w(232267020, 115491127, 1390558093, 1446992276, 179138865, 1569094220, 1569094221, 878031825, 878031824));
line('Sechri Rema, the older western channel of the Charadros (Maroukian et al. 1993)', 'stream-now',
  w(1446992275, 1569094216, 1569094217, 1569094218, 1569094219, 1569094210));
line('Vrana stream (Rema Vrana, also Skorpio potami)', 'stream-now', w(124522918));
line('Kimpitougios stream (the valley north of Vrana)', 'stream-now', w(539211421, 539210542, 539211452, 539210544, 539210546, 538808114));
point('Makaria spring', 'spring', 'node/1433530981');

// Modern works to leave out of the relief.
area('Olympic rowing course (2004), water', 'modern', ['relation/2389936']);
area('Kotroni military airfield (LGKN)', 'modern', w(394440966));
area('Marathon town, built-up', 'modern', w(25457518));
area('Nea Makri, built-up', 'modern', w(25458104));
area('Schinias and Kato Souli, built-up', 'modern', w(129832709, 129832710, 203263537));
area('Quarries in view', 'modern', ways((t) => t.landuse === 'quarry'));
line('Marathonos Avenue (EO83) in view', 'modern-road', ways((t) => t.highway === 'primary' && /ΕΟ83/.test(t.ref || '')));
line('Main roads in view (secondary)', 'modern-road', ways((t) => /^secondary/.test(t.highway || '')));
if (existsSync(dl('marsh-works.json'))) {
  area('Olympic rowing centre (2004), whole grounds', 'modern', w(106363577));
  area('Karavi, beach houses west of the rowing centre', 'modern', w(450710495, 450710499, 450710502, 450710518, 450710519));
  area('Schinias coastal pine wood today (on the dunes)', 'wood-now', w(129832714));
}

console.log(JSON.stringify({ type: 'FeatureCollection', features }, null, 0).replace(/\},\{"type":"Feature"/g, '},\n{"type":"Feature"'));
