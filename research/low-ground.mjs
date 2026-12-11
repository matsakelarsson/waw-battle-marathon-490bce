// The low ground behind the beaches today, as a first guess at the marshes of
// 490 BCE: where today's surface (Copernicus GLO-30, smoothed over ~90 m to
// damp trees and buildings) lies at or below a given height, landward of
// today's coastline. Pavlopoulos et al. 2006 find relative sea level near
// stable since Classical times, so the low ground then and now should be much
// the same, save for the Charadros' fan, the drains and the 2004 works.
//   node research/low-ground.mjs great 1.0      Great Marsh basin, at or below 1 m
//   node research/low-ground.mjs little 3.0     Little Marsh (Brexiza), at or below 3 m
// Prints GeoJSON polygons (largest first) with their area in hectares.
import { contours } from 'd3-contour';
import { readFileSync } from 'node:fs';
import { height } from './dem.mjs';

const BOX = {
  great: { w: 23.995, e: 24.062, s: 38.136, n: 38.176 },
  little: { w: 23.960, e: 23.990, s: 38.094, n: 38.114 },
};
const [which = 'great', thr = '1'] = process.argv.slice(2).filter((a) => !a.startsWith('--'));
const box = BOX[which], t = +thr, dx = 0.0003, dy = 0.00025;
const W = Math.round((box.e - box.w) / dx), H = Math.round((box.n - box.s) / dy);

// Today's coastline (OSM, downloads/water.json): sea lies south and east of it.
const water = JSON.parse(readFileSync(new URL('downloads/water.json', import.meta.url))).elements;
const coast = water.filter((e) => e.type === 'way' && e.tags?.natural === 'coastline').flatMap((e) => e.geometry);
const nearCoast = (lon, lat) => coast.some((p) => Math.hypot((p.lon - lon) * 87700, (p.lat - lat) * 111000) < 60);
const raw = new Float64Array(W * H);
for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) {
  const lon = box.w + (i + 0.5) * dx, lat = box.n - (j + 0.5) * dy;
  raw[j * W + i] = await height(lon, lat);
}
// The sea: the DEM gives open water exactly 0 m; flood it from the box's edges
// through cells at exactly 0, so the marshes (a few decimetres above or below
// 0) and the rowing course stay land.
const sea = new Uint8Array(W * H), stack = [];
for (let i = 0; i < W; i++) for (const j of [0, H - 1]) if (raw[j * W + i] === 0) stack.push(j * W + i);
for (let j = 0; j < H; j++) for (const i of [0, W - 1]) if (raw[j * W + i] === 0) stack.push(j * W + i);
while (stack.length) {
  const k = stack.pop();
  if (sea[k] || raw[k] !== 0) continue;
  sea[k] = 1;
  const i = k % W, j = (k - i) / W;
  if (i > 0) stack.push(k - 1); if (i < W - 1) stack.push(k + 1);
  if (j > 0) stack.push(k - W); if (j < H - 1) stack.push(k + W);
}
const r = 1; // box blur radius in cells (3×3 ≈ 80–90 m)
const grid = new Float64Array(W * H);
for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) {
  let s = 0, n = 0;
  for (let b = -r; b <= r; b++) for (let a = -r; a <= r; a++) {
    const ii = i + a, jj = j + b;
    if (ii >= 0 && jj >= 0 && ii < W && jj < H) { s += raw[jj * W + ii]; n++; }
  }
  const lon = box.w + (i + 0.5) * dx, lat = box.n - (j + 0.5) * dy;
  // Sea, beach and the cells beside the coastline are not marsh: lift them out.
  grid[j * W + i] = sea[j * W + i] || nearCoast(lon, lat) ? -99 : -(s / n);
}
const polys = contours().size([W, H]).thresholds([-t])(grid)[0].coordinates;
const toLL = ([x, y]) => [+(box.w + x * dx).toFixed(5), +(box.n - y * dy).toFixed(5)];
const ha = (ring) => {
  let a = 0;
  for (let k = 0; k < ring.length; k++) { const [x1, y1] = ring[k], [x2, y2] = ring[(k + 1) % ring.length]; a += x1 * y2 - x2 * y1; }
  return Math.abs(a / 2) * dx * 87700 * dy * 111000 / 1e4;
};
const out = polys.map((p) => ({ p, a: ha(p[0]) })).filter((o) => o.a >= 2).sort((a, b) => b.a - a.a);
console.log(JSON.stringify({
  type: 'FeatureCollection',
  features: out.map(({ p, a }) => ({
    type: 'Feature',
    properties: { name: `${which === 'great' ? 'Great' : 'Little'} Marsh basin at or below ${t} m today`, area_ha: Math.round(a), source: 'Copernicus GLO-30, smoothed; research/low-ground.mjs' },
    geometry: { type: 'Polygon', coordinates: p.map((ring) => ring.map(toLL)) },
  })),
}));
