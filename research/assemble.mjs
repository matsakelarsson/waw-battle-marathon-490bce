// Writes battle.yaml: battle.in.yaml with its @@name@@ outlines filled in
// from geometry.mjs, @@UNITS@@ from units.mjs, and the two points of the
// moment at the ships from the units' tracks. Needs downloads/ (fetch.sh).
//   node research/assemble.mjs && node research/check.mjs
import { execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync } from 'node:fs';
const here = (f) => new URL(f, import.meta.url);
const run = (f) => execFileSync('node', [here(f).pathname], { encoding: 'utf8', maxBuffer: 1 << 26, stdio: ['ignore', 'pipe', 'inherit'] });
writeFileSync(here('downloads/geometry.yaml'), run('geometry.mjs'));
const geo = readFileSync(here('downloads/geometry.yaml'), 'utf8').split('\n');
const shape = (name) => { const i = geo.findIndex((l) => l.startsWith(`# ${name}`)); if (i < 0) throw new Error(`no shape ${name}`); if (geo.slice(i + 2).some((l, k) => l.startsWith(`# ${name}`) && k % 2 === 0)) throw new Error(`two shapes ${name}`); return geo[i + 1]; };
const units = run('units.mjs').trimEnd();
const at = (id, t) => { const m = new RegExp(`- id: ${id}\\n[\\s\\S]*?t: "-490-09-12T${t}", at: (\\[[^\\]]+\\])`).exec(units); return m[1]; };
let s = readFileSync(here('battle.in.yaml'), 'utf8');
s = s.replace('@@UNITS@@', units).replace('@@AIANTIS_SHIPS@@', at('aiantis', '09:45')).replace('@@HIPPOTHONTIS_SHIPS@@', at('hippothontis', '09:45'));
s = s.replace(/@@([^@]+)@@/g, (_, name) => shape(name));
writeFileSync(here('../battle.yaml'), s);
console.log('written', s.split('\n').length, 'lines');
