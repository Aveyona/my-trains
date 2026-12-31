// Nové Mesto nad Váhom: výhybkáreň pri stanici (montážne haly, žeriavová dráha pri vlečke, sklad koľajníc a výhybiek, komín) a obilné silo s vlečkou (betónové silo, čistiaca veža, plechové silá, krytá nakládka, sklad).
// Polohy, pôdorysy a výšky sú z laserového merania (© ÚGKK SR, CC BY 4.0), farby striech z leteckej snímky (© GKÚ Bratislava, NLC, CC BY 4.0), nahradené domy z mapy (© prispievatelia OpenStreetMap, ODbL). Meranie: tools/kostoly/okno.py nmd 48.7523 17.8386 250 300 a nms 48.7410 17.8235 300 300.
// Miesto výhybkárne je podľa súradníc na dtsv.sk. Odhad: farby a okná stien, brány, stojky, spodok síl, presný tvar výhybiek na sklade. V hre nie je logo firmy.
import { kv, valec, naStene, novy } from './svit-areal.js';
import { lode, stena, okna, most } from './zlatovce-silo.js';

const KZ = 111200, KX = 111320 * Math.cos(48.75 * Math.PI / 180), OK = 0x2b363d, SI = 0xb9bfc0, SI2 = 0x858d90, TM = 0x474d50, BET = 0xc6c1b3, PL = 0xc9cfcf, ZLT = 0xd2ab45, HR = 0x8d5a43, KOL = 0x7a5846, ZEL = 0x82a98f, SED = 0x7d9797;
const osi = (la, lo, uhol) => { const a = uhol * Math.PI / 180, C = Math.cos(a), S = Math.sin(a); return { os: [C, S], p: [Math.round(lo * 1e7), Math.round(la * 1e7)], C, S }; };
const stred = (b, x0, x1, z0, z1, h, f) => { kv(b, x0 + 0.35, x1 - 0.35, h - 0.1, h + 0.02, z0 + 0.35, z1 - 0.35, f); for (const [a, e, r, t] of [[x0, x1, z0, z0 + 0.35], [x0, x1, z1 - 0.35, z1], [x0, x0 + 0.35, z0, z1], [x1 - 0.35, x1, z0, z1]]) kv(b, a, e, h - 0.05, h + 0.35, r, t, SI2); };
/** hala s plochou strechou: k = pôdorys, h = výška, f = strecha, st = stena, S = [stena, počet brán]… */
const plocha = (q, k, h, f, st, ...S) => { const { b } = q; kv(b, k[0], k[1], -3, h - 0.05, k[2], k[3], st); stred(b, ...k, h, f); for (const [i, m] of S) stena(q, k, i, h, m); };
/** dva pásy okien na vysokej stene */
const pasy = (b, k, i, h) => { const [a, e] = i < 2 ? [k[2], k[3]] : [k[0], k[1]]; for (const [y0, y1] of [[3.4, 6.2], [h - 4.2, h - 2]]) naStene(b, k, i, a + 1, e - 1, y0, y1, OK); for (let s = a + 6; s < e - 3; s += 6) naStene(b, k, i, s - 0.2, s + 0.2, 0, h - 0.6, BET, 0.1); };

/** hrebeňový svetlík na streche: sklo z oboch strán, hrebeň pozdĺž dlhšej strany */
const svetlik = (b, x0, x1, z0, z1, y0, y1) => { const X = x1 - x0 > z1 - z0, V = X ? (t, s, y) => [t, y, s] : (t, s, y) => [s, y, t], [a, c, e, f] = X ? [x0, x1, z0, z1] : [z0, z1, x0, x1], m = (e + f) / 2, obe = (P, col) => { if (P.length === 4) { b.quad(...P, col); b.quad(...P.slice().reverse(), col); } else { b.tri(...P, col); b.tri(...P.slice().reverse(), col); } }; obe([V(a, e, y0), V(c, e, y0), V(c, m, y1), V(a, m, y1)], 0x5d747e); obe([V(a, f, y0), V(c, f, y0), V(c, m, y1), V(a, m, y1)], 0x4c616b); for (const t of [a, c]) obe([V(t, e, y0), V(t, f, y0), V(t, m, y1)], SI); };

