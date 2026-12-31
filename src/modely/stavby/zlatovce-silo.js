// Obilné silo a výrobňa krmív v Zlatovciach: betónové silo s valcovými bunkami a strojovňou, stará miešareň s červenou strechou, nová miešareň, príjem obilia nad dvomi koľajami vlečky, sušička, dve plechové silá, sklady a krytý dopravník.
// Polohy, pôdorysy a výšky sú z laserového merania (© ÚGKK SR, CC BY 4.0), farby striech z leteckej snímky (© GKÚ Bratislava, NLC, CC BY 4.0), nahradené domy z mapy (© prispievatelia OpenStreetMap, ODbL). Meranie: tools/kostoly/okno.py zlat 48.8985 18.0118 450 350.
// Odhad: farby a okná stien, brány, spodok sila, stojky mostov, počet buniek. V hre nie je logo firmy.
import { kv, valec, naStene, novy } from './svit-areal.js';

const PI = Math.PI, A = -11.9 * PI / 180, CA = Math.cos(A), SA = Math.sin(A), KX = 73180, KZ = 111200, NM = 208.1;
const P = (u, v) => [Math.round((18.0123259 + (u * CA - v * SA) / KX) * 1e7), Math.round((48.8995474 - (u * SA + v * CA) / KZ) * 1e7)];
const OK = 0x2b363d, SI = 0xb9bfc0, SI2 = 0x858d90, TM = 0x474d50, BET = 0xc9c3b4, BET2 = 0xb0aa9c, PL = 0xc3cbcd, HR = 0x9a6b4c, CER = 0xb0503f, OMI = 0xd6cbb4, PLE = 0x8fa3ab;

