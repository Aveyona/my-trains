// Maľovanie povrchu z mapy: farba (polia, cesty, lesná pôda, voda) a maska (R lúka, G voda, B les).
import { pathOf, usek } from './tiles.js';
import { hash2 } from './nature.js';
import { malujIhriska } from './ihriska.js';
import { jeVoda } from './voda.js';

// plodiny podľa ročného obdobia: [farba zeme zhora, výška porastu (0 = holá zem), farba stebiel, rozstup riadkov v m, druh]
const PLODINY = {
  leto: [['#b39a50', 1.9, '#bfa353'], ['#c0a75c', 2.0, '#c9ad5c'], ['#4f6a2b', 2.7, '#557a2a', 0.75], ['#a8a057', 1.6, '#b0a558'], ['#5a7a30', 1.1, '#5f8a2e'], ['#b49c62', 0.42, '#bfa566', 0.25, 'balik'], ['#a8922c', 1.6, '#d6ae1e', 0.75], ['#54682f', 0.9, '#4f7a2c', 0.75], ['#7a6146', 0], ['#66883a', 0.42, '#5f9434', 0.25]],
  jar: [['#4f8430', 0.9, '#4f9a2c', 0.25], ['#5c9038', 0.75, '#5fa534', 0.25], ['#765d43', 0], ['#c6b01f', 1.8, '#e0c61c', 0.5], ['#806749', 0], ['#568a32', 0.9, '#58963a'], ['#7a6245', 0.4, '#5fa03a', 0.75], ['#649540', 0.7, '#68a83c', 0.25], ['#6b5540', 0], ['#5c8f36', 0.4, '#5a9a30', 0.25]],
  jesen: [['#a58f5b', 0.42, '#b59a5c', 0.25, 'balik'], ['#654f39', 0], ['#5a4634', 0], ['#94793f', 2.5, '#a5864a', 0.75], ['#6a6b3a', 0.32, '#5f9036', 0.25], ['#5f7a38', 0.4, '#5a9434', 0.25], ['#64783a', 0.8, '#6d8238'], ['#705840', 0], ['#ab9560', 0.4, '#b89e62', 0.25], ['#5f7d36', 0.38, '#5c8c32', 0.25]],
  zima: [['#58452f', 0], ['#64503a', 0], ['#5a6a38', 0.34, '#4f7a30', 0.25], ['#4f6434', 0.36, '#4a7430', 0.25], ['#948055', 0.4, '#a88f58', 0.25], ['#87734a', 0.36, '#9c8450', 0.25], ['#6f6a42', 0.45, '#7c7444'], ['#523f2d', 0], ['#7d6845', 0.4, '#8f7748', 0.75], ['#5e6e38', 0.32, '#567036', 0.25]],
};
export let CROPS = PLODINY.leto;
let miesto = () => 'juh'; export const setMiesto = (f) => { miesto = f; };
// posledná (9) sú krmoviny: ďatelina, lucerna, siate trávy; tie dávajú len skutočné polia
// na severe je viac lúk (−1), zemiakov a obilia, na juhu kukurica, slnečnica a repka
const SEVER = [0, 1, 4, -1, 4, 5, -1, 7, -1, 8, -1, 0, 5, -1], JUH = [0, 1, 2, 3, 2, 5, 6, 7, 8, 2, 6, 0];
export const setRok = (r) => { CROPS = PLODINY[r] || PLODINY.leto; };
const LAND = { residential: '#6d7b40', industrial: '#7c7b77', commercial: '#7f7e7a', retail: '#7f7e7a', quarry: '#a39a88', cemetery: '#62774a', school: '#788347', hospital: '#788347', kindergarten: '#788347', pitch: '#4c8a37', stadium: '#4c8a37', playground: '#8a8a55', railway: '#74734c', bus_station: '#6a6a6a', dam: '#8e8c84', track: '#a5613f', military: '#6b7a45', parking: '#5a5b5d', parking_strk: '#918a7c', parking_svetly: '#96928b' };
export const ROADS = { motorway: 11, trunk: 9, primary: 8, secondary: 7, tertiary: 6.5, minor: 5.4, service: 4, track: 2.8, path: 1.6, chodnik: 1.9 };
/** šírka cesty v metroch; jednosmerná vetva má jeden pruh */
export const sirka = (f) => (f.o && ROADS[f.c] >= 5.4 && ROADS[f.c] <= 8 ? ROADS[f.c] * 0.5 + 1.5 : ROADS[f.c]);
/** jednosmerná vetva sa pri pripojení plynule rozšíri na šírku celej cesty: [čiara, šírka navyše] */
function klin(f) {
  if (f.kl) return f.kl; const o = f.kl = [], d = ROADS[f.c] - sirka(f); if (d <= 0 || !f.zuz) return o; const N = 14;
  for (const r of f.r) for (const e of [0, 1]) { if (!f.zuz[e]) continue; const L = usek(r, 0, 0).L || 0, T = Math.min(21, L * 0.45), h = T / N; for (let i = 0; i < N; i++) { const a = i * h, b = L - a - h * 1.3, q = e ? usek(r, b, a) : usek(r, a, b), t = 1 - (i + 0.5) / N; if (q.length < 4) continue; const p = new Path2D(); p.moveTo(q[0], q[1]); for (let j = 2; j < q.length; j += 2) p.lineTo(q[j], q[j + 1]); o.push([p, d * t * t * (3 - 2 * t)]); } } return o;
}
/** stredová čiara sa pred križovatkou končí */
function stred(f) { if (f.sc) return f.sc; const p = f.sc = new Path2D(); for (const r of f.r) { const q = usek(r, f.uz && f.uz[0] ? 7 : 0, f.uz && f.uz[1] ? 7 : 0); for (let j = 0; j < q.length; j += 2) j ? p.lineTo(q[j], q[j + 1]) : p.moveTo(q[0], q[1]); } return p; }
const RC = { motorway: '#5a5b5e', trunk: '#5c5d60', primary: '#5e5f61', secondary: '#626263', tertiary: '#666665', minor: '#6d6c69', service: '#787570', track: '#84745a', path: '#93876e', chodnik: '#8d8b86' };

