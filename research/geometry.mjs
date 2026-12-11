// The outlines battle.yaml draws for the ground of 490 BCE, traced from
// today's data as notes/topography.md decides: the sea from today's
// coastline, the marshes from the low ground (Copernicus GLO-30), the streams
// from OpenStreetMap (the Charadros by its older Sechri channel, without the
// post-medieval Kenourio Rema), the hillsides from the elevation, and the
// modern works to leave out of the relief. Each is simplified to about 20 m.
//   node research/geometry.mjs   (assemble.mjs runs it, into downloads/geometry.yaml)
// Prints one YAML flow line per outline, named, to paste into battle.yaml.
import { contours } from 'd3-contour';
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { height } from './dem.mjs';

const read = (f) => JSON.parse(readFileSync(new URL(f, import.meta.url)));
const kx = 87700, ky = 111000; // metres per degree at 38.1° N
const r5 = (v) => +v.toFixed(5);
const pt = ([lon, lat]) => `[${r5(lon)}, ${r5(lat)}]`;
const flow = (pts) => `[${pts.map(pt).join(', ')}]`;

// Douglas-Peucker in metres.
function simplify(pts, tol = 20) {
  if (pts.length < 3) return pts;
  const d = (p, a, b) => {
    const [px, py, ax, ay, bx, by] = [p[0] * kx, p[1] * ky, a[0] * kx, a[1] * ky, b[0] * kx, b[1] * ky];
    const vx = bx - ax, vy = by - ay, L = vx * vx + vy * vy;
    const t = L ? Math.max(0, Math.min(1, ((px - ax) * vx + (py - ay) * vy) / L)) : 0;
    return Math.hypot(px - ax - t * vx, py - ay - t * vy);
  };
  let k = 0, m = 0;
  for (let i = 1; i < pts.length - 1; i++) { const x = d(pts[i], pts[0], pts.at(-1)); if (x > m) { m = x; k = i; } }
  if (m <= tol) return [pts[0], pts.at(-1)];
  return [...simplify(pts.slice(0, k + 1), tol).slice(0, -1), ...simplify(pts.slice(k), tol)];
}
const ring = (pts, tol) => { const s = simplify([...pts, pts[0]], tol); return s.slice(0, -1); };

// Sutherland-Hodgman clip of a polygon to a lon/lat box.
function clip(poly, b) {
  const edges = [
    [(p) => p[0] >= b.w, (p, q) => [b.w, p[1] + (q[1] - p[1]) * (b.w - p[0]) / (q[0] - p[0])]],
    [(p) => p[0] <= b.e, (p, q) => [b.e, p[1] + (q[1] - p[1]) * (b.e - p[0]) / (q[0] - p[0])]],
    [(p) => p[1] >= b.s, (p, q) => [p[0] + (q[0] - p[0]) * (b.s - p[1]) / (q[1] - p[1]), b.s]],
    [(p) => p[1] <= b.n, (p, q) => [p[0] + (q[0] - p[0]) * (b.n - p[1]) / (q[1] - p[1]), b.n]],
  ];
  let out = poly;
  for (const [inside, cut] of edges) {
    const src = out; out = [];
    for (let i = 0; i < src.length; i++) {
      const p = src[i], q = src[(i + 1) % src.length];
      if (inside(p)) { out.push(p); if (!inside(q)) out.push(cut(p, q)); } else if (inside(q)) out.push(cut(p, q));
    }
  }
  return out;
}

// The area tools/terrain.mjs covers (terrain/terrain.json, bbox): the view and
// half as much again, so the sea's straight edges fall at the edges of the relief.
const box = { w: 23.89421, e: 24.09979, s: 38.07733, n: 38.19267 };
const lines = [];
const say = (name, s) => lines.push(`# ${name}\n${s}`);

// The sea: today's coastline, south to north round Kynosoura (land on the
// left, as OSM draws it), closed far out to the east and clipped to the box.
const water = read('downloads/water.json').elements;
const byId = Object.fromEntries(water.filter((e) => e.type === 'way').map((e) => [e.id, e]));
const coast = [8891971, 1030148461, 8892088, 129832711, 129832713, 8891960]
  .flatMap((id, i) => byId[id].geometry.slice(i ? 1 : 0).map((p) => [p.lon, p.lat]));