// ------------------------------------------------------------ výhybkáreň
const VH = [[-73.5, 50, -85, -59], [-63.5, -8, -59, 40], [-63.5, -8, 40, 160], [-63.5, -8, 160, 185], [-82, -8, 185, 210], [-8, 1, -54, 210]], VN = [[-60, 8, -96, -85], [26.5, 49.5, -94.5, -86], [14.5, 23, -34, 168], [23, 50, -34, 22], [23, 41.5, 22, 168], [41.5, 50, 22, 168], [17, 50, 168, 180], [-25, -9, -144, -108]];
/** stredy oboch vetiev žeriavovej dráhy vo výške v, dráha je k halám šikmo */
const draha = (v) => [-88 - (v - 27) * 0.084, -65.8 - (v - 27) * 0.0778];
function zeriav(q) {
  const { b, lampy } = q, Z0 = 27, Z1 = 160; for (const i of [0, 1]) { const A = draha(Z0)[i], C = draha(Z1)[i]; b.rod([A, 7.7, Z0], [C, 7.7, Z1], 0.42, SI2, 4); b.rod([A, 8.2, Z0], [C, 8.2, Z1], 0.1, KOL, 4); for (let v = Z0; v <= Z1; v += 13.3) { const x = draha(v)[i]; b.box(x, 2.8, v, 0.5, 9.4, 0.5, BET); } }
  for (const [v, t] of [[29.5, 0.55], [152, 0.4]]) { // dva mostové žeriavy s mačkou a hákom
    const [x0, x1] = draha(v); for (const s of [-1.3, 1.3]) kv(b, x0, x1, 8.5, 9.8, v + s - 0.25, v + s + 0.25, ZLT); for (const x of [x0, x1]) kv(b, x - 0.3, x + 0.3, 8.25, 9.2, v - 2.2, v + 2.2, ZLT); const m = x0 + (x1 - x0) * t; kv(b, m - 1, m + 1, 9.8, 10.8, v - 1.6, v + 1.6, SI2); b.rod([m, 9.8, v], [m, 4.6, v], 0.05, TM, 4); kv(b, m - 0.3, m + 0.3, 3.9, 4.6, v - 0.2, v + 0.2, TM); kv(b, x1 - 3, x1 - 1.2, 6.2, 8.4, v + 1, v + 2.6, PL); lampy.push([(x0 + x1) / 2, 8.3, v]);
  }
}
/** pole výhybky: drevené podvaly a štyri koľajnice, ktoré sa rozchádzajú */
function pole(b, x, z, L, y, sm) { const T = (t) => 0.4 + 2.2 * t * t; for (let i = 0; i < L / 0.9; i++) { const t = i * 0.9 / L, w = 1.3 + T(t) / 2; kv(b, x - 1.3 + (sm < 0 ? -T(t) : 0) - 0.1, x - 1.3 + (sm < 0 ? -T(t) : 0) + 2 * w, y, y + 0.2, z + i * 0.9, z + i * 0.9 + 0.26, i % 3 ? 0x8b7a63 : 0x9c8a70); }
  for (const o of [-0.75, 0.75]) { b.rod([x + o, y + 0.28, z], [x + o, y + 0.28, z + L], 0.07, KOL, 4); for (let i = 0; i < 4; i++) b.rod([x + o + sm * (T(i / 4) - 0.4), y + 0.28, z + L * i / 4], [x + o + sm * (T((i + 1) / 4) - 0.4), y + 0.28, z + L * (i + 1) / 4], 0.07, KOL, 4); } }
