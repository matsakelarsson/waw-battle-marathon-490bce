// The units of battle.yaml, their tracks worked out in metres along the
// battle lines (notes/forces.md, chronology.md). Run by assemble.mjs, which
// first writes downloads/geometry.yaml; prints YAML, and warns on stderr of a
// point in the sea or a marsh.
import { readFileSync } from 'node:fs';
const kx = 87700, ky = 111000;
const geo = readFileSync(new URL('downloads/geometry.yaml', import.meta.url), 'utf8').split('\n');
const shape = (name) => JSON.parse(geo[geo.findIndex((l) => l.startsWith(`# ${name}`)) + 1]);
const sea = shape('sea'), little = [shape('Little Marsh basin at or below 3 m today, 24'), shape('Little Marsh basin at or below 3 m today, 23')], great = shape('Great Marsh basin at or below 1 m today, 527');
const sechri = shape('Charadros');
const inside = ([x, y], poly) => { let c = false; for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) { const [xi, yi] = poly[i], [xj, yj] = poly[j]; if ((yi > y) !== (yj > y) && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) c = !c; } return c; };

const T = (hm) => `"-490-09-12T${hm}"`;
const add = ([lon, lat], east, north) => [lon + east / kx, lat + north / ky];
const rad = (d) => (d * Math.PI) / 180;
const vec = (b) => [Math.sin(rad(b)), Math.cos(rad(b))];
const e = vec(120), n = vec(30);
const go = (p, s, k) => add(p, s * e[0] + k * n[0], s * e[1] + k * n[1]); // s along the line (to the ESE), k forward (to the NNE)
const r5 = (v) => +v.toFixed(5);
const P = (p) => `[${r5(p[0])}, ${r5(p[1])}]`;

const A0 = [23.9729, 38.1139];          // centre of the Athenian line
const GAP = 1450;                       // eight stades and a little
const P0 = go(A0, 0, GAP);              // centre of the Persian line

const out = [], warn = [];
function unit(u, pts) {
  out.push(`  - id: ${u.id}\n    side: ${u.side}\n    name: ${JSON.stringify(u.name)}${u.short ? `\n    short: "${u.short}"` : ''}${u.named === false ? '\n    named: false' : ''}\n    type: ${u.type}\n    echelon: ${u.echelon}${u.strength ? `\n    strength: ${u.strength}` : ''}${u.commander ? `\n    commander: ${u.commander}` : ''}\n    track:`);
  let f = null, d = null;   // frontage and depth hold until changed (the format does not carry them on)
  for (const q of pts) {
    if (q.f) f = q.f; if (q.d) d = q.d;
    q.f = f; q.d = d;
    const bits = [`t: ${T(q.t)}`, `at: ${P(q.at)}`];
    if (q.facing != null) bits.push(`facing: ${Math.round(((q.facing % 360) + 360) % 360)}`);
    if (q.f) bits.push(`frontage_m: ${q.f}`);
    if (q.d) bits.push(`depth_m: ${q.d}`);
    if (q.state) bits.push(`state: ${q.state}`);
    if (q.strength) bits.push(`strength: ${q.strength}`);
    if (q.note) bits.push(`note: ${JSON.stringify(q.note)}`);
    out.push(`      - { ${bits.join(', ')} }`);
    const ship = u.type === 'galley';
    if (!ship && inside(q.at, sea)) warn.push(`${u.id} ${q.t} in the sea`);
    if (ship && !inside(q.at, sea)) warn.push(`${u.id} ${q.t} on land`);
    if (!ship && little.some((l) => inside(q.at, l))) warn.push(`${u.id} ${q.t} in the Little Marsh`);
    if (!ship && inside(q.at, great) && !q.marsh) warn.push(`${u.id} ${q.t} in the Great Marsh`);
  }
}