/** lesná pôda: tráva, mach, lístie a ihličie v nepravidelných škvrnách; skutočný tieň dávajú stromy */
const PODA = ['#43522a', '#5b5a35', '#647a31', '#4b5c28', '#6a6440', '#3f4c28'];
function* lesnaPoda(g, f, ox, oz, C, krok) {
  g.save(); g.clip(pathOf(f), 'evenodd'); const a = Math.floor(Math.max(f.x0, ox - 8) / krok), b = Math.ceil(Math.min(f.x1, ox + C + 8) / krok), c = Math.floor(Math.max(f.z0, oz - 8) / krok), d = Math.ceil(Math.min(f.z1, oz + C + 8) / krok);
  for (let j = c; j <= d; j++) { if (j > c && (j - c) % 4 === 0) yield; for (let i = a; i <= b; i++) { let h = (Math.imul(i, 73856093) ^ Math.imul(j, 19349663)) >>> 0; h = Math.imul(h ^ (h >>> 13), 1274126177) >>> 0; const u = (h & 255) / 255, v = (h >>> 8 & 255) / 255, w = (h >>> 16 & 255) / 255; g.globalAlpha = 0.25 + w * 0.3; g.fillStyle = PODA[h % PODA.length]; g.beginPath(); g.ellipse((i + u) * krok, (j + v) * krok, krok * (0.45 + w * 0.6), krok * (0.3 + u * 0.4), v * 3.14, 0, 6.2832); g.fill(); } }
  g.restore();
}
/** maľuje po krokoch (generátor), aby sa dal rozložiť do viacerých snímok */
export function* paint(g, m, sz, ox, oz, C, tiles, tracks, fine, rola, ihr, sivyLes) {
  const k = sz / C, set = (c) => { c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = 1; };
  set(g); set(m); g.fillStyle = '#5d7a2f'; g.fillRect(0, 0, sz, sz); m.fillStyle = '#ff0000'; m.fillRect(0, 0, sz, sz);
  g.setTransform(k, 0, 0, k, -ox * k, -oz * k); m.setTransform(k, 0, 0, k, -ox * k, -oz * k);
  g.lineCap = m.lineCap = 'round'; g.lineJoin = m.lineJoin = 'round';
  const each = (l, fn) => { for (const t of tiles) for (const f of t[l] || []) if (f.x1 > ox - 8 && f.x0 < ox + C + 8 && f.z1 > oz - 8 && f.z0 < oz + C + 8) fn(f); };
  const fill = (f, c, mk) => { const p = pathOf(f); g.fillStyle = c; g.fill(p, 'evenodd'); if (mk) { m.fillStyle = mk; m.fill(p, 'evenodd'); } };
  each('landuse', (f) => { if (f.t === 3 && LAND[f.c]) fill(f, LAND[f.c], f.c === 'residential' || f.c === 'cemetery' || f.c === 'school' ? '#d00000' : '#000000'); });
  if (sivyLes) { for (const [c, b] of [[g, '#50602b'], [m, '#0000ff']]) { c.save(); c.clip(sivyLes.kde, 'nonzero'); c.fillStyle = b; c.fill(sivyLes.p, 'evenodd'); c.restore(); } g.save(); g.clip(sivyLes.kde, 'nonzero'); yield* lesnaPoda(g, { path: sivyLes.p, x0: ox - 8, x1: ox + C + 8, z0: oz - 8, z1: oz + C + 8 }, ox, oz, C, fine ? 5 : 10); g.restore(); } // les v priemyselnej zóne
  const cover = function* (want) { const L = []; each('landcover', (f) => { if (f.t === 3 && !f.navrch && (f.c === 'wood' ? 3 : f.pl !== undefined ? 2 : f.c === 'farmland' ? 0 : 1) === want) L.push(f); }); for (const f of L) {
    if (f.c === 'wood') { fill(f, '#50602b', '#0000ff'); yield* lesnaPoda(g, f, ox, oz, C, fine ? 5 : 10); yield; }
    else if (f.c === 'farmland') { if (rola !== false || f.pl !== undefined) fields(g, m, f, ox, oz, C, fine, rola); }
    else if (f.c === 'rock' || f.c === 'sand') fill(f, '#94907f', '#000000');
    else if (f.c === 'wetland') fill(f, '#5b6b35', '#c80000');
    else fill(f, '#5d7a2f', '#ff0000');
  } };
  yield; yield* cover(0); yield; yield* cover(1); yield* cover(2); yield; yield* cover(3); yield;
  each('landuse', (f) => { if (f.t === 3 && (f.c === 'pitch' || f.c === 'quarry' || f.c === 'parking' || f.c === 'parking_strk' || f.c === 'parking_svetly')) fill(f, f.c === 'pitch' && ihr ? '#668539' : LAND[f.c], '#000000'); });
  yield; g.lineWidth = 0.8; each('landuse', (f) => { if (f.c === 'areal') { fill(f, f.farba, f.maska); g.strokeStyle = f.farba; g.stroke(pathOf(f)); } }); yield; // povrch areálov podľa leteckých snímok
  { const L = []; each('landcover', (f) => { if (f.navrch) L.push(f); }); for (const f of L) { fill(f, '#50602b', '#0000ff'); yield* lesnaPoda(g, f, ox, oz, C, fine ? 5 : 10); yield; } }
  if (ihr && ihr.length) malujIhriska(g, m, ihr, k);
  const line = (f, w, c, mk, dash) => { const p = pathOf(f); if (dash) g.setLineDash(dash); g.strokeStyle = c; g.lineWidth = w; g.stroke(p); g.setLineDash([]); if (mk) { m.strokeStyle = mk; m.lineWidth = w; m.stroke(p); } };
  each('waterway', (f) => { if (f.t !== 2 || f.b === 'tunnel') return; const w = f.c === 'river' ? 9 : f.c === 'canal' ? 5 : f.c === 'stream' ? 2.4 : 1.4; line(f, w + 3, '#56682f', '#000000'); line(f, w, '#2f4a4a', '#00ff00'); });
  each('water', (f) => { if (f.t === 3 && f.b !== 'tunnel') { const v = jeVoda(f); fill(f, v ? '#5b563f' : '#2f4a4a', v ? '#00a000' : '#00ff00'); if (v && f.c === 'river' && fine) { g.globalAlpha = 0.5; g.fillStyle = kamene(g); g.fill(pathOf(f), 'evenodd'); g.globalAlpha = 1; } } }); // dno; hladinu kreslí voda.js, maska 160 jej určí breh
  for (const [a] of tracks) { g.strokeStyle = '#7c745f'; m.strokeStyle = '#000000'; g.lineWidth = m.lineWidth = 9; for (const c of [g, m]) { c.beginPath(); c.moveTo(a[0], a[1]); c.lineTo(a[2], a[3]); c.stroke(); } }
  yield; const roads = []; each('transportation', (f) => { if (f.t === 2 && ROADS[f.c] && !f.b) roads.push(f); });
  roads.sort((a, b) => ROADS[a.c] - ROADS[b.c]);
  // najprv krajnice a okrajové čiary všetkých ciest, až potom asfalt: v križovatkách tak čiary neprechádzajú cez jazdné pruhy
  const cesta = (f, w, c, mk) => { line(f, w, c, mk); const K = klin(f); if (!K.length) return; g.lineCap = m.lineCap = 'butt'; for (const [p, d] of K) { g.lineWidth = w + d; g.stroke(p); if (mk) { m.lineWidth = w + d; m.stroke(p); } } g.lineCap = m.lineCap = 'round'; };
  for (const f of roads) { const w = sirka(f); if (w < 2 && !fine) continue; cesta(f, w + (w > 3 ? 2 : 1), w > 3 ? (f.c === 'service' ? '#777469' : '#7d7865') : '#6f7440', '#000000'); }
  yield; for (const f of roads) cesta(f, sirka(f), RC[f.c], '#000000'); yield;
  if (fine) { g.lineCap = 'butt'; for (const f of roads) if (ROADS[f.c] >= 6.5) { cesta(f, sirka(f) - 0.5, '#c9c8c0'); g.lineCap = 'butt'; } g.lineCap = 'round'; }
  for (const f of roads) { const b = ROADS[f.c] >= 6.5; cesta(f, sirka(f) - (b ? 0.9 : 0.5), RC[f.c]); if (fine && f.c === 'track') line(f, 0.7, '#6d7a3a'); }
  if (fine) { g.lineCap = 'butt'; g.strokeStyle = '#d8d7cf'; g.lineWidth = 0.16; for (const f of roads) { const w = sirka(f); if (w < 6.5) continue; g.setLineDash(w > 9 ? [6, 12] : [3, 6]); g.stroke(stred(f)); } g.setLineDash([]); g.lineCap = 'round'; }
  each('landuse', (f) => { if (f.t === 3 && (f.c === 'dlazba' || f.c === 'piesok')) fill(f, f.c === 'piesok' ? '#d9c48f' : '#a58d79', '#000000'); }); // dlažba areálov prekryje cestičky z mapy
  each('landuse', (f) => { if (f.c === 'povrch') { if (f.w) line(f, f.w, f.farba, f.maska); else { fill(f, f.farba, f.maska); if (f.kamen && fine) { g.fillStyle = kamene(g); g.fill(pathOf(f), 'evenodd'); } } } });
  each('landuse', (f) => { if (f.t === 3 && f.c === 'cistina') fill(f, '#5d7a2f', '#ff0000'); }); // vyrúbaná plocha v lese
  each('building', (f) => { if (f.t === 3) { const p = pathOf(f); g.strokeStyle = '#7f7a68'; g.lineWidth = 1.6; g.stroke(p); g.fillStyle = '#6b675c'; g.fill(p); m.fillStyle = m.strokeStyle = '#000000'; m.lineWidth = 2.4; m.stroke(p); m.fill(p); } });
  const vl = ihr && ihr.filter((q) => q.vl); if (vl && vl.length) malujIhriska(g, m, vl, k); // pridané v editore prekryje pôdorysy domov, ktoré tam boli
}

