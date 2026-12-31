// Psychiatrická nemocnica Philippa Pinela v Pezinku, Malacká cesta 63 (areál bývalých antimónových baní v časti Cajla): dva päťposchodové pavilóny s átriom, liečebná časť, spojovacie chodby, vstup s vrátnicou, starý dom pod lesom, kaplnka a hospodárske budovy.
// Pôdorysy, výšky a výška terénu sú z laserového merania (© ÚGKK SR, CC BY 4.0), farby striech z leteckej snímky z roku 2017 (© GKÚ Bratislava, NLC, CC BY 4.0), poloha a účel budov z © prispievatelia OpenStreetMap (ODbL).
// Odhad: farba stien, rozdelenie okien, dvere, podjazd pod spojovacou chodbou a vzhľad kaplnky. Na budovách nie je žiadny nápis ani znak nemocnice.
// Spoločné osi: stred 48.3163, 17.2530, u = pozdĺž pavilónov na východ, v = na juh, natočenie 9,69°. Výšky sú v metroch nad morom.
import * as THREE from 'three';
import { Stavbar as Builder } from '../../build.js';
import { Mur } from '../stanice/spolocne.js';

const A = 9.6925 * Math.PI / 180, CA = Math.cos(A), SA = Math.sin(A), KX = 74111, KZ = 111200, OK = 0x33444f, RAM = 0xe9e7df, SI = 0xa9adab, SO = 0x8b8780, PL = 0xb9bab6, BIE = 0xdcd8cb, PIE = 0xd3c5a4, TEH = 0xb4532f, HN = 0x6d4a3a, SKLO = 0x4c626c;
const P = (u, v) => [Math.round((17.253 + (u * CA - v * SA) / KX) * 1e7), Math.round((48.3163 - (u * SA + v * CA) / KZ) * 1e7)];
const kv = (b, x0, x1, y0, y1, z0, z1, c) => b.box((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2, x1 - x0, y1 - y0, z1 - z0, c);
/** zvislý obdĺžnik na stene: i = 0 západ, 1 východ, 2 sever, 3 juh; a, c = rozsah pozdĺž steny */
const na = (b, r, i, a, c, y0, y1, col, d = 0.07) => { const x = i ? r[1] + d : r[0] - d, z = i === 2 ? r[2] - d : r[3] + d; if (i === 0) b.quad([x, y0, a], [x, y0, c], [x, y1, c], [x, y1, a], col); else if (i === 1) b.quad([x, y0, c], [x, y0, a], [x, y1, a], [x, y1, c], col); else if (i === 2) b.quad([c, y0, z], [a, y0, z], [a, y1, z], [c, y1, z], col); else b.quad([a, y0, z], [c, y0, z], [c, y1, z], [a, y1, z], col); };
/** poschodia okien na stene i od výšky y po strechu h; vynechá úseky von = [[od, do]] */
function okna(b, r, i, y, h, von = []) {
  const [a, c] = i < 2 ? [r[2], r[3]] : [r[0], r[1]], p = Math.max(1, Math.round((h - y) / 3.4)), vp = (h - y - 0.3) / p, n = Math.max(1, Math.round((c - a) / 3.6)), k = (c - a) / n;
  for (let j = 0; j < p; j++) for (let s = 0; s < n; s++) { const q = a + s * k + 0.45, t = a + (s + 1) * k - 0.45, d = y + j * vp + 0.95, e = d + Math.min(1.75, vp - 1.4); if (von.some((w) => t > w[0] && q < w[1])) continue; na(b, r, i, q - 0.1, t + 0.1, d - 0.1, e + 0.1, RAM, 0.05); na(b, r, i, q, (q + t) / 2 - 0.05, d, e, OK, 0.09); na(b, r, i, (q + t) / 2 + 0.05, t, d, e, OK, 0.09); }
}
/** kváder s plochou strechou a atikou, s = steny s oknami { číslo steny: vynechané úseky } */
function blok(b, r, g, h, s = { 0: [], 1: [], 2: [], 3: [] }, c = BIE) {
  const [x0, x1, z0, z1] = r; kv(b, x0, x1, g - 4, h - 0.05, z0, z1, c); kv(b, x0 - 0.06, x1 + 0.06, g - 4, g + 0.55, z0 - 0.06, z1 + 0.06, SO); kv(b, x0 + 0.3, x1 - 0.3, h - 0.1, h + 0.02, z0 + 0.3, z1 - 0.3, PL);
  for (const [a, e, p, q] of [[x0 - 0.1, x1 + 0.1, z0 - 0.1, z0 + 0.3], [x0 - 0.1, x1 + 0.1, z1 - 0.3, z1 + 0.1], [x0 - 0.1, x0 + 0.3, z0 + 0.3, z1 - 0.3], [x1 - 0.3, x1 + 0.1, z0 + 0.3, z1 - 0.3]]) kv(b, a, e, h - 0.35, h + 0.3, p, q, SI);
  for (const i of Object.keys(s)) okna(b, r, +i, g + 0.3, h - 0.3, s[i]);
}
/** pavilón s átriom: štyri krídla okolo dvora d */
function pavilon(b, r, d, g, h) {
  const [x0, x1, z0, z1] = r, [a, c, e, f] = d; blok(b, [x0, x1, z0, e], g, h, { 0: [], 1: [], 2: [], 3: [[x0, a], [c, x1]] }); blok(b, [x0, x1, f, z1], g, h, { 0: [], 1: [], 2: [[x0, a], [c, x1]], 3: [] }); blok(b, [x0, a, e, f], g, h, { 0: [], 1: [] }); blok(b, [c, x1, e, f], g, h, { 0: [], 1: [] });
}
/** dom so sedlovou strechou, hrebeň pozdĺž z (alebo x, keď je X); g = zem, o = odkvap, h = hrebeň */
function sedlo(b, r, g, o, h, X, c, f, s = [0, 1, 2, 3]) {
  const [x0, x1, z0, z1] = r, p = 0.5, m = X ? (z0 + z1) / 2 : (x0 + x1) / 2, V = X ? (t, q, y) => [t, y, q] : (t, q, y) => [q, y, t], [a, e] = X ? [x0, x1] : [z0, z1], [l, n] = X ? [z0, z1] : [x0, x1], Q = (A0, B0, C0, D0, k) => (X ? b.quad(A0, B0, C0, D0, k) : b.quad(D0, C0, B0, A0, k)), d = p * (h - o) / (m - l);
  kv(b, x0, x1, g - 4, o, z0, z1, c); kv(b, x0 - 0.06, x1 + 0.06, g - 4, g + 0.5, z0 - 0.06, z1 + 0.06, SO);
  Q(V(a - p, l - p, o - d), V(a - p, m, h), V(e + p, m, h), V(e + p, l - p, o - d), f); Q(V(a - p, m, h), V(a - p, n + p, o - d), V(e + p, n + p, o - d), V(e + p, m, h), f);
  for (const [t, k] of [[a, 0], [e, 1]]) { const T = [V(t, l, o), V(t, n, o), V(t, m, h - 0.05)]; if (k === (X ? 1 : 0)) T.reverse(); b.tri(...T, c); }
  for (const i of s) okna(b, r, i, g + 0.3, o);
}
const dvere = (q, r, i, m, g, w = 2.4) => { na(q.b, r, i, m - w / 2 - 0.12, m + w / 2 + 0.12, g, g + 2.6, RAM, 0.1); na(q.b, r, i, m - w / 2, m - 0.04, g + 0.05, g + 2.45, SKLO, 0.14); na(q.b, r, i, m + 0.04, m + w / 2, g + 0.05, g + 2.45, SKLO, 0.14); const x = i === 0 ? r[0] - 1 : i === 1 ? r[1] + 1 : m, z = i === 2 ? r[2] - 1 : i === 3 ? r[3] + 1 : m; q.b.box(x, g + 2.85, z, i < 2 ? 2 : w + 1.4, 0.16, i < 2 ? w + 1.4 : 2, SI).box(x, g - 0.55, z, i < 2 ? 2 : w + 1, 1.2, i < 2 ? w + 1 : 2, SO); q.svetla.push([x, g + 2.72, z, 1, 0.3]); };

// skupina: [názov časti, zem, stred u, v, budovy na rovnanie zeme a prekážky, stredy domov z mapy, model(q)]; poschodia len pre popis
const CASTI = [
  ['pavilón A', 211.9, [-136, 13, -160, -112, -10, 36], [[-160, -112, -10, 36], [-124, -102, -63, -53]], [[-136, 13]], (q) => { const g = 211.9; pavilon(q.b, [-160, -112, -10, 36], [-147, -125, 8, 20], g, 229.3); for (const [x, z] of [[-139, 3], [-137, 25]]) kv(q.b, x - 5, x + 5, 229, 231.6, z - 2.4, z + 2.4, BIE); dvere(q, [-160, -112, -10, 36], 1, 13, g); blok(q.b, [-124, -102, -63, -53], g, 217.4, { 0: [], 1: [], 3: [] }); }, 5],
  ['liečebná časť', 211.4, [-70, -80, -95, -43, -115, -50], [[-95, -43, -112, -50], [-43, 67, -65, -56]], [[-69, -80], [-52, -27], [12, -60]], (q) => {
    const { b } = q, g = 211.4; pavilon(b, [-95, -43, -112, -50], [-77, -55, -85, -70], g, 219); kv(b, -86, -53, 218.9, 222.7, -115, -92, BIE); kv(b, -86, -53, g - 4, 219, -115, -112, BIE); kv(b, -86.1, -52.9, 222.7, 223, -115.1, -91.9, SI); okna(b, [-86, -53, -115, -92], 2, 219.2, 222.6);
    // spojovacia chodba k druhému pavilónu ide ponad cestu na stĺpoch, dlhá chodba k vstupu klesá s terénom
    blok(b, [-57, -47, -50, -46], g, 218.9, { 0: [], 1: [] }); blok(b, [-57, -47, -33, -5], 210.4, 218.9, { 0: [], 1: [] }); kv(b, -57, -47, 214.8, 218.85, -46, -33, BIE); kv(b, -57.1, -46.9, 218.6, 219.2, -46, -33, SI); for (const i of [0, 1]) okna(b, [-57, -47, -46, -33], i, 215.1, 218.6);
    for (let i = 0; i < 6; i++) { const x0 = -43 + i * 110 / 6, x1 = x0 + 110 / 6, z = 211 - i * 0.24, h = 215.1 - i * 0.29; kv(b, x0, x1, z - 4, h, -65, -56, BIE); kv(b, x0 - 0.02, x1 + 0.02, h, h + 0.25, -65.2, -55.8, PL); okna(b, [x0, x1, -65, -56], 3, z + 0.3, h); }
  }, 2],
  ['ambulancie a vstup', 209.3, [135, -62, 67, 206, -97, -54], [[67, 107, -72, -54], [72, 89, -90, -72], [107, 172, -70, -54], [172, 198, -76, -54], [198, 206, -66, -54]], [[85, -68], [150, -62], [188, -65], [189, -55]], (q) => {
    const { b } = q, g = 209.3; blok(b, [67, 107, -72, -54], g, 216.6, { 0: [[-66, -54]], 3: [] }); blok(b, [76, 89, -90, -72], 212.8, 217.6, { 0: [], 1: [] }); blok(b, [72, 76, -80, -72], 212.8, 217.6, { 0: [], 2: [] }); blok(b, [81, 88, -97, -90], 212.9, 218.8, { 1: [], 2: [] }); kv(b, 82, 86, 218.8, 220.4, -96, -92, SI);
    blok(b, [107, 172, -70, -54], g, 216.5, { 2: [], 3: [] }); blok(b, [172, 198, -76, -54], 208.8, 213.2, { 1: [[-66, -54]], 2: [], 3: [[180, 192]] }); blok(b, [198, 206, -66, -54], 208.7, 213.2, { 1: [], 2: [] }); dvere(q, [172, 198, -76, -54], 3, 186, 208.8, 4.2); dvere(q, [67, 107, -72, -54], 3, 96, g);
  }, 2],
  ['pavilón B', 209.6, [-35, 18, -59, -11, -5, 41], [[-59, -11, -5, 41]], [[-35, 18], [-52, 74]], (q) => { const g = 209.6; pavilon(q.b, [-59, -11, -5, 41], [-46, -24, 13, 25], g, 225.6); for (const [x, z] of [[-31, 6], [-33, 31]]) kv(q.b, x - 5, x + 5, 225.4, 228.2, z - 2.4, z + 2.4, BIE); dvere(q, [-59, -11, -5, 41], 1, 32, 209); }, 5],
  ['kaplnka', 209.9, [-53, 75, -61, -45, 71, 79], [[-61, -45, 71, 79]], [[-53, 75]], (q) => { const { b } = q, g = 209.9; sedlo(b, [-60.5, -45.5, 71.4, 78.6], g, 213.9, 216.6, 1, 0xe6e1d4, HN, [2, 3]); dvere(q, [-60.5, -45.5, 71.4, 78.6], 0, 75, g, 1.8); b.box(-60.4, 217.2, 75, 0.1, 1.5, 0.1, 0x4a4038).box(-60.4, 217.45, 75, 0.1, 0.1, 0.8, 0x4a4038); }, 1],
  ['kliniky pri parku', 207.9, [104, 36, 48, 163, 16, 58], [[48, 63, 18, 58], [84, 162, 17, 31], [152, 163, 31, 54]], [[56, 38], [120, 24], [156, 47]], (q) => {
    const { b } = q; sedlo(b, [48.4, 62.6, 18.4, 57.6], 208.3, 218, 220.4, 0, PIE, TEH); dvere(q, [48.4, 62.6, 18.4, 57.6], 1, 38, 208.3); blok(b, [84, 156, 17, 31], 207.4, 218.9, { 0: [], 1: [], 2: [], 3: [] }); kv(b, 104, 112, 218.8, 221.4, 20, 24, BIE); blok(b, [156, 162, 16, 40], 206.9, 212.1, { 1: [], 2: [] }); blok(b, [152, 163, 40, 54], 206.7, 213.9); dvere(q, [84, 156, 17, 31], 2, 120, 207.4);
  }, 3],
  ['kuchyňa a sklady', 207.6, [128, 124, 82, 174, 93, 158], [[91, 133, 93, 133], [157, 174, 102, 145], [84, 118, 144, 156]], [[112, 113], [165, 123], [101, 151]], (q) => {
    const { b } = q; blok(b, [91, 133, 93, 133], 208.6, 213.7); kv(b, 106, 126, 213.6, 216.6, 97, 123, BIE); kv(b, 105.8, 126.2, 216.6, 216.85, 96.8, 123.2, SI); okna(b, [106, 126, 97, 123], 0, 213.8, 216.4); okna(b, [106, 126, 97, 123], 1, 213.8, 216.4); blok(b, [157, 174, 102, 145], 206.6, 211.2); blok(b, [84, 118, 145, 155], 207.8, 214.8, { 2: [], 3: [] }, 0xc9c6bb); dvere(q, [91, 133, 93, 133], 1, 113, 208.2, 3);
  }, 2],
  ['ubytovňa', 206.9, [138, 185.5, 124, 152, 173, 198], [[124, 152, 173, 198]], [[138, 186]], (q) => { blok(q.b, [124, 152, 173, 198], 206.9, 222.9); kv(q.b, 134, 142, 222.8, 225, 182, 187, BIE); dvere(q, [124, 152, 173, 198], 2, 138, 206.9); }, 5],
];
const areal = CASTI.map(([n, nm, [u, v, a, c, e, f], L, S, model, podlazia]) => {
  const os = ([x0, x1, z0, z1]) => [x0 - u, x1 - u, z0 - v, z1 - v];
  return { nazov: 'Psychiatrická nemocnica Philippa Pinela, ' + n, druh: 'nemocnica', p: P(u, v), os: [CA, SA], podlazia, nm, zem: 0, stred: [0, 0], obrys: [[a - u, e - v], [c - u, e - v], [c - u, f - v], [a - u, f - v]], casti: L.map(os), skryte: S.map(([x, z]) => [x - u, z - v]),
    postav() { const q = { G: new THREE.Group(), b: new Builder(), o: new Mur(1.1), t: new Mur(0.62), svetla: [], lampy: [] }; model(q); return presun(q, u, nm, v); } };
});
/** modely sú písané v spoločných osiach a v metroch nad morom, sem sa posunú k vlastnému stredu */
function presun(q, u, y, v) { const d = [u, y, v], { p } = q.b; for (let i = 0; i < p.length; i++) p[i] -= d[i % 3]; q.svetla = q.svetla.map(([a, h, c, ...k]) => [a - u, h - y, c - v, ...k]); return q; }

// starý dom pod lesom stojí šikmo: vlastné osi, stred u = 7, v = 136, o 15° viac
const STARY = (() => {
  const B = A + 15.1 * Math.PI / 180, nm = 209.8;
  return { nazov: 'Psychiatrická nemocnica Philippa Pinela, starý dom', druh: 'nemocnica', p: P(-4, 126), os: [Math.cos(B), Math.sin(B)], podlazia: 3, nm, zem: 0, stred: [0, 0], obrys: [[-41, -12], [69, -12], [69, 12], [-41, 12]], casti: [[-41, 41, -11, 11], [41, 69, -4, 10]], skryte: [[0, 0], [10, 0], [50, 3]],
    postav() { const q = { G: new THREE.Group(), b: new Builder(), o: new Mur(1.1), t: new Mur(0.62), svetla: [], lampy: [] }, { b } = q; sedlo(b, [-41, 41, -10.5, 10.5], 0, 9.6, 15, 1, PIE, HN); sedlo(b, [41, 68, -3.5, 9.5], 0, 8.4, 11.8, 1, PIE, HN, [1, 2, 3]); sedlo(b, [-3, 7, -12.5, 0], 0, 10.4, 13.6, 0, PIE, HN, [2]); dvere(q, [-3, 7, -12.5, 0], 2, 2, 0); return q; } };
})();
export const PSYCHIATRIA = [...areal, STARY];