// ---- Athenians and Plataeans, left (NW) to right (SE) ----
const greeks = [
  ['plataeans', 'Plataeans', 'Plataeans', 1000, 112, 'wing', null],
  ['hippothontis', 'Tribe Hippothontis', 'Hippothontis', 900, 101, 'wing', null],
  ['kekropis', 'Tribe Kekropis', 'Kekropis', 900, 101, 'wing', null],
  ['oineis', 'Tribe Oineis', 'Oineis', 900, 202, 'centre', 'miltiades'],
  ['akamantis', 'Tribe Akamantis', 'Akamantis', 900, 202, 'centre', null],
  ['leontis', 'Tribe Leontis', 'Leontis', 900, 202, 'centre', null],
  ['antiochis', 'Tribe Antiochis', 'Antiochis', 900, 202, 'centre', 'aristides'],
  ['pandionis', 'Tribe Pandionis', 'Pandionis', 900, 202, 'centre', null],
  ['aigeis', 'Tribe Aigeis', 'Aigeis', 900, 101, 'wing', null],
  ['erechtheis', 'Tribe Erechtheis', 'Erechtheis', 900, 101, 'wing', null],
  ['aiantis', 'Tribe Aiantis', 'Aiantis', 900, 101, 'wing', 'callimachus'],
];
const total = greeks.reduce((a, g) => a + g[4], 0);
let acc = -total / 2;
const placed = {};
for (const g of greeks) { placed[g[0]] = acc + g[4] / 2; acc += g[4]; }
const attested = { plataeans: 'Herodotus 6.111: the Plataeans held the left wing.', aiantis: 'Herodotus 6.111: the polemarch held the right; Plutarch (Table Talk 1.10.3, from Aeschylus) puts Aiantis there.', leontis: 'Plutarch, Aristides 5.3: Leontis and Antiochis side by side in the centre.', antiochis: 'Plutarch, Aristides 5.3: Leontis and Antiochis side by side in the centre.' };
const guess = 'Its place in the line is a guess: the sources place only Aiantis, Leontis, Antiochis and the Plataeans.';

// The ships' strip and the beach, for the end of the pursuit.
// Schinias beach today (OSM way 129832711, west to east, land on the left).
const water = JSON.parse(readFileSync(new URL('downloads/water.json', import.meta.url), 'utf8')).elements;
const shore = water.find((w) => w.id === 129832711).geometry.map((q) => [q.lon, q.lat]);
const lens = [0]; for (let i = 1; i < shore.length; i++) lens.push(lens[i - 1] + Math.hypot((shore[i][0] - shore[i - 1][0]) * kx, (shore[i][1] - shore[i - 1][1]) * ky));
// A point on the shore at fraction f of its length, moved m metres inland (negative: out to sea).
function along(f, m = 0) {
  const L = f * lens.at(-1); let i = 1; while (i < lens.length - 1 && lens[i] < L) i++;
  const a = shore[i - 1], b = shore[i], k = (L - lens[i - 1]) / (lens[i] - lens[i - 1] || 1);
  const dx = (b[0] - a[0]) * kx, dy = (b[1] - a[1]) * ky, len = Math.hypot(dx, dy) || 1;
  return add([a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k], (-dy / len) * m, (dx / len) * m);
}
const camp = [23.9745, 38.1092];