/** kamenný zához: vzorka 25 × 25 m */
let KAM = null; export function kamenVzor() {
  if (!KAM) { const q = document.createElement('canvas'); q.width = q.height = 512; const c = q.getContext('2d'); let s = 9; const n = () => (s = s * 16807 % 2147483647) / 2147483647; for (let i = 0; i < 3400; i++) { const x = n() * 512, y = n() * 512, r = 4 + n() * n() * 11, v = 100 + n() * 58 | 0, h = n() * 3; for (const a of [0, -512, 512]) for (const b of [0, -512, 512]) { c.fillStyle = 'rgba(30,29,27,.5)'; c.beginPath(); c.ellipse(x + a + 1, y + b + 1.4, r, r * 0.75, h, 0, 7); c.fill(); c.fillStyle = `rgb(${v},${v - 2},${v - 8})`; c.beginPath(); c.ellipse(x + a, y + b, r * 0.9, r * 0.66, h, 0, 7); c.fill(); } } KAM = q; }
  return KAM;
}
function kamene(g) { const p = g.createPattern(kamenVzor(), 'repeat'); p.setTransform(new DOMMatrix().scale(25 / 512)); return p;
}

/** smer oráčiny podľa najdlhšej hranice poľa */
export function uholPola(f) { if (f.an !== undefined) return f.an; const r = f.r[0]; let best = 0, an = 0; for (let i = 2; i < r.length; i += 2) { const dx = r[i] - r[i - 2], dz = r[i + 1] - r[i - 1], l = dx * dx + dz * dz; if (l > best) { best = l; an = Math.atan2(dz, dx); } } return (f.an = Math.round(an / 0.2618) * 0.2618); }
function pasPola(f) { if (f.pp) return f.pp; const ca = Math.cos(f.an), sa = Math.sin(f.an); let u0 = 1e9, u1 = -1e9, v0 = 1e9, v1 = -1e9; for (let i = 0, r = f.r[0]; i < r.length; i += 2) { const u = r[i] * ca + r[i + 1] * sa, v = -r[i] * sa + r[i + 1] * ca; u0 = Math.min(u0, u); u1 = Math.max(u1, u); v0 = Math.min(v0, v); v1 = Math.max(v1, v); } return (f.pp = { x: u0, z: v0, h: hash2(f.id, 7), id: f.pl, L: u1 - u0, W: v1 - v0, ca, sa, u0, u1, v0, v1 }); }
/** pásy plodín v pootočenej mriežke, ktoré zasahujú do štvorca; vždy rovnaké pre to isté miesto */
export function pasy(f, ox, oz, C) {
  if (f.pl !== undefined) return [pasPola(f)]; // skutočné pole má jednu plodinu
  const SM = (f.mi = f.mi || miesto(f.r[0][0], f.r[0][1])) === 'juh' ? JUH : SEVER, an = uholPola(f), ca = Math.cos(an), sa = Math.sin(an), L = 430, W = 88, o = []; let u0 = 1e9, u1 = -1e9, v0 = 1e9, v1 = -1e9; for (const [x, z] of [[ox, oz], [ox + C, oz], [ox, oz + C], [ox + C, oz + C]]) { const u = x * ca + z * sa, v = -x * sa + z * ca; u0 = Math.min(u0, u); u1 = Math.max(u1, u); v0 = Math.min(v0, v); v1 = Math.max(v1, v); }
  for (let b = Math.floor(v0 / W); b * W < v1; b++) { const sh = (hash2(b, 7) % 300); for (let a = Math.floor((u0 - sh) / L); a * L + sh < u1; a++) { const h = hash2(a, b); o.push({ x: a * L + sh, z: b * W, h, id: SM[h % SM.length], L, W, ca, sa, u0, u1, v0, v1 }); } } return o;
}