/** hala s n sedlovými loďami; z = hrebene idú pozdĺž osi v (inak pozdĺž u), y0 = odkvap, y1 = hrebeň, otv = steny, ktoré sú otvorené pre koľaj (0 západ, 1 východ) */
export function lode(q, [x0, x1, z0, z1], n, z, y0, y1, st, fs, otv) {
  const { b } = q, L = z ? x1 - x0 : z1 - z0, k = L / n, V = z ? (t, s, y) => [x0 + t, y, s] : (t, s, y) => [s, y, z0 + t], [a, c] = z ? [z0, z1] : [x0, x1], Q = (p, r, s, t, f) => z ? b.quad(p, r, s, t, f) : b.quad(t, s, r, p, f), T = (p, r, s, f) => z ? b.tri(p, r, s, f) : b.tri(s, r, p, f);
  if (!otv) kv(b, x0, x1, -3, y0, z0, z1, st);
  for (let i = 0; i < n; i++) { const f = Array.isArray(fs) ? fs[i % fs.length] : fs, l = i * k, r = l + k, m = l + k / 2, e = 0.25;
    Q(V(l, c + e, y0), V(m, c + e, y1), V(m, a - e, y1), V(l, a - e, y0), f); Q(V(m, c + e, y1), V(r, c + e, y0), V(r, a - e, y0), V(m, a - e, y1), f); T(V(l, c, y0), V(r, c, y0), V(m, c, y1), st); T(V(r, a, y0), V(l, a, y0), V(m, a, y1), st); }
  if (otv) for (const [t, u] of otv) kv(b, x0, x1, -3, y0, t, u, st);
}
/** brány a pás okien na stene */
export function stena(q, k, i, h, brany) { const { b, svetla } = q, [a, e] = i < 2 ? [k[2], k[3]] : [k[0], k[1]], L = e - a; if (h > 5) naStene(b, k, i, a + 1, e - 1, h - 1.7, h - 0.7, OK); for (let j = 0; j < brany; j++) { const m = a + L * (j + 0.5) / brany; naStene(b, k, i, m - 2, m + 2, -0.2, 4, SI2, 0.12); if (j % 2 === 0) svetla.push(i < 2 ? [i ? k[1] + 0.4 : k[0] - 0.4, 4.6, m, 0.4, 0.8] : [m, 4.6, i === 2 ? k[2] - 0.4 : k[3] + 0.4, 0.8, 0.4]); } }
/** rad okien po poschodiach */
export const okna = (b, k, i, y0, p, vp, m) => { const [a, e] = i < 2 ? [k[2], k[3]] : [k[0], k[1]], s = (e - a) / m; for (let j = 0; j < p; j++) for (let t = 0; t < m; t++) naStene(b, k, i, a + (t + 0.22) * s, a + (t + 0.78) * s, y0 + j * vp + 1.1, y0 + j * vp + vp - 0.9, OK); };
/** krytý dopravník z A do C so spodkom o 2,4 m nižšie; stojky len tam, kde nie sú koľaje */
export function most(b, a, c, w, f, st = []) {
  const dx = c[0] - a[0], dz = c[2] - a[2], L = Math.hypot(dx, dz), nx = -dz / L * w, nz = dx / L * w, V = (p, s, h) => [p[0] + nx * s, p[1] + h, p[2] + nz * s];
  b.quad(V(a, -1, 0), V(a, 1, 0), V(c, 1, 0), V(c, -1, 0), SI); b.quad(V(a, 1, -2.4), V(a, -1, -2.4), V(c, -1, -2.4), V(c, 1, -2.4), TM); b.quad(V(a, 1, -2.4), V(c, 1, -2.4), V(c, 1, 0), V(a, 1, 0), f); b.quad(V(c, -1, -2.4), V(a, -1, -2.4), V(a, -1, 0), V(c, -1, 0), f);
  b.quad(V(a, -1, -2.4), V(a, 1, -2.4), V(a, 1, 0), V(a, -1, 0), f); b.quad(V(c, 1, -2.4), V(c, -1, -2.4), V(c, -1, 0), V(c, 1, 0), f);
  for (const t of st) for (const s of [-0.85, 0.85]) b.rod([a[0] + dx * t + nx * s, -1, a[2] + dz * t + nz * s], [a[0] + dx * t + nx * s, a[1] + (c[1] - a[1]) * t - 2.3, a[2] + dz * t + nz * s], 0.2, SI2, 5);
}
/** plechové silo s kužeľom */
export const plech = (b, x, z, r, h, f) => { valec(b, x, z, -2, h - 1.8, r, r, f, 20); valec(b, x, z, h - 1.8, h, r + 0.1, 0.5, SI, 20, true); for (let i = 1; i < 5; i++) valec(b, x, z, h * 0.18 * i, h * 0.18 * i + 0.15, r + 0.06, r + 0.06, SI2, 20); };