const leftWing = ['plataeans', 'hippothontis', 'kekropis'], rightWing = ['aigeis', 'erechtheis', 'aiantis'];
const persCentre = go(P0, 0, -750); // where the Persian centre's pursuit stops, by the Soros
const greekPos = {};
for (const g of greeks) {
  const [id, name, short, strength, f, part, commander] = g;
  const s = placed[id], deep = part === 'wing' ? 12 : 6;
  const X = go(A0, s, 0), C = go(A0, s, GAP - 60);
  const note0 = attested[id] || guess;
  const pts = [
    { t: '04:30', at: go(A0, s * 0.52 - 120, -200), facing: 30, f: Math.round(f / 2), d: 30, state: 'formed', note: `In camp by the Herakleion. ${note0}` },
    { t: '05:30', at: go(A0, s * 0.52 - 120, -200), facing: 30, state: 'moving' },
    { t: '05:55', at: X, facing: 30, f, d: deep, state: 'formed', note: part === 'centre' ? 'In the thinned centre, a few ranks deep (Herodotus 6.111); four ranks is a modern guess.' : 'On a wing, strong in numbers (Herodotus 6.111); eight ranks or more is a modern guess.' },
    { t: '06:15', at: X, facing: 30, state: 'moving', note: 'Advancing at a run (Herodotus 6.112).' },
    { t: '06:27', at: C, facing: 30, state: 'engaged', note: 'At grips with the Persian line.' },
  ];
  if (part === 'centre') {
    const k = (s - placed.leontis) * 0.7;
    pts.push(
      { t: '07:05', at: go(A0, s, GAP - 120), facing: 30, state: 'engaged', note: 'Pressed back by the Persians and Sakai.' },
      { t: '07:15', at: go(A0, s, GAP - 200), state: 'routed', note: 'Broken; the Persians pursue inland (Herodotus 6.113).' },
      { t: '07:50', at: go(A0, s * 0.8, -150), f: Math.round(f * 0.75), d: 10, state: 'routed' },
      { t: '08:05', at: go(A0, s * 0.8, -150), facing: 30, state: 'formed', note: 'Herodotus does not say what became of the broken centre; drawn rallying and coming back.' },
      { t: '08:10', at: go(A0, s * 0.8, -150), state: 'moving' },
      { t: '08:25', at: go(persCentre, k, -110), facing: 30, f: Math.round(f * 0.7), state: 'engaged', note: 'Back in the fight against the Persian centre.' },
    );
  } else {
    const left = leftWing.includes(id), j = (left ? leftWing : rightWing).indexOf(id) - 1;
    // Let the beaten wing go, re-form, and wheel in on the Persian centre's flank.
    const flank = go(persCentre, left ? -420 : 420, j * 115 + 30);
    pts.push(
      { t: '07:15', at: C, facing: 30, state: 'formed', note: 'The Persian wing in front gives way; they let it run (Herodotus 6.113).' },
      { t: '07:30', at: C, facing: left ? 120 : 300, state: 'moving', note: 'Wheeling in on the Persian centre (Herodotus 6.113).' },
      { t: '07:55', at: flank, facing: left ? 120 : 300, f: 101, d: 12, state: 'engaged', note: 'On the flank of the Persians and Sakai who broke the centre.' },
    );
  }
  // The rout and the pursuit to the ships.
  const fIdx = greeks.findIndex((x) => x[0] === id), lane = fIdx / (greeks.length - 1);
  const front = along(0.02 + lane * 0.4, 80);
  pts.push(
    { t: '08:35', at: pts.at(-1).at, f: 100, d: 12, state: 'moving', note: 'In pursuit, cutting the Persians down as they run (Herodotus 6.113).' },
    { t: '09:00', at: go(A0, s * 0.5, GAP + 1000), facing: 30, f: 50, d: 24, state: 'moving' },
    { t: '09:25', at: along((0.02 + lane * 0.4) * 0.5, 160), facing: 30, state: 'moving' },
    { t: '09:45', at: front, facing: 140, f: 100, d: 12, state: 'engaged', note: 'At the ships: the Athenians call for fire and lay hold of them (Herodotus 6.113).' },
    { t: '10:30', at: front, facing: 140, state: 'formed', note: 'The fleet has pushed off.' },
  );
  if (id === 'antiochis') {
    pts.push(
      { t: '10:50', at: front, f: 60, d: 30, state: 'moving', note: 'Left on the field with Aristides to guard the prisoners and the booty (Plutarch, Aristides 5.4-5).' },
      { t: '11:20', at: [24.0040, 38.1495], facing: 200, state: 'formed', note: 'Guarding the prisoners and the booty in the Persian camp (Plutarch, Aristides 5.4-5).' },
    );
  } else {
    const home = go(A0, s * 0.6, -60);
    pts.push(
      { t: '11:00', at: front, f: 60, d: 30, state: 'moving', note: id === 'plataeans' ? 'Back to the camp.' : 'Back to their camp, and on to the city to meet the fleet (Herodotus 6.116); whether the same day is disputed.' },
      { t: '11:30', at: go(A0, s * 0.65, GAP + 450), state: 'moving' },
      { t: '12:20', at: home, facing: 210, state: 'formed' },
    );
  }
  greekPos[id] = pts;
  unit({ id, side: 'greeks', name, short, type: 'infantry', echelon: 'regiment', strength, commander }, pts);
}

