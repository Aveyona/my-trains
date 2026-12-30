// Doplní do assets/siet nástupištia, ktoré v OpenStreetMap chýbajú alebo sú skrátené, podľa leteckej snímky: node tools/nastupistia-foto.mjs
// Spúšťa sa po tools/perony.py (ten pridané nástupištia zmaže), potom node tools/zastavenia.mjs a zvýšiť `uprava` v assets/siet/index.json. Dá sa opakovať. Koľaje nemení.
// Zdroj polohy: Ortofotomozaika SR 2017-2019 © GKÚ Bratislava, NLC (CC BY 4.0). Výrez ukáže tools/letecke.py.
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
const A = new URL('../assets/siet/', import.meta.url), js = (f) => JSON.parse(readFileSync(new URL(f, A))), I = js('index.json'), KRAJ = 1.67, KROK = 6;
// [stanica, koľaj, na ktorú stranu [východ, sever], začiatok a koniec v metroch na východ a sever od bodu, šírka, bod od [lon, lat], prístrešok]
const Z = [
  ['Báhoň', 0, [-1, 2], [-160, -85], [62, 33], 3, [17.45079, 48.30578], 1], ['Báhoň', 0, [1, -2], [-160, -85], [62, 33], 2.6, [17.45079, 48.30578], 1],
  ['Klčovany', 3317, [-1, 0], [-27, 100], [-13, 42], 2, [17.51196, 48.4518], 0],
  ['Buková', 3313, [1, -1], [8, 15], [33, 58], 2, [17.45082, 48.55174], 0], // koniec je odhad, na snímke splýva so štrkom
  ['Nižný Skálnik', 16232, [1, 0], [-1, 5], [9, -31], 2.8, [19.96759, 48.4531], 0],
  ['Toporec', 17264, [-1, 1], [26, 25], [-34, -24], 2.2, [20.50876, 49.24605], 1],
  ['Harmanec jaskyňa', 13173, [-1, -1], [-4, -2], [43, -40], 2.2, [19.03393, 48.82284], 0], // medzi prvou a druhou koľajou
];
const S = readdirSync(A).filter((f) => f.endsWith('.json') && f !== 'index.json').map((f) => { const d = js(f); return [f, d, JSON.stringify(d.pl)]; }), ms = new Set();
for (const [m, kol, str, a, b, w, [lon, lat], pr] of Z) {
  const st = I.st.findIndex((q) => q[0] === m), KX = 111412.88 * Math.cos(lat * Math.PI / 180) - 93.5 * Math.cos(3 * lat * Math.PI / 180), KY = 111132.95 - 559.85 * Math.cos(2 * lat * Math.PI / 180);
  const cesta = (e) => { const o = []; let x = 0, y = 0; for (let k = 0; k < e.p.length; k += 2) { x += e.p[k]; y += e.p[k + 1]; o.push([(x / 1e7 - lon) * KX, (y / 1e7 - lat) * KY]); } return o; };
  /** najbližší bod trate a smer v ňom */
  const pri = (P, q) => { let n = null, s = 0; for (let k = 1; k < P.length; k++) { const [u, v] = [P[k - 1], P[k]], dx = v[0] - u[0], dy = v[1] - u[1], l = Math.hypot(dx, dy) || 1e-9, t = Math.max(0, Math.min(1, ((q[0] - u[0]) * dx + (q[1] - u[1]) * dy) / l / l)), x = u[0] + dx * t, y = u[1] + dy * t, d = Math.hypot(x - q[0], y - q[1]); if (!n || d < n.d) n = { d, s: s + l * t }; s += l; } return n; };
  const bod = (P, s) => { let z = 0; for (let k = 1; k < P.length; k++) { const l = Math.hypot(P[k][0] - P[k - 1][0], P[k][1] - P[k - 1][1]); if (s <= z + l || k === P.length - 1) { const t = (s - z) / (l || 1e-9), ux = (P[k][0] - P[k - 1][0]) / (l || 1e-9), uy = (P[k][1] - P[k - 1][1]) / (l || 1e-9); return [P[k - 1][0] + ux * l * t, P[k - 1][1] + uy * l * t, ux, uy]; } z += l; } };
  const stred = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; let naj = null; for (const [f, d] of S) d.e.forEach((e, q) => { if (kol && d.g + q !== kol) return; const P = cesta(e), n = pri(P, stred); if (n.d > 30) return; const [x, y] = bod(P, n.s), kam = x * str[0] + y * str[1]; if (!naj || kam > naj.kam) naj = { kam, f, d, P, e: d.g + q }; }); // bez čísla koľaje krajná na tej strane
  if (!naj) { console.log('koľaj sa nenašla', m); continue; } const { P, d } = naj, s0 = pri(P, a).s, s1 = pri(P, b).s, lo = Math.min(s0, s1), hi = Math.max(s0, s1), n = Math.max(2, Math.round((hi - lo) / KROK)), R = [];
  for (let k = 0; k <= n; k++) { const [x, y, ux, uy] = bod(P, lo + (hi - lo) * k / n); let nx = -uy, ny = ux, sm = 1; if (nx * str[0] + ny * str[1] < 0) { nx = -nx; ny = -ny; sm = -1; } const u = [x + nx * KRAJ, y + ny * KRAJ], v = [x + nx * (KRAJ + w), y + ny * (KRAJ + w)]; R.push(...(sm > 0 ? [v, u] : [u, v])); } // poradie ľavý, pravý okraj v smere hrany
  if (!ms.has(st)) { ms.add(st); for (const [, q] of S) q.pl = q.pl.filter((p) => p.s !== st); } const o = []; let x0 = 0, y0 = 0; for (const [x, y] of R) { const u = Math.round((lon + x / KX) * 1e7), v = Math.round((lat + y / KY) * 1e7); o.push(u - x0, v - y0); x0 = u; y0 = v; }
  d.pl.push({ s: st, p: o, z: 1, ...(pr ? { k: 1 } : {}) }); console.log(m, 'koľaj', naj.e, 'dĺžka', Math.round(hi - lo), 'm, súbor', naj.f);
}
for (const [f, d, pred] of S) { const t = JSON.stringify(d.pl); if (t !== pred) { const s = readFileSync(new URL(f, A), 'utf8'), i = s.search(/"pl": ?\[/), z = s.indexOf('[', i); let k = z, h = 0; do { if (s[k] === '[') h++; else if (s[k] === ']') h--; k++; } while (h); writeFileSync(new URL(f, A), s.slice(0, z) + t + s.slice(k)); /* ostatok súboru ostane do písmena rovnaký */ console.log('zapísané', f); } }
