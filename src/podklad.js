// Vlastná kreslená mapa z dlaždíc OpenStreetMap (schéma OpenMapTiles): malá a veľká mapa v hre aj ukážka v administrácii.
// Dlaždica sa nakreslí raz do plátna, nad priblížením 14 sa kreslí výrez podrobnej dlaždice, preto je ostrá aj zblízka.
import { VectorTile } from '@mapbox/vector-tile';
import Pbf from 'pbf';
import { mapaDlazdica } from './zdroj.js';

const N = 512, PIS = '"Segoe UI", system-ui, sans-serif', V = new Map(), dych = () => new Promise((q) => setTimeout(q));
const KRYT = { wood: '#add19e', grass: '#d3eab8', farmland: '#eef0d5', wetland: '#cfe5d8', rock: '#e3ddd4', sand: '#f5e9c6', ice: '#e4f0f5' }, VYUZ = { residential: '#e4e0dc', industrial: '#ebdbe8', commercial: '#f2dad9', retail: '#ffd6d1', railway: '#e6d9e4', cemetery: '#aacbaf', quarry: '#c9c5c4', school: '#fdf9d8', university: '#fdf9d8', kindergarten: '#fdf9d8', college: '#fdf9d8', hospital: '#fdeee8', stadium: '#c9ecc4', pitch: '#aae0cb', playground: '#d5f5d0', military: '#f3e0dc', garages: '#dfddce', zoo: '#d9efc8' };
const CESTA = { motorway: ['#e892a2', '#c0506a', 7], trunk: ['#f9b29c', '#c57254', 6.4], primary: ['#fcd6a4', '#b98a45', 6], secondary: ['#f7fabf', '#a5a860', 5.4], tertiary: ['#ffffff', '#a9a9a9', 4.8], minor: ['#ffffff', '#c1bdb8', 3.6], busway: ['#ffffff', '#c1bdb8', 3.4], service: ['#ffffff', '#cdc9c4', 2.1], raceway: ['#ffffff', '#cdc9c4', 2.4] }, OBEC = { city: [6, 22, '700'], town: [8, 17, '700'], village: [11, 14, '600'], suburb: [12, 13, '600'], quarter: [13, 12, '400'], neighbourhood: [14, 12, '400'], hamlet: [13, 12, '400'], isolated_dwelling: [15, 11, '400'], island: [13, 12, '400'] };

/** rozbalené vrstvy dlaždice: útvary s vlastnosťami a obdĺžnikom, aby výrez nemusel kresliť všetko */
async function vrstvy(z, x, y) {
  const k = z + '/' + x + '/' + y; let p = V.get(k); if (p) { V.delete(k); V.set(k, p); return p; }
  p = (async () => { const r = await mapaDlazdica(z, x, y, 1); if (!r) return null; const t = new VectorTile(new Pbf(await r.arrayBuffer())), o = {}; for (const n of ['landcover', 'landuse', 'park', 'water', 'waterway', 'aeroway', 'building', 'transportation', 'boundary', 'place', 'water_name', 'transportation_name', 'mountain_peak', 'housenumber']) { const l = t.layers[n]; if (!l) continue; const a = o[n] = [], m = 1 / l.extent; for (let i = 0; i < l.length; i++) { const f = l.feature(i), g = f.loadGeometry(); let x0 = 9, x1 = -9, y0 = 9, y1 = -9; for (const q of g) for (const b of q) { b.x *= m; b.y *= m; if (b.x < x0) x0 = b.x; if (b.x > x1) x1 = b.x; if (b.y < y0) y0 = b.y; if (b.y > y1) y1 = b.y; } a.push({ t: f.type, p: f.properties, g, x0, x1, y0, y1 }); } } return o; })();
  V.set(k, p); p.then((d) => { if (!d) V.delete(k); }, () => V.delete(k)); if (V.size > 24) V.delete(V.keys().next().value); return p;
}