// ---- Persians, their right (NW) to their left (SE) ----
const persians = [
  ['right-wing', 'Persian right wing', 'Right wing', 420, 'wing'],
  ['persians', 'Persians', 'Persians', 390, 'centre'],
  ['sakai', 'Sakai', 'Sakai', 390, 'centre'],
  ['left-wing', 'Persian left wing', 'Left wing', 420, 'wing'],
];
const pt = persians.reduce((a, p) => a + p[3], 0);
acc = -pt / 2;
const campP = [24.0040, 38.1490];
for (const [id, name, short, f, part] of persians) {
  const s = acc + f / 2; acc += f;
  const L = go(P0, s, 0);
  const note0 = part === 'centre' ? `"In the centre of the line ... the Persians and Sakai" (Herodotus 6.113). The Sakai were Scyths from Central Asia.` : 'Herodotus does not say who stood on the wings; levies of the subject peoples is a modern guess.';
  const pts = [
    { t: '04:30', at: add(campP, s * 0.6, -s * 0.25), facing: 210, f: Math.round(f / 3), d: 60, state: 'formed', note: `In camp west of the Great Marsh (Vanderpool's view). ${note0}` },
    { t: '04:50', at: add(campP, s * 0.6, -s * 0.25), state: 'moving', note: 'Marching out across the Charadros to form for battle; why they moved that morning is disputed.' },
    { t: '05:20', at: go(P0, s * 0.5, 900), state: 'moving' },
    { t: '05:50', at: L, facing: 210, f, d: 20, state: 'formed', note: part === 'centre' ? 'Drawn up facing the Athenian camp, eight stades away. Persian foot, as modern historians describe it: archers with wicker shields, short spears and swords.' : 'Drawn up facing the Athenian camp, eight stades away.' },
    { t: '06:27', at: L, facing: 210, state: 'engaged', note: 'The Athenians come on at a run, under the arrows.' },
  ];
  if (part === 'centre') {
    const k = s;
    pts.push(
      { t: '07:05', at: go(P0, s, -95), facing: 210, state: 'engaged', note: 'Pressing the Athenian centre back.' },
      { t: '07:15', at: go(P0, s, -175), state: 'moving', note: 'Breaking through and pursuing inland (Herodotus 6.113).' },
      { t: '07:50', at: go(persCentre, k, 0), facing: 210, state: 'engaged', note: 'Caught by the Athenian wings closing in from both sides.' },
      { t: '08:30', at: go(persCentre, k, 20), facing: 210, f: 220, d: 60, state: 'routed', note: 'Broken; running for the ships.' },
      { t: '08:55', at: go(P0, k * 0.7, 850), state: 'routed' },
      id === 'sakai'
        ? { t: '09:15', at: [24.0105, 38.1455], state: 'routed', marsh: true, note: 'Some run into the marsh, not knowing the paths (Pausanias 1.32.7).' }
        : { t: '09:15', at: [24.0140, 38.1395], state: 'routed', note: 'Along the strip between the marsh and the sea to the ships.' },
      { t: '09:35', at: along(id === 'sakai' ? 0.13 : 0.05, 40), facing: 320, state: 'engaged', note: 'Fighting at the ships to get aboard (Herodotus 6.113-115).' },
      { t: '10:20', at: along(id === 'sakai' ? 0.14 : 0.07, 40), state: 'gone', note: 'Aboard, or dead on the shore.' },
    );
  } else {
    const right = id === 'right-wing';
    pts.push(
      { t: '07:05', at: L, facing: 210, state: 'engaged' },
      { t: '07:15', at: go(P0, s, 60), f: 250, d: 60, state: 'routed', note: 'Beaten by the Athenian wing in front of it, and let go (Herodotus 6.113).' },
      ...(right
        ? [
            { t: '07:45', at: [23.9880, 38.1400], state: 'routed' },
            { t: '08:15', at: [24.0060, 38.1450], state: 'routed', note: 'Running for the ships past the camp and the marsh.' },
            { t: '08:35', at: along(0.3, 70), facing: 320, state: 'routed' },
            { t: '09:10', at: along(0.3, 70), state: 'gone', note: 'Aboard the ships.' },
          ]
        : [
            { t: '07:40', at: [23.9990, 38.1300], state: 'routed' },
            { t: '08:05', at: [24.0150, 38.1380], state: 'routed', note: 'Along the shore to the ships.' },
            { t: '08:20', at: along(0.2, 70), facing: 320, state: 'routed' },
            { t: '08:50', at: along(0.2, 70), state: 'gone', note: 'Aboard the ships.' },
          ]),
    );
  }
  unit({ id, side: 'persians', name, short, type: 'infantry', echelon: 'division', commander: id === 'persians' ? 'datis' : null }, pts);
}