function silo(q) { // 9 buniek v rade, medzi nimi rovná stena; v strede je tretí rad schovaný
  const { b, svetla, lampy } = q, r = 3.35, k = 6.0, H = 48; kv(b, -29, 28, -3, H - 0.4, -7.2, 6.7, BET);
  for (let i = 0; i < 9; i++) for (const z of [-6.45, 5.95]) valec(b, -26 + i * k, z, -3, H - 0.4, r, r, i % 2 ? BET : 0xc4beae, 14);
  valec(b, -28.4, -0.25, -3, H - 0.4, 3.3, 3.3, BET, 14); for (let i = 0; i < 9; i++) for (const z of [-6.45, 5.95]) valec(b, -26 + i * k, z, H - 0.4, H, r + 0.15, r + 0.15, 0xdfe2e0, 14, true); kv(b, -29.6, 28, H - 0.4, H + 0.05, -7.2, 6.7, 0xdfe2e0);
  const x0 = 17.5, x1 = 31.2; kv(b, 24, x1, -3, H, -9.8, 9.3, OMI); kv(b, 21, 30.4, H, 50.4, -10.8, -5.5, OMI); kv(b, 20.8, 30.6, 50.4, 50.7, -11, -5.3, SI2); kv(b, x0, 30.6, H, 55.6, -5.5, 6.2, OMI); kv(b, x0 - 0.3, 30.9, 55.6, 56, -5.8, 6.5, SI2);
  const V = [24, x1, -9.8, 9.3]; for (let j = 0; j < 11; j++) for (const [a, c] of [[-6.6, -4.2], [3.6, 6]]) naStene(b, V, 1, a, c, 3 + j * 4, 5 + j * 4, OK); naStene(b, V, 1, -1.2, 1, 1, H - 2, 0x9fb0b2, 0.08); // schodisko s presklením
  const S = [x0, 30.6, -5.5, 6.2]; for (const i of [0, 1, 2, 3]) okna(b, S, i, 48.6, 2, 3.4, i < 2 ? 3 : 4);
  for (const [a, c] of [[-29, -9.4], [17, -9.4], [-29, 8.9], [17, 8.9]]) b.rod([a, H, c], [a, H + 1.1, c], 0.05, TM, 4); for (const z of [-9.4, 8.9]) b.rod([-29, H + 1.1, z], [17, H + 1.1, z], 0.05, TM, 4); b.rod([-29, H + 1.1, -9.4], [-29, H + 1.1, 8.9], 0.05, TM, 4);
  for (const [x, z] of [[20, -3], [28, 4]]) b.rod([x, 56, z], [x, 61, z], 0.07, TM, 4); lampy.push([24, 57, 0], [-29, H + 1.4, 0]); svetla.push([31.7, 4, 0, 0.4, 1.2]);
}
function stara(q) { // stará miešareň: manzardová červená strecha a nadstavba
  const { b } = q, K = [47.2, 84.8, -44, -28.4], h = 23.2; kv(b, 47.2, 84.8, -3, h, -44, -28.4, OMI); for (const i of [2, 3]) okna(b, K, i, 0.6, 6, 3.7, 9); for (const i of [0, 1]) okna(b, K, i, 0.6, 6, 3.7, 3);
  const a = [46.4, 85.6, -44.8, -27.6], c = [51, 81, -41.2, -31.2], y = 30; kv(b, ...a.slice(0, 2), h, h + 0.35, ...a.slice(2), SI2); const g = h + 0.35;
  b.quad([a[0], g, a[3]], [a[1], g, a[3]], [c[1], y, c[3]], [c[0], y, c[3]], CER); b.quad([a[1], g, a[2]], [a[0], g, a[2]], [c[0], y, c[2]], [c[1], y, c[2]], CER); b.quad([a[0], g, a[2]], [a[0], g, a[3]], [c[0], y, c[3]], [c[0], y, c[2]], CER); b.quad([a[1], g, a[3]], [a[1], g, a[2]], [c[1], y, c[2]], [c[1], y, c[3]], CER); b.quad([c[0], y, c[3]], [c[1], y, c[3]], [c[1], y, c[2]], [c[0], y, c[2]], 0xc7c0ba);
  kv(b, 59.5, 71, y - 0.5, 33.4, -39, -32.6, OMI); kv(b, 59.1, 71.4, 33.4, 33.8, -39.4, -32.2, CER); naStene(b, [59.5, 71, -39, -32.6], 3, 60.5, 70, 31, 32.6, OK); kv(b, 48, 84, -3, 5.2, -47.6, -44, PL); kv(b, 47.8, 84.2, 5.2, 5.4, -47.8, -44, SI2); q.svetla.push([66, 4.4, -28, 0.8, 0.4]); q.lampy.push([65, 35, -36]);
}
function nova(q) { // nová miešareň, zásobníky vedľa nej a dopravník do sila
  const { b, svetla } = q, K = [5.6, 25, -44.6, -28.4]; kv(b, 5.6, 25, -3, 21.6, -44.6, -28.4, PLE); kv(b, 5.3, 25.3, 21.6, 22, -44.9, -28.1, HR); for (const [i, m] of [[0, 3], [2, 4], [3, 4]]) okna(b, K, i, 11, 2, 4.6, m); kv(b, 25, 31.6, -3, 9.6, -48, -29.4, PL); kv(b, 24.8, 31.8, 9.6, 9.8, -48.2, -29.2, HR);
  for (const x of [3.6, 8, 12.4]) { valec(b, x, -53.4, 3, 18.4, 2, 2, SI, 14); valec(b, x, -53.4, 18.4, 19.2, 2, 0.4, SI2, 14, true); valec(b, x, -48.4, 3, 18.4, 2, 2, PL, 14); valec(b, x, -48.4, 18.4, 19.2, 2, 0.4, SI2, 14, true); for (const s of [-1.5, 1.5]) b.box(x + s, 0.5, -53.4, 0.35, 6, 0.35, TM); } kv(b, 1.4, 14.6, 2.6, 3.1, -55.6, -46.2, BET2);
  most(b, [22.7, 25.6, -28.4], [22.7, 25.9, -9.8], 1.9, PLE); svetla.push([15, 4.4, -28, 0.8, 0.4]);
}
function prijem(q) { // príjem obilia: obe koľaje vlečky vedú cez halu
  const { b, svetla } = q, k = [-8, 31.8, -28.1, -10.2]; lode(q, k, 1, false, 10, 11.4, PLE, 0x7f9299, [[-28.1, -27.8], [-15.6, -10.2]]); for (const x of [-8, 31.6]) kv(b, x, x + 0.2, 6.4, 10, -27.8, -15.6, PLE); b.quad([-8, 10, -10.2], [-8, 10, -28.1], [31.8, 10, -28.1], [31.8, 10, -10.2], TM);
  for (const x of [2, 12, 22]) { svetla.push([x, 9.7, -22.2, 1.4, 0.4]); kv(b, x - 2.4, x + 2.4, 0.02, 0.08, -26.1, -18.2, 0x55595a); } // rošty, cez ktoré sa sype zrno
}
const HALY = [ // [u0, u1, v0, v1], lode, hrebene pozdĺž v, odkvap, hrebeň, stena, strecha, [stena, brán]…
  [[-31.6, 5.8, -86.6, -60.4], 2, 0, 5, 7, PL, 0xb4c0c4, [0, 1], [1, 1]], [[-31.6, 1, -60.4, -43.2], 1, 0, 7, 8.6, PL, HR, [0, 1]], [[-37.4, 5.2, -43.2, -27.9], 1, 0, 5.2, 7.8, PLE, 0x8c9ea4, [0, 1]], [[7.4, 22, -74.6, -60.8], 1, 0, 3.6, 4.6, BET, 0xb9bcb6, [1, 1]],
  [[-112.8, -47.8, -102.8, -42], 5, 1, 5.2, 7.2, PL, 0xb2bfc4, [1, 3], [2, 3]], [[-112.8, -86.8, -42, -29.2], 2, 1, 5.2, 7.2, PL, 0xb2bfc4, [3, 2]], [[-111, -62.4, -7, 39.8], 4, 1, 6.6, 8.6, BET2, [0x94684f, 0x8a9490, 0x9aa19c, 0x8b8c80], [3, 2], [1, 1]], [[-177.5, -124.8, -6, 41], 3, 1, 6.6, 8.4, PL, 0xe3e8e8, [1, 2], [3, 2]],
  [[-22, 33.2, 10.8, 31], 1, 0, 9.4, 12, PLE, 0x9fb0b4, [3, 3], [1, 1]], [[-30, -20.6, 40.2, 54.2], 1, 1, 5, 6.4, PL, 0x8d989a, [0, 1]], [[80.6, 92.4, -14, 3.6], 2, 0, 6.8, 8.2, PL, 0x9db0b8, [1, 1]], [[88, 127.6, -41.4, -29], 1, 0, 4.6, 6.6, OMI, 0xdadfdd, [2, 3]],
];
function okolie(q) {
  const { b, lampy } = q; for (const [k, n, z, y0, y1, st, f, ...S] of HALY) { lode(q, k, n, z, y0, y1, st, f); for (const [i, m] of S) stena(q, k, i, y0, m); }
  // sušička: dve veže, výťah, dva modré zásobníky a krytý dopravník od sila a od starej miešarne
  kv(b, 70.4, 76.4, -3, 23, -6.6, 6.6, PL); kv(b, 69.6, 77.4, -3, 25.6, 7.4, 14, 0xa9b4b8); for (let y = 4; y < 22; y += 3) { naStene(b, [70.4, 76.4, -6.6, 6.6], 1, -6, 6, y, y + 0.5, SI2); naStene(b, [69.6, 77.4, 7.4, 14], 3, 70, 77, y, y + 0.5, SI2); } kv(b, 76.4, 79.8, -3, 31.6, -2.4, 2.4, SI2); valec(b, 80, 8.6, -2, 11, 2, 2, 0x3a669c, 14); valec(b, 80, 8.6, 11, 12, 2, 0.4, SI2, 14, true);
  most(b, [31.2, 12.6, -11.8], [67.4, 12.6, -11.8], 1.6, PL, [0.25, 0.55, 0.85]); most(b, [31.2, 12.8, -1.9], [48, 12.8, -1.9], 1.5, PL, [0.4, 0.95]); most(b, [67.4, 10.4, -28.4], [67.4, 10.4, 14.4], 1.6, PL, [0.42, 0.7, 0.95]);
  // dve plechové silá s výťahom, malý zásobník s výsypkou pre autá
  plech(b, 2.6, 40, 3.9, 22.4, PL); plech(b, 11.6, 40, 3.9, 22.4, PL); kv(b, 5.6, 8.6, -2, 31.6, 35, 38.4, SI2); most(b, [7.1, 12, 31], [7.1, 14, 35], 1, PL); kv(b, -20.6, -12, 5, 17.4, 40.4, 47.6, PL); for (const x of [-20, -12.6]) for (const z of [41, 47]) b.box(x, 1.5, z, 0.4, 8, 0.4, TM); most(b, [-13.6, 12.4, 31], [-13.6, 12.4, 40.4], 1, PL);
  valec(b, -58, -10, 4, 13.2, 2, 2, PL, 14); valec(b, -58, -10, 13.2, 14, 2, 0.4, SI2, 14, true); for (const s of [-1.4, 1.4]) for (const t of [-1.4, 1.4]) b.box(-58 + s, 1, -10 + t, 0.3, 7, 0.3, TM);
  for (const [x, z] of [[-42, -20], [-45, 20], [40, 20], [56, 0], [100, -10], [-118, -60]]) { b.rod([x, -1, z], [x, 8, z], 0.09, TM, 5); lampy.push([x, 8, z]); }
}
export const ZLATOVCE_SILO = {
  nazov: 'Obilné silo a výrobňa krmív Zlatovce', druh: 'obilné silo', p: P(0, 0), os: [CA, SA], podlazia: 1, nm: NM, zem: 0, dominanta: 7000, stred: [0, 0], obrys: [[-179, -104], [128, -104], [128, 56], [-179, 56]],
  skryte: [[-14, -73], [-60, -72], [-100, -60], [-34, -5.6], [-86, 16], [-58.6, -1.3], [-8, 45], [8, 45], [66, -36], [6, 21], [73, 10], [87, -4], [-3, -36], [14, -67], [108, -35], [-149, 18], [0, 0]],
  casti: [...HALY.map((h) => h[0]), [-31.8, 31.4, -10.2, 9.7], [46.4, 85.6, -47.8, -28], [1.4, 31.8, -55.6, -28.1], [69.4, 82, -6.6, 14], [-1.4, 15.6, 35, 44], [-20.6, -12, 40.4, 47.6]], stropy: [[-8, 31.8, -28.1, -10.2, 10]],
  postav() { const q = novy(); silo(q); q.b.valce.length = 0; /* bunky sila nie sú komíny, červené svetlá na ne nepatria */ stara(q); nova(q); prijem(q); okolie(q); return q; },
};