/** roľa: odtiene pôdy, riadky, koľajnice po traktore, súvrate na koncoch a trávnaté medze */
export function fields(g, m, f, ox, oz, C, fine, rola) {
  const par = f.pl !== undefined, p = pathOf(f); let P = pasy(f, ox, oz, C); if (!P.length) return; const { ca, sa } = P[0]; if (par) { rola = null; const q = { ...P[0] }, U = [], V = []; for (const [x, z] of [[ox, oz], [ox + C, oz], [ox, oz + C], [ox + C, oz + C]]) { U.push(x * ca + z * sa); V.push(-x * sa + z * ca); } q.u0 = Math.max(q.u0, Math.min(...U)); q.u1 = Math.min(q.u1, Math.max(...U)); q.v0 = Math.max(q.v0, Math.min(...V)); q.v1 = Math.min(q.v1, Math.max(...V)); if (q.u1 <= q.u0 || q.v1 <= q.v0) return; P = [q]; }
  g.save(); g.clip(p, 'evenodd'); m.save(); m.clip(p, 'evenodd'); if (rola) { g.clip(rola.p, 'evenodd'); m.clip(rola.p, 'evenodd'); } m.fillStyle = '#000000'; m.fill(p, 'evenodd'); g.transform(ca, sa, -sa, ca, 0, 0); m.transform(ca, sa, -sa, ca, 0, 0);
  for (const { x, z, h, id, L, W, u0, u1, v0, v1 } of P) {
    if (id < 0) { g.fillStyle = '#5d7a2f'; g.fillRect(x, z, L + 0.3, W + 0.3); m.fillStyle = '#ff0000'; m.fillRect(x, z, L + 0.3, W + 0.3); continue; }
    const K = CROPS[id], e0 = Math.max(x, u0), e1 = Math.min(x + L, u1), f0 = Math.max(z, v0 - 2), f1 = Math.min(z + W, v1 + 2); g.fillStyle = K[0]; g.fillRect(x, z, L + 0.3, W + 0.3);
    if (K[1]) { m.fillStyle = `rgb(${64 + id * 8},0,0)`; m.fillRect(x + 1, z + 1.6, L - 2, W - 1.6); }
    const medza = () => { if (par) return; g.fillStyle = '#5d7a2f'; g.fillRect(e0, z, e1 - e0, 1.6); g.fillRect(x, f0, 1, f1 - f0); m.fillStyle = '#ff0000'; m.fillRect(e0, z, e1 - e0, 1.6); m.fillRect(x, f0, 1, f1 - f0); }; if (e1 <= e0) continue; if (!fine) { medza(); if (par && K[1] && C < 300) { const a = Math.max(e0, x + 9), b = Math.min(e1, x + L - 9); g.fillStyle = 'rgba(70,54,28,.42)'; for (let q = z + 13; q < z + W; q += 24) if (q > f0 - 3 && q < f1) for (const o of [0, 1.9]) g.fillRect(a, q + o, Math.max(0, b - a), 0.6); } continue; } // koľajnice po traktore vidno aj z diaľky, pole preto nemá na hrane štvorca zlom
    const hr = K[1] === 0 || K[3] === 0.75, st = hr ? 0.9 : 0.6, s0 = x + 9, s1 = x + L - 9, a0 = Math.max(e0, s0), a1 = Math.min(e1, s1); // riadky, na koncoch poľa naprieč (súvrať)
    g.fillStyle = K[1] === 0 ? 'rgba(24,16,8,.34)' : hr ? 'rgba(48,36,16,.36)' : 'rgba(40,34,14,.15)'; for (let q = z + 1.6; q < z + W; q += st) if (q > f0 && q < f1) g.fillRect(a0, q, Math.max(0, a1 - a0), st * 0.45);
    if (K[1] === 0) { g.fillStyle = 'rgba(190,160,120,.13)'; for (let q = z + 2.05; q < z + W; q += st) if (q > f0 && q < f1) g.fillRect(a0, q, Math.max(0, a1 - a0), st * 0.3); g.fillStyle = 'rgba(20,14,8,.18)'; for (let q = z + 1.6; q < z + W; q += 9) if (q > f0 - 1 && q < f1) g.fillRect(a0, q, Math.max(0, a1 - a0), 0.7); }
    g.fillStyle = 'rgba(36,28,12,.22)'; for (const [a, b] of [[x, s0], [s1, x + L]]) for (let q = Math.max(a, e0 - 1); q < Math.min(b, e1); q += st) g.fillRect(q, f0, st * 0.45, f1 - f0);
    if (K[1]) { g.fillStyle = 'rgba(70,54,28,.5)'; for (let q = z + 13; q < z + W; q += 24) for (const o of [0, 1.9]) g.fillRect(a0, q + o, Math.max(0, a1 - a0), 0.5); }
    medza();
  }
  g.restore(); m.restore(); if (par) { g.strokeStyle = '#5d7a2f'; m.strokeStyle = '#ff0000'; g.lineWidth = m.lineWidth = 1.8; g.stroke(p); m.stroke(p); } // medza po skutočnom obryse
}