// ---- Ships: seven taken at the west end; the rest drawn as groups ----
// Each mark the size the site draws a galley (lists.js), so the track check measures what is seen.
const HULL = { f: 6, d: 40 };
// The coast runs about 70 degrees here; the sea lies to its right.
const off = (p, m) => add(p, m * Math.sin(rad(160)), m * Math.cos(rad(160)));
for (let i = 0; i < 7; i++) {
  const at = along(0.01 + i * 0.012, -25);
  unit({ id: `ship-taken-${i + 1}`, side: 'persians', name: 'Ship taken', short: 'Taken', type: 'galley', echelon: '' }, [
    { t: '04:30', at, facing: 160, ...HULL, state: 'formed', note: 'Beached stern first at the west end of Schinias beach.' },
    { t: '09:35', at, facing: 160, state: 'engaged', note: 'The Athenians lay hold of the ships and call for fire (Herodotus 6.113).' },
    { t: '10:20', at, facing: 160, state: 'destroyed', note: 'One of the seven ships the Athenians took (Herodotus 6.115).' },
  ]);
}
const N = 16;   // 600 triremes (Herodotus 6.95): 7 taken, the rest in 16 marks of about 37
for (let i = 0; i < N; i++) {
  const fr = 0.11 + (i / (N - 1)) * 0.86, row = i % 2;
  const at = along(fr, row ? -260 : -25);
  const leave = row ? '10:05' : '10:15', clear = row ? '10:35' : '10:45';
  const mid = along(0.75 + fr * 0.2, -1100);
  const cape = [24.0700 + (i % 4) * 0.002, 38.1120 - Math.floor(i / 4) * 0.0015]; // a grid of four by four, one mark to a place
  unit({ id: `ships-${i + 1}`, side: 'persians', name: 'Persian ships', named: false, type: 'galley', echelon: '' }, [
    { t: '04:30', at, facing: 160, ...HULL, state: 'formed', note: row ? 'At anchor off the beach; Hippias anchored the ships (Herodotus 6.107). Each mark stands for some 37 of the fleet.' : 'Beached on Schinias beach. Each mark stands for some 37 of the fleet.' },
    // The beached ships where the Athenians reach the shore are fought over until they push off.
    ...(!row && fr < 0.45 ? [{ t: '09:35', at, facing: 160, state: 'engaged', note: 'The Athenians reach the ships, calling for fire (Herodotus 6.113).' }] : []),
    { t: leave, at, facing: 160, state: 'moving', note: 'Pushing off with the men who reached them (Herodotus 6.115).' },
    { t: clear, at: off(at, 450), state: 'moving' },
    { t: '11:15', at: mid, state: 'moving', note: 'Out of the bay, for the island where the Eretrian prisoners were left, then round Sunium for Athens (Herodotus 6.115-116).' },
    { t: '11:45', at: cape, state: 'moving' },
    { t: '12:00', at: add(cape, 1500, -300), state: 'gone' },
  ]);
}

console.log(out.join('\n'));
console.error(warn.length ? warn.join('\n') : 'no warnings');
// Where Callimachus and Cynegirus fall, and the Persian centre at its furthest.
const at = (id, t) => greekPos[id].find((q) => q.t === t)?.at;
console.error('aiantis 09:45', P(at('aiantis', '09:45')), 'hippothontis 09:45', P(at('hippothontis', '09:45')), 'persCentre', P(persCentre), 'P0', P(P0), 'P east end', P(go(P0, pt / 2, 0)));
// Distance of the Persian east end from the Charadros' channel.
const end = go(P0, pt / 2, 0);
let best = 1e9; for (let i = 1; i < sechri.length; i++) { const a = sechri[i - 1], b = sechri[i]; for (let k = 0; k <= 20; k++) { const p = [a[0] + (b[0] - a[0]) * k / 20, a[1] + (b[1] - a[1]) * k / 20]; best = Math.min(best, Math.hypot((p[0] - end[0]) * kx, (p[1] - end[1]) * ky)); } }
console.error('east end to the Charadros', Math.round(best), 'm');