const sea = clip([...coast, [24.4, 38.2459], [24.4, 38.0678]], box);
say('sea', flow(ring(sea, 15)));

// The coast between Brexiza and Kynosoura, as a line for the beach.
const beach = [1030148461, 8892088, 129832711].flatMap((id, i) => byId[id].geometry.slice(i ? 1 : 0).map((p) => [p.lon, p.lat]));
// A strip about 60 m deep inland of it: the sand of the beach.
function strip(line, depth) {
  const left = line.map((p, i) => {
    const a = line[Math.max(0, i - 1)], b = line[Math.min(line.length - 1, i + 1)];
    const dx = (b[0] - a[0]) * kx, dy = (b[1] - a[1]) * ky, L = Math.hypot(dx, dy) || 1;
    return [p[0] - (dy / L) * depth / kx, p[1] + (dx / L) * depth / ky]; // left of the way = land
  });
  return [...line, ...left.reverse()];
}
say('beach of the plain (sand strip)', flow(ring(strip(simplify(beach, 10), 60), 10)));

// Contours of today's surface, smoothed, over a box.
async function grid(b, dx, dy, r) {
  const W = Math.round((b.e - b.w) / dx), H = Math.round((b.n - b.s) / dy);
  const raw = new Float64Array(W * H);
  for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) raw[j * W + i] = await height(b.w + (i + 0.5) * dx, b.n - (j + 0.5) * dy);
  const g = new Float64Array(W * H);
  for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) {
    let s = 0, n = 0;
    for (let v = -r; v <= r; v++) for (let u = -r; u <= r; u++) {
      const ii = i + u, jj = j + v;
      if (ii >= 0 && jj >= 0 && ii < W && jj < H) { s += raw[jj * W + ii]; n++; }
    }
    g[j * W + i] = s / n;
  }
  return { W, H, g, toLL: ([x, y]) => [b.w + x * dx, b.n - y * dy] };
}
const area = (r) => { let a = 0; for (let k = 0; k < r.length; k++) { const p = r[k], q = r[(k + 1) % r.length]; a += p[0] * kx * q[1] * ky - q[0] * kx * p[1] * ky; } return Math.abs(a / 2) / 1e4; };

// The hillsides: today's surface 40 m or more above the sea, smoothed over
// about 150 m, where the plain ends and the scrub of the hills begins.
{
  const { W, H, g, toLL } = await grid(box, 0.0006, 0.0005, 2);
  const polys = contours().size([W, H]).thresholds([40])(g)[0].coordinates;
  for (const p of polys) {
    const outer = p[0].map(toLL), ha = area(outer);
    if (ha < 20) continue;
    const c = outer.reduce((s, q) => [s[0] + q[0] / outer.length, s[1] + q[1] / outer.length], [0, 0]);
    say(`hillside ${Math.round(ha)} ha round ${pt(c)}${p.length > 1 ? ` (${p.length - 1} holes dropped)` : ''}`, flow(ring(outer, 30)));
  }
}

// The marshes, from notes/low-ground.geojson (research/low-ground.mjs), and
// the wet meadow round the Great Marsh up to 2 m.
for (const f of read('notes/low-ground.geojson').features) {
  say(`${f.properties.name}, ${f.properties.area_ha} ha`, flow(ring(f.geometry.coordinates[0], 20)));
}
{
  const out = execFileSync('node', [new URL('low-ground.mjs', import.meta.url).pathname, 'great', '2'], { encoding: 'utf8', maxBuffer: 1 << 26 });
  const f = JSON.parse(out).features[0];
  say(`${f.properties.name}, ${f.properties.area_ha} ha (outer ring)`, flow(ring(f.geometry.coordinates[0], 20)));
}

// The streams.
const feats = read('notes/osm-features.geojson').features;
const named = (s) => feats.find((f) => f.properties.name.startsWith(s)).geometry.coordinates;
const near = (a, b) => Math.hypot((a[0] - b[0]) * kx, (a[1] - b[1]) * ky);
{
  const apex = [23.97039, 38.14118];
  const today = named('Charadros today');
  const k = today.reduce((best, p, i) => (near(p, apex) < near(today[best], apex) ? i : best), 0);
  let sechri = named('Sechri Rema');
  if (near(sechri.at(-1), apex) < near(sechri[0], apex)) sechri = sechri.slice().reverse();
  const old = [...today.slice(0, k + 1), ...sechri].filter((p) => p[0] >= box.w && p[1] <= box.n);
  say('Charadros, by the Sechri channel', flow(simplify(old, 15)));
  say('Vrana stream', flow(simplify(named('Vrana stream'), 15)));
}