function sklad(q) { // medzi vlečkou a východnou vetvou dráhy: koľajnice, podvaly a hotové polia výhybiek
  const { b } = q, X = (v) => draha(v)[1] - 5.6; for (const [v, n, L] of [[40, 7, 18], [62, 8, 20], [86, 5, 12]]) { const x = X(v + L / 2) + 1.2; for (const t of [2, L / 2, L - 2]) kv(b, x - 1.6, x + 1.6, 0, 0.2, v + t, v + t + 0.25, 0x8b7a63); for (let i = 0; i < n; i++) for (let j = 0; j < 3 - (i % 3 === 2); j++) b.rod([x - 1.3 + i * 0.36, 0.3 + j * 0.2, v], [x - 1.3 + i * 0.36, 0.3 + j * 0.2, v + L], 0.08, j % 2 ? KOL : 0x6d4c3b, 4); }
  for (const [v, y, s] of [[104, 0.1, -1], [104, 0.6, -1], [127, 0.1, -1], [127, 0.6, 1]]) pole(b, X(v + 10), v, 19, y, s); for (const [v, n] of [[42, 3], [70, 4], [100, 2]]) kv(b, X(v) + 3, X(v) + 4.4, 0, 0.3 * n, v, v + 2.6, 0x9c8a70);
}
function haly(q) {
  const { b, svetla } = q, hr = (x0, x1, z0, z1, h, d) => svetlik(b, x0, x1, z0, z1, d, h);
  // severná priečna hala s hrebeňovými svetlíkmi
  const [N, B1, B2, J1, J2, PR] = VH; plocha(q, N, 13.8, 0x809b98, PL, [0, 1]); pasy(b, N, 2, 13.8); pasy(b, N, 1, 13.8); pasy(b, [1, 50, -85, -59], 3, 13.8); for (const [a, c] of [[-69, -32], [-28, 4.5], [6.5, 44]]) hr(a, c, -74.4, -68.8, 16.7, 13.85);
  // hlavná montážna hala: biela strecha s oblúkovými svetlíkmi, za ňou staršia časť
  kv(b, B1[0], B1[1], -3, 13.75, B1[2], B1[3], PL); stred(b, B1[0], B1[1], -59, 16, 13.8, 0xcbd9da); stred(b, B1[0], B1[1], 16, 40, 14, 0xbfcdc8); pasy(b, B1, 0, 13.8);
  for (const u of [-54, -36, -18]) { for (let i = 0; i < 5; i++) { const a = i / 5 * Math.PI, c = (i + 1) / 5 * Math.PI, X = (t) => u - Math.cos(t) * 2.2, Y = (t) => 13.8 + Math.sin(t) * 1.6; b.quad([X(a), Y(a), 10], [X(c), Y(c), 10], [X(c), Y(c), -52], [X(a), Y(a), -52], i === 2 ? 0xa9c4d0 : 0x81a2b2); } for (const z of [-52, 10]) kv(b, u - 1.9, u + 1.9, 13.8, 14.9, z - 0.1, z + 0.1, SI); hr(u - 2.6, u + 2.6, 16.6, 34, 15.6, 14.05); }
  // šedová hala: priečne svetlíky po dvanástich metroch, pásy strechy v dvoch odtieňoch
  kv(b, B2[0], B2[1], -3, 13, B2[2], B2[3], PL); pasy(b, B2, 0, 13.1); for (let i = 0; i < 10; i++) { const v = 40 + i * 12.1, d = Math.min(160, v + 12.1); kv(b, -63.4, -26, 12.95, 13.1, v, d, i % 2 ? SED : [0xbfcac4, 0xb3beb9][i / 2 % 2 | 0]); kv(b, -26, -8.1, 12.95, 13.1, v, d, 0x6f8d8f); const s = v + 3; b.quad([-63, 13.1, s + 1.8], [-8.4, 13.1, s + 1.8], [-8.4, 14.5, s], [-63, 14.5, s], 0x8fa3a8); b.quad([-8.4, 13.1, s - 0.3], [-63, 13.1, s - 0.3], [-63, 14.5, s], [-8.4, 14.5, s], TM); for (const [x, o] of [[-63, 1], [-8.4, 0]]) { const T = [[x, 13.1, s - 0.3], [x, 13.1, s + 1.8], [x, 14.5, s]]; b.tri(...(o ? T : T.reverse()), SI); } kv(b, -27, -25.4, 13, 14.7, s - 2, s + 5, HR); }
  // vyššia južná časť
  plocha(q, J1, 15.2, SED, PL); pasy(b, J1, 0, 15.2); plocha(q, J2, 15.2, 0xb7c0bb, PL, [2, 0]); for (const i of [0, 3]) pasy(b, J2, i, 15.2); for (const [a, c, v] of [[-58, -39, 171], [-34, -14, 171], [-76, -50, 195.4], [-39, -14, 195.4]]) hr(a, c, v, v + 5.6, 18, 15.25);
  // dvojpodlažná administratívna prístavba na východe
  kv(b, PR[0], PR[1], -3, 11.3, PR[2], PR[3], 0xd6d1c3); for (const [a, c, f] of [[-54, 19, 0xa3aaaa], [19, 58, HR], [58, 210, 0x959b9d]]) kv(b, -7.8, 0.9, 11.25, 11.4, a, c, f); okna(b, PR, 1, 0.2, 3, 3.6, 58); for (const v of [-20, 40, 100, 160]) { naStene(b, PR, 1, v, v + 3, -0.2, 3, SI2, 0.12); svetla.push([1.4, 3.6, v + 1.5, 0.4, 0.8]); }
  for (const v of [-45, 60, 172]) { naStene(b, v > 0 && v < 160 ? B2 : v < 0 ? B1 : J1, 0, v, v + 5, -0.2, 5.4, ZLT, 0.14); svetla.push([-63.9, 6, v + 2.5, 0.4, 0.8]); }
}
function okolieV(q) {
  const { b, lampy } = q, [S1, S2, Z, H1, H2, V, J, K] = VN; plocha(q, S1, 6.7, 0x86695c, BET, [2, 3]); plocha(q, S2, 3.2, 0x5f8ea6, PL, [2, 2]); plocha(q, Z, 6.4, 0xb3c8c5, PL, [0, 7]);
  lode(q, H1, 1, 1, 7.7, 10, PL, 0xd3dfdf); stena(q, H1, 2, 7.7, 2); stena(q, H1, 1, 7.7, 2); plocha(q, [23, 41.5, 22, 47], 10.3, 0x6e8587, PL); lode(q, [23, 41.5, 47, 168], 1, 1, 8.6, 10.6, PL, ZEL); kv(b, 31.4, 33.2, 10.3, 11.2, 62, 150, 0xcfdcdb); plocha(q, V, 4.1, 0x769191, PL, [1, 5]); plocha(q, J, 5.4, ZEL, PL, [3, 2], [1, 1]);
  lode(q, K, 1, 1, 7.4, 8.8, 0xb58d72, HR); okna(b, K, 0, 0.4, 2, 3.3, 7); okna(b, K, 3, 0.4, 2, 3.3, 3);
  valec(b, -32, -118, -2, 45.6, 1.9, 1.15, 0xb0795f, 20); valec(b, -32, -118, 45.6, 46.2, 1.35, 1.35, SI2, 20, true); for (const y of [15, 30, 42]) valec(b, -32, -118, y, y + 0.3, 1.95 - y * 0.016, 1.95 - y * 0.016, TM, 20); kv(b, -34.6, -29.4, -2, 1.2, -120.6, -115.4, BET);
  most(b, [-6.4, 7.4, -108], [-6.4, 7.4, -96], 0.7, SI); for (const [x, z] of [[8, -44], [8, 0], [8, 50], [8, 100], [8, 150], [8, 200], [-50, -106], [30, -104]]) { b.rod([x, -1, z], [x, 8, z], 0.09, TM, 5); lampy.push([x, 8, z]); }
}