/** nakreslí dlaždicu z/x/y do plátna, bez = bez nápisov; null = vlastné údaje tu nie sú */
export async function podklad(z, x, y, bez) {
  const d = Math.max(0, z - 14), L = await vrstvy(z - d, x >> d, y >> d); if (!L) return null; await dych();
  const c = document.createElement('canvas'); c.width = c.height = N; const g = c.getContext('2d'), k = 2 ** d, S = N * k, ox = (x - ((x >> d) << d)) * N, oy = (y - ((y >> d) << d)) * N, r = 0.04, X0 = (ox - N * r) / S, X1 = (ox + N * (1 + r)) / S, Y0 = (oy - N * r) / S, Y1 = (oy + N * (1 + r)) / S, je = (n) => (L[n] || []).filter((f) => f.x1 >= X0 && f.x0 <= X1 && f.y1 >= Y0 && f.y0 <= Y1);
  const ces = (f, kon) => { for (const q of f.g) { g.moveTo(q[0].x * S - ox, q[0].y * S - oy); for (let i = 1; i < q.length; i++) g.lineTo(q[i].x * S - ox, q[i].y * S - oy); if (kon) g.closePath(); } }, vypln = (F, col) => { if (!F.length) return; g.fillStyle = col; g.beginPath(); for (const f of F) ces(f, 1); g.fill('evenodd'); }, ciara = (F, col, w, dash = []) => { if (!F.length) return; g.strokeStyle = col; g.lineWidth = w; g.setLineDash(dash); g.beginPath(); for (const f of F) ces(f); g.stroke(); g.setLineDash([]); };
  const podla = (F, T, kl) => { const M = new Map(); for (const f of F) { const col = T[kl(f)]; if (col && f.t === 3) (M.get(col) || M.set(col, []).get(col)).push(f); } for (const [col, A] of M) for (const f of A) vypln([f], col); };
  g.fillStyle = '#f2efe9'; g.fillRect(0, 0, N, N); g.lineJoin = g.lineCap = 'round'; const s = z <= 14 ? Math.max(0.28, 0.62 ** (14 - z)) : 1.65 ** (z - 14);
  podla(je('landuse').filter((f) => f.p.class === 'residential'), VYUZ, (f) => f.p.class); podla(je('landcover'), KRYT, (f) => f.p.class); podla(je('landuse').filter((f) => f.p.class !== 'residential'), VYUZ, (f) => f.p.class);
  if (z >= 9) ciara(je('waterway').filter((f) => z > 11 || f.p.class === 'river'), '#aad3df', Math.max(1.2, 2.4 * s)); vypln(je('water').filter((f) => f.p.brunnel !== 'tunnel'), '#aad3df');
  if (z >= 13) { const B = je('building'); vypln(B, '#d9d0c9'); if (z >= 15) { g.strokeStyle = '#b9a99c'; g.lineWidth = 1.2; g.beginPath(); for (const f of B) ces(f, 1); g.stroke(); } }
  for (const f of je('aeroway')) if (f.t === 2) ciara([f], '#bbbbcc', (f.p.class === 'runway' ? 9 : 3) * s);
  const C = je('transportation').filter((f) => f.t === 2), po = (n) => C.filter((f) => f.p.class === n);
  if (z >= 13) { ciara(po('track'), '#ab8f52', Math.max(1.2, 1.1 * s), [6 * s, 3 * s]); ciara(po('path'), '#e07a6c', Math.max(1, 0.8 * s), [3 * s, 3 * s]); }
  const R = Object.keys(CESTA).reverse().filter((n) => z >= ({ motorway: 5, trunk: 6, primary: 8, secondary: 9, tertiary: 11, minor: 12, busway: 13, service: 14, raceway: 13 })[n]); for (const vr of [1, 0]) for (const n of R) { const [a, b, w] = CESTA[n], W = Math.max(z < 11 ? 1.6 : 2, w * s); ciara(po(n), vr ? b : a, vr ? W + Math.min(2.6, 1.2 + s * 0.4) : W); }
  const Z = C.filter((f) => f.p.class === 'rail' || f.p.class === 'transit'); ciara(Z, '#6b6b6b', Math.max(1.4, Math.min(5, 1.6 * s))); if (z >= 15) ciara(Z, '#ffffff', Math.min(2.6, 0.8 * s), [7 * s, 7 * s]);
  ciara(je('boundary').filter((f) => f.p.admin_level === 2 && f.p.maritime !== 1), '#a06ab0', z > 10 ? 3.4 : 2.4, [14, 5, 3, 5]); if (z >= 8) ciara(je('boundary').filter((f) => f.p.admin_level === 4), '#c7a7d0', 1.8, [9, 6]);
  if (bez) return c;
  // nápisy: patria dlaždici, v ktorej leží ich bod, a posunú sa tak, aby ich okraj neodrezal
  const M = [], text = (t, px, py, v, h, col, font = '600') => { if (!t || px < 0 || px >= N || py < 0 || py >= N) return; g.font = `${font} ${v}px ${PIS}`; const w = g.measureText(t).width; if (w > N - 8) return; px = Math.max(w / 2 + 4, Math.min(N - w / 2 - 4, px)); py = Math.max(v * 0.7, Math.min(N - v * 0.7, py)); if (M.some((q) => Math.abs(q[0] - px) < (q[2] + w) / 2 + 6 && Math.abs(q[1] - py) < (q[3] + v) / 2 + 4)) return; M.push([px, py, w, v]); g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineWidth = 4; g.strokeStyle = h; g.strokeText(t, px, py); g.fillStyle = col; g.fillText(t, px, py); }, meno = (p) => p['name:sk'] || p.name || p['name:latin'] || '', bod = (f) => [f.g[0][0].x * S - ox, f.g[0][0].y * S - oy], B = 'rgba(255,255,255,.88)';
  for (const f of je('place').filter((q) => OBEC[q.p.class] && z >= OBEC[q.p.class][0]).sort((a, b) => (a.p.rank || 99) - (b.p.rank || 99))) { const q = OBEC[f.p.class], b = bod(f); text(meno(f.p), b[0], b[1], Math.round(q[1] * Math.min(1.6, 1 + 0.12 * Math.max(0, z - q[0])) * 1.25), B, '#30302e', q[2]); }
  for (const f of je('water_name')) { const q = f.g[0][Math.floor(f.g[0].length / 2)]; text(meno(f.p), q.x * S - ox, q.y * S - oy, 17, B, '#3a7ea1', 'italic 400'); }
  if (z >= 13) for (const f of je('mountain_peak')) { const b = bod(f); if (!meno(f.p) || b[0] < 0 || b[0] >= N || b[1] < 0 || b[1] >= N) continue; g.fillStyle = '#a0522d'; g.beginPath(); g.moveTo(b[0], b[1] - 6); g.lineTo(b[0] + 6, b[1] + 5); g.lineTo(b[0] - 6, b[1] + 5); g.fill(); text(meno(f.p) + (f.p.ele ? ` ${Math.round(f.p.ele)} m` : ''), b[0], b[1] + 18, 15, B, '#7a3e1e', '400'); }
  if (z >= 15) for (const f of je('transportation_name')) { const G = f.g[0]; let m = 0, a = null, q = null; for (let i = 1; i < G.length; i++) { const l = Math.hypot(G[i].x - G[i - 1].x, G[i].y - G[i - 1].y); if (l > m) { m = l; a = G[i - 1]; q = G[i]; } } if (!a) continue; const px = (a.x + q.x) / 2 * S - ox, py = (a.y + q.y) / 2 * S - oy, t = meno(f.p); g.font = `400 16px ${PIS}`; if (!t || px < 0 || px >= N || py < 0 || py >= N || g.measureText(t).width > m * S || M.some((w) => Math.hypot(w[0] - px, w[1] - py) < 70)) continue; let u = Math.atan2(q.y - a.y, q.x - a.x); if (Math.abs(u) > Math.PI / 2) u += Math.PI; M.push([px, py, 90, 16]); g.save(); g.translate(px, py); g.rotate(u); g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineWidth = 4; g.strokeStyle = B; g.strokeText(t, 0, 0); g.fillStyle = '#4a4a48'; g.fillText(t, 0, 0); g.restore(); }
  if (z >= 17) for (const f of je('housenumber')) { const b = bod(f); text(String(f.p.housenumber || ''), b[0], b[1], 15, 'rgba(255,255,255,.6)', '#6a625a', '400'); }
  return c;
}

/** Rad na kreslenie: najnovšie žiadosti najprv, tri naraz. este() = dlaždicu ešte vidno; hot(plátno) alebo hot(null), keď tu vlastné údaje nie sú; zahod() keď už netreba. */
const RAD = []; let bezi = 0;
export function ziadaj(z, x, y, este, hot, zahod, bez) { RAD.push([z, x, y, este, hot, zahod, bez]); dalsi(); }
function dalsi() { while (bezi < 3 && RAD.length) { const [z, x, y, este, hot, zahod, bez] = RAD.pop(); if (!este()) { zahod(); continue; } bezi++; podklad(z, x, y, bez).catch(() => null).then((c) => { bezi--; hot(c); dalsi(); }); } }
