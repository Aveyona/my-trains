// PREFA Kysak, výrobňa betónových mostných nosníkov pri stanici Kysak: výrobná hala, cez ktorú prechádza vlečka, armovňa, miešačka so silami na cement, zásobník štrku, sklad nosníkov pod portálovými žeriavmi, kotolňa a správna budova.
// Pôdorysy a výšky sú z laserového merania (© ÚGKK SR, CC BY 4.0) a leteckej snímky z roku 2019 (© GKÚ Bratislava, NLC, CC BY 4.0), merania vypíše tools/kysak-areal.py. Komín vysoký 63 m kreslí src/priemysel.js.
// Odhad: farby a okná stien, brány, vnútro haly, spodok miešačky, presná poloha žeriavov a nosníkov (na dvore sa stále hýbu). V hre nie je logo firmy.
// Osi: u = naprieč halami (východ), v = pozdĺž hál (juh), stred 48.8520, 21.2258, otočenie 15,75°, y = 0 dvor (244,1 m n. m.).
import * as THREE from 'three';
import { Stavbar as Builder } from '../../build.js';
import { Mur } from '../stanice/spolocne.js';

const PI = Math.PI, A = 15.75 * PI / 180, OK = 0x33454e, SKLO = 0x6f93a6, SI = 0xb9bfc0, SI2 = 0x858d90, TM = 0x474d50, BET = 0xb8b4a8, BET2 = 0xa19d92, STR = 0x7d8a8a, PANEL = 0xc9c6bb, HR = 0x837069, ZER = 0xe2dfd2, HRDZA = 0x8a5138;
const kv = (b, x0, x1, y0, y1, z0, z1, c) => b.box((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2, x1 - x0, y1 - y0, z1 - z0, c);
const valec = (b, x, z, y0, y1, r0, r1, c, n = 18, dno = false) => b.geo(new THREE.CylinderGeometry(r1, r0, y1 - y0, n, 1, !dno), c, new THREE.Matrix4().setPosition(x, (y0 + y1) / 2, z));
const T = 0.35, BRV = 5.4, BRS = 2.7; // hrúbka steny, výška a polovica šírky brány pre koľaj
/** pás na stene: i = 0 západ, 1 východ, 2 sever, 3 juh; a, c = rozsah pozdĺž steny */
const naStene = (b, [x0, x1, z0, z1], i, a, c, y0, y1, col, d = 0.07) => (i < 2 ? kv(b, i ? x1 : x0 - d, i ? x1 + d : x0, y0, y1, a, c, col) : kv(b, a, c, y0, y1, i === 2 ? z0 - d : z1, i === 2 ? z0 : z1 + d, col));
/** plná budova s plochou strechou a atikou */
function dom(b, q, h, c, s = STR) { const [x0, x1, z0, z1] = q; kv(b, x0, x1, -3, h - 0.3, z0, z1, c); kv(b, x0 - 0.15, x1 + 0.15, h - 0.3, h, z0 - 0.15, z1 + 0.15, s); }
/** dutá stena s bránou [od, do] pozdĺž osi x */
function stenaX(b, x0, x1, z, h, G, c) { let od = x0; for (const [m, v] of G) { if (m - BRS > od) kv(b, od, m - BRS, -3, h, z, z + T, c); kv(b, m - BRS, m + BRS, v, h, z, z + T, c); od = m + BRS; } if (x1 > od) kv(b, od, x1, -3, h, z, z + T, c); }
/** hala so stĺpmi, dvoma pásmi okien, sedlovou strechou a svetlíkom na hrebeni; sever a juh = brány, bez = strany bez okien, kde stojí iná budova [i, od, do] */
function hala(b, [x0, x1, z0, z1], h, hr, { sv, sever = [], juh = [], bez = [] }) {
  const m = (x0 + x1) / 2, okna = (i, a, c) => { const K = [[a, c]]; for (const [j, p, q] of bez) if (j === i) for (let k = K.length - 1; k >= 0; k--) { const [r, s] = K[k]; if (q <= r || p >= s) continue; K.splice(k, 1, ...[[r, p], [q, s]].filter(([e, f]) => f - e > 3)); } return K; };
  kv(b, x0, x0 + T, -3, h, z0, z1, PANEL); kv(b, x1 - T, x1, -3, h, z0, z1, PANEL); stenaX(b, x0 + T, x1 - T, z0, h, sever, PANEL); stenaX(b, x0 + T, x1 - T, z1 - T, h, juh, PANEL);
  for (const [i, a, c] of [[0, z0, z1], [1, z0, z1]]) for (const [p, q] of okna(i, a, c)) {
    const n = Math.max(1, Math.round((q - p) / 6)), k = (q - p) / n; for (let j = 0; j < n; j++) { naStene(b, [x0, x1, z0, z1], i, p + j * k + 0.5, p + (j + 1) * k - 0.5, 2.6, 5.2, OK); naStene(b, [x0, x1, z0, z1], i, p + j * k + 0.5, p + (j + 1) * k - 0.5, h - 5.4, h - 2.6, OK); } for (let j = 0; j <= n; j++) naStene(b, [x0, x1, z0, z1], i, Math.max(p, p + j * k - 0.25), Math.min(q, p + j * k + 0.25), -1, h - 0.4, BET, 0.16);
  }
  for (const i of [2, 3]) for (const [p, q] of okna(i, x0, x1)) naStene(b, [x0, x1, z0, z1], i, p + 1, q - 1, h - 4.6, h - 2, OK);
  for (const z of [z0 + 0.02, z1 - 0.02]) { const q = [[x0, h, z], [x1, h, z], [m, h + hr, z]]; if (z < z1 - 1) q.reverse(); b.tri(...q, PANEL); } const z2 = z0 - 0.4, z3 = z1 + 0.4;
  b.quad([x0 - 0.4, h, z3], [m, h + hr + 0.1, z3], [m, h + hr + 0.1, z2], [x0 - 0.4, h, z2], STR); b.quad([m, h + hr + 0.1, z3], [x1 + 0.4, h, z3], [x1 + 0.4, h, z2], [m, h + hr + 0.1, z2], STR); b.quad([x0, h - 0.05, z2], [x1, h - 0.05, z2], [x1, h - 0.05, z3], [x0, h - 0.05, z3], BET2); // spodok strechy vidno zo stroja, ktorý halou prechádza
  for (const [p, q, x, w] of sv) { const y = h + hr - 0.15; kv(b, x - w, x + w, y, y + 0.7, p, q, SI2); b.quad([x - w, y + 0.7, q], [x, y + 1.9, q], [x, y + 1.9, p], [x - w, y + 0.7, p], SKLO); b.quad([x, y + 1.9, q], [x + w, y + 0.7, q], [x + w, y + 0.7, p], [x, y + 1.9, p], SKLO); for (const [z, o] of [[p, 1], [q, 0]]) { const t = [[x - w, y + 0.7, z], [x + w, y + 0.7, z], [x, y + 1.9, z]]; if (o) t.reverse(); b.tri(...t, SI); } for (let z = p; z <= q; z += 3) for (const s of [-1, 1]) b.rod([x + s * w, y + 0.74, z], [x, y + 1.95, z], 0.06, SI, 4); }
}
/** portálový žeriav na koľajniciach, priehradový nosník ako na snímke; x0, x1 = nohy, z = stred, h = vrch */
function zeriav(b, x0, x1, z, h, pre = 0, mx = (x0 + x1) / 2) {
  const t = h - 1.9, a = x0 - pre, n = Math.round((x1 - a) / 2.2), k = (x1 - a) / n; for (const x of [x0, x1]) { for (const s of [-1, 1]) { b.rod([x, 0.7, z + s * 3.6], [x, t, z + s * 0.9], 0.2, ZER, 6); b.box(x, 0.45, z + s * 3.6, 0.55, 0.8, 1.7, TM); } b.rod([x, 0.95, z - 3.6], [x, 0.95, z + 3.6], 0.16, ZER, 5); b.rod([x, t * 0.55, z - 2.1], [x, t * 0.55, z + 2.1], 0.11, ZER, 5); }
  for (const s of [-0.9, 0.9]) { b.rod([a, t, z + s], [x1, t, z + s], 0.16, ZER, 5); b.rod([a, h, z + s], [x1, h, z + s], 0.13, ZER, 5); for (let i = 0; i < n; i++) b.rod([a + i * k, i % 2 ? h : t, z + s], [a + (i + 1) * k, i % 2 ? t : h, z + s], 0.07, ZER, 4); }
  for (let i = 0; i <= n; i += 2) b.rod([a + i * k, t, z - 0.9], [a + i * k, t, z + 0.9], 0.07, ZER, 4); b.box(mx, t - 0.35, z, 2.2, 0.8, 1.5, 0x5b6368); b.box(x0 + 1.5, t - 1.5, z + 1.7, 1.5, 1.9, 1.4, 0xe2e4e0); b.box(x0 + 1.5, t - 1.2, z + 1.7, 1.55, 0.7, 1.45, 0x22303a); for (const s of [-0.3, 0.3]) b.rod([mx + s, t - 0.7, z], [mx + s * 0.4, 4.6, z], 0.03, TM, 4); b.box(mx, 4.4, z, 0.6, 0.5, 0.35, 0xc99a22);
}
/** mostný nosník tvaru I ležiaci na dvoch podkladoch, pozdĺž osi z */
function nosnik(b, x, y, z0, z1, h, c) { kv(b, x - 0.33, x + 0.33, y, y + 0.24, z0, z1, c); kv(b, x - 0.1, x + 0.1, y + 0.24, y + h - 0.2, z0, z1, c); kv(b, x - 0.42, x + 0.42, y + h - 0.2, y + h, z0, z1, c); }
const SEDE = [0xc7c4b9, 0xbdb9ad, 0xcfccc2, 0xb3b0a5];

const BUDOVY = [ // [u0, u1, v0, v1]
  [-61, -26, -68, -16], [13.5, 34, -58, -27], [13.5, 29, 8, 32.5], [14.5, 25.5, 40.5, 49.5], [13.5, 31.5, 61, 93.5], [-79, -63, -141, -95], [-77, -66, -95, -83], [11, 22, 136, 146.5], [-17, -1, -67, -59.4], [4, 13, 100.5, 106],
];
const HALA = [-26, 6, -59, 52], PRIST = [-22, 3, 52, 65];

export const KYSAK_AREAL = {
  nazov: 'PREFA Kysak', druh: 'výrobňa betónových nosníkov', p: [Math.round(21.2258e7), Math.round(48.852e7)], os: [Math.cos(A), Math.sin(A)], podlazia: 1, nm: 244.1, zem: 0, dominanta: 3500, stred: [-10, 0], oblast: 1,
  obrys: [[-82, -150], [40, -152], [40, 0], [34, 100], [28, 150], [-13, 150], [-24, 110], [-60, 22], [-66, -80], [-82, -82]], casti: BUDOVY, stropy: [[...HALA, 18], [...PRIST, 5.3]],
  povrch: [{ pts: [[-62, -150], [39, -151], [39, 0], [33, 98], [-22, 108], [-58, 20], [-62, -80]], farba: '#b3afa3', maska: '#000000' }, { pts: [[-20, 108], [31, 98], [27, 134], [-13, 146]], farba: '#a19d90', maska: '#000000' }, { pts: [[-61, -118], [-51, -118], [-50, -97], [-62, -97]], farba: '#7a8a4a', maska: '#b00000' }],
  postav() {
    const b = new Builder(), svetla = [], lampy = [], q = { G: new THREE.Group(), b, o: new Mur(1.1), t: new Mur(0.62), svetla, lampy };
    // výrobná hala: koľaj vchádza od juhu cez prístavbu a vychádza na sklad nosníkov
    hala(b, HALA, 18.3, 0.9, { sv: [[-50, -12, -10, 2.2], [6, 45, -10, 2.2]], sever: [[-20.2, BRV]], juh: [[-17.5, 5.2]], bez: [[0, -59, -16], [2, -26, 6], [3, -22, 3]] });
    for (let z = -53; z < 50; z += 12) { for (const x of [HALA[0] + 0.7, HALA[1] - 0.7]) b.box(x, 8, z, 0.6, 18, 0.9, BET2); } for (const x of [HALA[0] + 1.2, HALA[1] - 1.2]) kv(b, x - 0.25, x + 0.25, 12.6, 13.4, HALA[2] + 0.5, HALA[3] - 0.5, BET2); // stĺpy a žeriavová dráha
    kv(b, HALA[0] + 1.2, HALA[1] - 1.2, 13.4, 14.6, -31, -29.6, 0xc99a22); kv(b, -7, -4.6, 14.6, 15.4, -31.4, -29.2, 0x5b6368); for (const x of [-6.2, -5.4]) b.rod([x, 13.4, -30.3], [-5.8, 4, -30.3], 0.04, TM, 4); // mostový žeriav
    for (const [x, a, c] of [[-11, -48, -10], [-7, -48, -10], [-1, -44, -6], [-11, 2, 40], [-7, 2, 40], [-1, 6, 44]]) { kv(b, x - 1.1, x - 0.8, 0, 1.5, a, c, HRDZA); kv(b, x + 0.8, x + 1.1, 0, 1.5, a, c, HRDZA); kv(b, x - 0.8, x + 0.8, 0, 1.15, a, c, BET); } // formy s čerstvým betónom
    { const [x0, x1, z0, z1] = PRIST, c = 0xa9705a; kv(b, x0, x0 + T, -3, 5.2, z0, z1, c); kv(b, x1 - T, x1, -3, 5.2, z0, z1, c); stenaX(b, x0 + T, x1 - T, z1 - T, 5.2, [[-17.4, 5.15]], c); kv(b, x0 - 0.2, x1 + 0.2, 5.2, 5.45, z0, z1 + 0.2, STR); naStene(b, PRIST, 3, -12, 1, 2, 3.4, OK); naStene(b, PRIST, 1, 54, 63, 2, 3.4, OK); }
    // armovňa (nižšia hala na západe) a za ňou otvorená žeriavová dráha
    hala(b, BUDOVY[0], 15.2, 0.7, { sv: [[-64, -20, -43, 2]], bez: [[1, -59, -16]] }); naStene(b, BUDOVY[0], 3, -48, -43, -0.2, 4.8, SI2, 0.12); naStene(b, BUDOVY[0], 2, -48, -43, -0.2, 4.8, SI2, 0.12);
    for (const [x, c] of [[-58, 26], [-28.3, -2]]) { for (let z = -10; z <= c; z += 6) b.box(x, 4.2, z, 0.5, 10.4, 0.7, BET2); kv(b, x - 0.3, x + 0.3, 9.4, 10.3, -16, c, BET); }
    // miešačka: tri silá na cement, veža a krytý dopravník od zásobníka štrku
    { const B = BUDOVY[8]; dom(b, [-9, -1, -67, -59.4], 12.8, 0xb9c0c1); dom(b, [-17, -9, -65, -59.4], 9.6, 0xaeb5b6); for (const [x, z] of [[-14.3, -67.6], [-10.9, -67.9], [-7.5, -68.2]]) { valec(b, x, z, 5.4, 17.6, 1.45, 1.45, 0xd3d6d3, 18); valec(b, x, z, 17.6, 19, 1.45, 0.4, SI, 18, true); valec(b, x, z, 3, 5.4, 0.35, 1.45, SI2, 18); for (const s of [-1, 1]) for (const t of [-1, 1]) b.rod([x + s * 1.1, -0.5, z + t * 1.1], [x + s * 1.1, 6, z + t * 1.1], 0.12, TM, 5); b.rod([x, 0.9, z - 1.75], [x, 18.4, z - 1.75], 0.07, SI2, 5); /* plniaca rúra */ }
      kv(b, -15.9, -5.9, 18.95, 19.1, -69.4, -66.4, SI2); naStene(b, B, 2, -8, -2, 7, 8.6, OK); kv(b, -9.6, -0.8, 4.4, 4.7, -72, -67, SI2); for (const x of [-9.3, -1.1]) b.rod([x, -0.5, -71.7], [x, 4.4, -71.7], 0.12, TM, 5); svetla.push([-5, 4.2, -69.5, 1, 0.4]);
      kv(b, -1, 34, 6.7, 9.4, -61.6, -59.2, 0x9fb0b6); kv(b, -1, 34, 9.4, 9.55, -61.8, -59, SI2); for (let x = 13; x < 34; x += 6.5) for (const z of [-61.3, -59.5]) b.rod([x, -0.5, z], [x, 6.7, z], 0.14, TM, 5); kv(b, 25, 33.5, 6.4, 8.8, -64, -61.6, HRDZA); for (const x of [25.4, 33]) b.rod([x, -0.5, -63.6], [x, 6.4, -63.6], 0.14, TM, 5);
    }
    // zásobník štrku: betónové steny, pred ním priehrady s kopami
    { const B = BUDOVY[1]; dom(b, B, 14, BET, 0xc4c9bd); for (const i of [0, 1]) for (let z = -54; z < -28; z += 5.2) naStene(b, B, i, z, z + 0.4, -1, 13.4, BET2, 0.25); naStene(b, B, 1, -55, -30, 11, 12.6, OK); for (const x of [13.7, 20.4, 27.1, 33.8]) kv(b, x - 0.2, x + 0.2, -0.5, 2.6, -27, -13, BET2); for (const [x, c] of [[17, 0xa9a398], [23.8, 0xc2ae84], [30.4, 0x8f8b84]]) b.geo(new THREE.SphereGeometry(1, 12, 6, 0, 2 * PI, 0, PI / 2), c, new THREE.Matrix4().makeScale(3, 2.4, 5.4).setPosition(x, -0.1, -21)); }
    // menšie budovy pri rieke, kotolňa s podnožou komína a ohrada na rúry
    dom(b, BUDOVY[2], 6.5, 0xcfcabb, 0xbabeb1); naStene(b, BUDOVY[2], 0, 10, 31, 3.6, 5.2, OK); naStene(b, BUDOVY[2], 1, 12, 16, 0, 4, SI2, 0.12); dom(b, BUDOVY[3], 4.8, 0xcfcabb, 0xbabeb1); naStene(b, BUDOVY[3], 0, 42, 45, 1.2, 2.6, OK); naStene(b, BUDOVY[3], 0, 46.5, 47.7, 0, 2.1, TM);
    { const B = BUDOVY[4], [x0, x1, z0, z1] = B, m = (x0 + x1) / 2; kv(b, x0, x1, -3, 8.9, z0, z1, 0xc3a48f); for (const z of [z0, z1]) { const t = [[x0, 8.9, z], [x1, 8.9, z], [m, 9.7, z]]; if (z === z0) t.reverse(); b.tri(...t, 0xc3a48f); } b.quad([x0 - 0.4, 8.85, z1 + 0.4], [m, 9.8, z1 + 0.4], [m, 9.8, z0 - 0.4], [x0 - 0.4, 8.85, z0 - 0.4], 0xa9b6ad); b.quad([m, 9.8, z1 + 0.4], [x1 + 0.4, 8.85, z1 + 0.4], [x1 + 0.4, 8.85, z0 - 0.4], [m, 9.8, z0 - 0.4], 0xa9b6ad); for (const i of [0, 1]) for (let z = 63; z < 91; z += 5.6) naStene(b, B, i, z, z + 3.8, 4, 7.6, OK); naStene(b, B, 3, 18, 22.5, -0.2, 4.4, SI2, 0.12); svetla.push([m, 4.9, z1 + 0.3, 0.8, 0.4]); }
    dom(b, BUDOVY[9], 2.4, 0xb07a63, 0xc8c5ba); for (const [x0, x1, z0, z1] of [[0, 27, 112, 112.4], [26.6, 27, 112, 132], [0, 27, 131.6, 132]]) kv(b, x0, x1, -1, 2, z0, z1, BET2); for (let i = 0; i < 12; i++) for (let j = 0; j < (i % 3 ? 2 : 1); j++) b.rod([1 + i * 1.05, 0.35 + j * 0.62, 122], [1 + i * 1.05, 0.35 + j * 0.62, 130], 0.31, HRDZA, 8); for (let i = 0; i < 8; i++) b.rod([15 + i * 1.2, 0.3, 123], [15 + i * 1.2, 0.3, 129.5], 0.28, 0x9a6a50, 8); dom(b, BUDOVY[7], 3.9, 0xd2cbb8, 0x565b5d); naStene(b, BUDOVY[7], 0, 138, 144, 1.2, 2.6, OK);
    // správna budova so sedlovou strechou
    for (const [B, h, r, n] of [[BUDOVY[5], 8.2, 2.1, 2], [BUDOVY[6], 5.2, 1.5, 1]]) { const [x0, x1, z0, z1] = B, m = (x0 + x1) / 2, c = 0xddd3bd; kv(b, x0, x1, -3, h, z0, z1, c); for (const z of [z0, z1]) { const t = [[x0, h, z], [x1, h, z], [m, h + r, z]]; if (z === z0) t.reverse(); b.tri(...t, c); } b.quad([x0 - 0.5, h - 0.1, z1 + 0.4], [m, h + r + 0.05, z1 + 0.4], [m, h + r + 0.05, z0 - 0.4], [x0 - 0.5, h - 0.1, z0 - 0.4], HR); b.quad([m, h + r + 0.05, z1 + 0.4], [x1 + 0.5, h - 0.1, z1 + 0.4], [x1 + 0.5, h - 0.1, z0 - 0.4], [m, h + r + 0.05, z0 - 0.4], HR);
      for (const i of [0, 1]) for (let e = 0; e < n; e++) for (let z = z0 + 1.6; z < z1 - 2; z += 3.4) naStene(b, B, i, z, z + 1.8, 1.3 + e * 3.6, 2.9 + e * 3.6, OK); } naStene(b, BUDOVY[5], 1, -119.2, -117.6, -0.1, 2.3, TM, 0.1); kv(b, -63, -61.4, 2.6, 2.8, -120.4, -116.4, SI2); svetla.push([-62.6, 2.5, -118.4, 0.5, 1]);
    // sklad: dva veľké žeriavy nad oboma koľajami vlečky a dva menšie pri rieke
    zeriav(b, -32, 12.5, -117, 13, 6, 0); zeriav(b, -32, 12.5, -138, 13, 6, -8); zeriav(b, 15.5, 38, -84, 11.6, 0, 30); zeriav(b, 15.5, 38, -141, 11.2, 0, 24); for (const x of [-32, 12.5, 15.5, 38]) { kv(b, x - 0.45, x + 0.45, -0.3, 0.04, -148, -76, BET2); kv(b, x - 0.05, x + 0.05, 0.04, 0.16, -148, -76, 0x6d625a); }
    const N = (x, z0, z1, h, i, p = 0.25) => { nosnik(b, x, p, z0, z1, h, SEDE[Math.abs(i) % 4]); if (p < 0.5) for (const z of [z0 + 1.2, z1 - 1.2]) b.box(x, 0.1, z, 1.1, 0.3, 0.3, 0x7a6248); };
    for (let i = 0; i < 17; i++) { N(-15.6 + i * 1.15, -112, -91, 1.1, i); if (i % 3) N(-15.6 + i * 1.15, -136, -121, 0.9, i + 1); if (i % 4) N(-15.6 + i * 1.15, -88.5, -78, 0.8, i + 2); } for (let i = 0; i < 12; i++) if (i % 5) N(-15.6 + i * 1.15, -112, -93, 1, i + 1, 1.5); // v dvoch vrstvách
    for (let i = 0; i < 6; i++) N(19 + i * 1.7, -134, -92, 2, i); // dodatočne predpäté nosníky dlhé 42 metrov
    for (const [x, z] of [[-29, -90], [-26, -90], [-29, -94], [-26, -94], [-29, -98], [-26, -126], [-29, -126], [-29, -130]]) { kv(b, x - 1.1, x + 1.1, 0, 0.2, z - 1.4, z + 1.4, BET); kv(b, x - 1.1, x + 1.1, 1.7, 1.9, z - 1.4, z + 1.4, BET); for (const s of [-1, 1]) kv(b, x + s * 1.1 - 0.1, x + s * 1.1 + 0.1, 0.2, 1.7, z - 1.4, z + 1.4, BET2); } // rámové priepusty
    for (let i = 0; i < 7; i++) for (let j = 0; j < 3; j++) kv(b, -56 + i * 3.2, -53.4 + i * 3.2, 0.05 + j * 0.25, 0.25 + j * 0.25, -142, -139.6, SEDE[(i + j) % 4]); // cestné panely
    // oplotenie pozdĺž cesty k stanici a lampy
    { const P = [[-60, 24], [-50, 48], [-37, 78], [-25, 108], [-18, 130]]; for (let i = 1; i < P.length; i++) { const [a, c] = [P[i - 1], P[i]], n = Math.round(Math.hypot(c[0] - a[0], c[1] - a[1]) / 3); b.quad([a[0], 0, a[1]], [c[0], 0, c[1]], [c[0], 2, c[1]], [a[0], 2, a[1]], BET); b.quad([c[0], 0, c[1]], [a[0], 0, a[1]], [a[0], 2, a[1]], [c[0], 2, c[1]], BET); for (let j = 0; j <= n; j++) b.box(a[0] + (c[0] - a[0]) * j / n, 1, a[1] + (c[1] - a[1]) * j / n, 0.24, 2.3, 0.24, BET2); } }
    for (const [x, z] of [[-45, -74], [10.8, -74], [10.8, -20], [10.8, 40], [-42, 40], [6, 97], [39, -110]]) { b.rod([x, -0.5, z], [x, 8.6, z], 0.09, SI2, 6); b.box(x, 8.65, z, 0.5, 0.14, 0.9, TM); lampy.push([x, 8.5, z]); } return q;
  },
};