// ------------------------------------------------------------ obilné silo
const SH = [[-31, 23.5, 0, 18], [-40, -9, -22, 0], [-106, -78, 6, 21.6], [-86, -71, -11, 6], [-106, -86, 1, 6], [-77, -56, 6, 20], [41, 54, -11, 0], [-77, 67, 64, 80], [22, 67, 48, 64], [36, 45, 4.6, 16]];
function betonove(q) { // spodok na stĺpoch nie je zmeraný, preto plná stena; južná strana je z deviatich zalomených polí
  const { b, svetla, lampy } = q, [x0, x1] = SH[0], H = 46.6, BI = 0xdde4e2, BI2 = 0xc6cfcd, n = 9, w = 47 / n, a0 = -23.5; kv(b, x0, x1, -3, H, 0, 15.4, BI2); kv(b, x0, a0, -3, H, 15.4, 17.6, BI2);
  for (let i = 0; i < n; i++) { const x = a0 + i * w, m = x + w * 0.5; b.quad([x, -3, 15.4], [m, -3, 18], [m, H, 18], [x, H, 15.4], BI); b.quad([m, -3, 18], [x + w, -3, 15.4], [x + w, H, 15.4], [m, H, 18], BI2); b.tri([x, H, 15.4], [m, H, 18], [x + w, H, 15.4], 0xd3dbd9); }
  stred(b, x0, x1, 0, 15.4, H + 0.05, 0xaab6b8); for (let i = 0; i < 9; i++) naStene(b, SH[0], 2, a0 + i * w + 0.1, a0 + i * w + 0.35, 0, H, 0xb3bdbb, 0.1); const S = [-31, -17.4, 2.6, 13.4]; kv(b, ...S.slice(0, 2), H, 52.3, ...S.slice(2), BI2); kv(b, S[0] - 0.3, S[1] + 0.3, 52.3, 52.7, S[2] - 0.3, S[3] + 0.3, SI2); for (const i of [0, 1, 2, 3]) okna(b, S, i, 47.2, 1, 4, i < 2 ? 3 : 4); for (let j = 0; j < 11; j++) naStene(b, SH[0], 0, 6.5, 8.5, 3 + j * 4, 5 + j * 4, OK);
  for (const [x, z] of [[-28, 5], [-20, 11]]) b.rod([x, 52.6, z], [x, 56.5, z], 0.07, TM, 4); for (const z of [0.4, 15]) b.rod([-17, H + 1.1, z], [23, H + 1.1, z], 0.05, TM, 4); for (let x = -17; x <= 23; x += 8) for (const z of [0.4, 15]) b.rod([x, H, z], [x, H + 1.1, z], 0.05, TM, 4); lampy.push([-24, 53.4, 8], [23, 47.9, 8]); svetla.push([0, 5, 18.4, 0.8, 0.4]);
}
function vychod(q) { // výťahová veža, sušička a dve tmavé plechové silá
  const { b } = q; kv(b, 23.5, 31, 44.8, 47.4, 6.6, 10.4, SI); kv(b, 31, 34, -2, 47.4, 6.8, 10.2, SI2); for (let y = 4; y < 46; y += 6) naStene(b, [31, 34, 6.8, 10.2], 1, 6.9, 10.1, y, y + 0.3, TM); kv(b, 36, 45, -3, 25.2, 4.6, 12, 0x798a86); kv(b, 38, 45, -3, 15.2, 12, 16, PL); for (let y = 5; y < 24; y += 3.2) naStene(b, [36, 45, 4.6, 12], 1, 5, 11.6, y, y + 0.5, SI2);
  for (const x of [50.6, 56.8]) { valec(b, x, 8.2, 4.6, 22.6, 3, 3, 0x3d5468, 20); valec(b, x, 8.2, 22.6, 24.4, 3.1, 0.5, 0x56707f, 20, true); valec(b, x, 8.2, 1.6, 4.6, 0.6, 3, 0x56707f, 20); for (let i = 1; i < 5; i++) valec(b, x, 8.2, 4.6 + i * 3.6, 4.75 + i * 3.6, 3.07, 3.07, 0x2c3f50, 20); for (const s of [-2.1, 2.1]) for (const t of [-2.1, 2.1]) b.box(x + s, 1.6, 8.2 + t, 0.32, 7.4, 0.32, TM); }
  kv(b, 50.6, 53.6, -2, 31, 1, 4.6, SI2); most(b, [53.7, 27, 4.6], [53.7, 25.6, 8.4], 0.8, SI); most(b, [34, 28.4, 8.4], [50.6, 28.4, 3], 0.9, SI); plocha(q, SH[6], 6.1, 0x75503f, PL, [2, 1]);
}
function zapad(q) { // čistiaca veža s prístavbami, spojovací krk a kryté dopravníky
  const { b } = q, [, NI, Z, Z2, ZH, ST] = SH; plocha(q, NI, 6.6, 0x708784, BET, [2, 2], [0, 1]); kv(b, -25, -19, 6.6, 10.4, -18, -12, PL); kv(b, -25.2, -18.8, 10.4, 10.7, -18.2, -11.8, SI2);
  plocha(q, Z, 24.1, 0x809d9b, 0xc9c4b5); okna(b, Z, 3, 6.6, 4, 4.1, 7); okna(b, Z, 0, 1, 5, 4.4, 3); okna(b, Z, 2, 7, 4, 4.1, 3); plocha(q, Z2, 19.1, 0x778e8b, 0xc9c4b5); for (const i of [0, 1, 2]) okna(b, Z2, i, 0.6, 5, 3.6, 3); plocha(q, ZH, 5.8, 0x799797, PL); plocha(q, [-106, -90, 21.6, 23.6], 5.4, 0x799797, PL); plocha(q, ST, 10.2, 0x647b7b, 0xc9c4b5, [2, 1]); okna(b, ST, 3, 1, 2, 4.2, 6);
  most(b, [-56, 12.6, 13], [-31, 12.6, 13], 2.4, 0xb7a59b, [0.35, 0.75]); b.rod([-38, 18.6, -23], [-22.5, 45, -1], 0.55, SI, 6); b.rod([-38, 18.6, -23], [-38, -1, -23], 0.3, SI2, 6); most(b, [-28, 12.2, 17.6], [-28, 12.2, 51], 1.3, SI, [0.12, 0.62, 0.95]); most(b, [-28, 12, 51], [-24.4, 7.6, 65], 1.2, SI);
}
function nakladka(q) { // strecha nad oboma koľajami vlečky, stĺpy mimo koľají
  const { b, svetla } = q; kv(b, -36, 1, 5.8, 6.2, 22, 33.4, 0x798f8a); kv(b, -36, 1, 5.3, 5.8, 22, 22.3, TM); for (let x = -35.4; x <= 1; x += 7.2) { for (const z of [22.4, 29.3]) b.box(x, 2.4, z, 0.32, 6.8, 0.32, TM); kv(b, x - 0.12, x + 0.12, 5.4, 5.8, 22, 33.3, TM); } for (const x of [-28, -14]) { valec(b, x, 26.8, 4.7, 5.8, 0.28, 0.5, SI2, 10); svetla.push([x + 4, 5.5, 26.8, 1.4, 0.4]); }
}
function sklady(q) { // dlhý murovaný sklad s hrdzavou strechou
  const { b, lampy } = q, [A, C] = [SH[7], SH[8]]; lode(q, A, 1, 0, 7.1, 8.2, 0xc4baa8, 0x8f6656); lode(q, C, 1, 0, 7.2, 8.2, 0xc4baa8, 0x9a7463); for (const k of [[-77, 22, 64, 80], C]) stena(q, k, 2, 7.1, k === C ? 3 : 6); stena(q, C, 1, 7.1, 1); naStene(b, A, 3, -75, 65, 5, 6.2, OK); for (const [x, z] of [[-60, 40], [-10, 40], [40, 40], [62, 20], [-70, -16]]) { b.rod([x, -1, z], [x, 8, z], 0.09, TM, 5); lampy.push([x, 8, z]); }
}