// The marsh's western outlet today, from the Makaria spring to the sea at the
// west end of Schinias beach (OSM drains, marsh-works.json).
{
  const works = read('downloads/marsh-works.json').elements.filter((e) => e.type === 'way');
  const ids = [130045232, 130045236, 130045230, 130045237, 179091129, 130045233];
  const parts = ids.map((id) => works.find((e) => e.id === id)).filter(Boolean).map((e) => e.geometry.map((p) => [p.lon, p.lat]));
  // The shortest way through the drains from the spring to the sea, so that
  // side branches drop out: the ways as a graph of their shared nodes.
  const spring = [24.0058, 38.15999], mouth = [24.0188, 38.1358];
  const key = (q) => `${q[0].toFixed(7)},${q[1].toFixed(7)}`, nodes = new Map(), edges = new Map();
  for (const w of parts) for (let i = 0; i < w.length; i++) {
    nodes.set(key(w[i]), w[i]);
    if (i) for (const [a, b] of [[w[i - 1], w[i]], [w[i], w[i - 1]]]) {
      if (!edges.has(key(a))) edges.set(key(a), []);
      edges.get(key(a)).push([key(b), near(a, b)]);
    }
  }
  // Drains that meet without sharing a node: join nodes within 60 m (the
  // last stretch to the sea starts 54 m from the drain above it).
  const all = [...nodes.entries()];
  for (const [ka, a] of all) for (const [kb, b] of all) if (ka !== kb && near(a, b) < 60) {
    if (!edges.has(ka)) edges.set(ka, []);
    edges.get(ka).push([kb, near(a, b)]);
  }
  const nearest = (q) => [...nodes.keys()].reduce((best, k) => (near(nodes.get(k), q) < near(nodes.get(best), q) ? k : best));
  const from = nearest(spring), to = nearest(mouth), dist = new Map([[from, 0]]), prev = new Map(), open = new Set([from]);
  while (open.size) {
    const k = [...open].reduce((x, y) => (dist.get(x) <= dist.get(y) ? x : y));
    open.delete(k);
    if (k === to) break;
    for (const [n, d] of edges.get(k) || []) if (!dist.has(n) || dist.get(k) + d < dist.get(n)) { dist.set(n, dist.get(k) + d); prev.set(n, k); open.add(n); }
  }
  const chain = [];
  for (let k = to; k; k = prev.get(k)) chain.unshift(nodes.get(k));
  // Today's ditch ends in the dunes; carry it on to its mouth.
  if (near(chain.at(-1), mouth) > 30) chain.push(mouth);
  say(`marsh outlet (${parts.length} of ${ids.length} ways)`, flow(simplify(chain, 15)));
}

// The Makaria spring, a pool about 30 m across.
say('Makaria spring', flow(Array.from({ length: 10 }, (_, k) => [24.0058 + 15 * Math.cos(k * Math.PI / 5) / kx, 38.15999 + 15 * Math.sin(k * Math.PI / 5) / ky])));

// Modern works whose ground the relief fills in from round them.
for (const name of ['Olympic rowing centre (2004), whole grounds', 'Kotroni military airfield (LGKN)', 'Quarries in view', 'Schinias coastal pine wood today (on the dunes)']) {
  const f = feats.find((x) => x.properties.name === name);
  const rings = f.geometry.type === 'Polygon' ? [f.geometry.coordinates[0]] : f.geometry.coordinates.map((p) => p[0]);
  rings.forEach((r, i) => say(`exclude: ${name} ${i + 1}`, flow(ring(r, 20))));
}

// The Schinias dunes (the pine wood today), for the sand behind the beach.
say('Schinias dunes', flow(ring(feats.find((x) => x.properties.name.startsWith('Schinias coastal pine')).geometry.coordinates[0], 20)));

console.log(lines.join('\n'));