const V = osi(48.7523, 17.8386, 12.16), S = osi(48.7410, 17.8235, -7.24), DV = [[-74, -104], [52, -104], [52, 182], [2, 212], [-62, 214], [-84, 214], [-84, 166], [-101, 164], [-91, 22], [-64, 20], [-74, -56]], DS = [[-108, 36.5], [-14, 35.6], [70, 32], [70, 82], [-82, 82], [-108, 60]], DS2 = [[-108, -24], [64, -26], [64, 21.5], [-108, 21.5]];
export const NOVE_MESTO_AREAL = [
  { nazov: 'Výhybkáreň Nové Mesto nad Váhom', druh: 'výhybkáreň', p: V.p, os: V.os, podlazia: 1, nm: 182.7, zem: 0, dominanta: 5000, stred: [0, 0], obrys: [[-100, -146], [52, -146], [52, 214], [-100, 214]],
    skryte: [[-54, 25], [-36, 25], [-4, -50], [-18, 24], [-4, 23], [-4, 63], [-51, 172], [-36, 120], [-55, 120], [-69, 196], [36, -21], [30, -91], [-28, -72], [-18, -49], [-45, -40], [26, -73], [-15, -137], [-55, -91]],
    casti: [...VH, ...VN, [-34.6, -29.4, -120.6, -115.4]], uzemia: [DV], povrch: [{ pts: DV, farba: '#a5a297', maska: '#000000' }],
    postav() { const q = novy(); haly(q); okolieV(q); zeriav(q); sklad(q); return q; } },
  { nazov: 'Obilné silo Nové Mesto nad Váhom', druh: 'obilné silo', p: S.p, os: S.os, podlazia: 1, nm: 181.8, zem: 0, dominanta: 7000, stred: [0, 0], obrys: [[-108, -24], [70, -24], [70, 82], [-108, 82]],
    skryte: [[-81, -2], [-30, -13], [-29, 5], [37, 63], [-32, 25]], casti: [...SH, [30.8, 34.2, 6.6, 10.4], [47, 60.4, 1, 11.4]], stropy: [[-36, 1, 22, 33.4, 5.8]], uzemia: [DS, DS2], povrch: [DS, DS2].map((pts) => ({ pts, farba: '#a9a598', maska: '#000000' })),
    postav() { const q = novy(); betonove(q); vychod(q); zapad(q); nakladka(q); sklady(q); if (q.b.valce) q.b.valce.length = 0; /* silá nie sú komíny */ return q; } },
];
