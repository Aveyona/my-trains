// Trakčná meniareň pri Kráľovej Lehote: hala s usmerňovačmi a otvorenými kobkami transformátorov pri koľaji, vysoká budova rozvodne s vonkajším rozvodným poľom pri druhej koľaji a prevádzková budova so zelenou strechou.
// Pôdorysy a výšky sú z laserového merania (© ÚGKK SR, CC BY 4.0), rozmiestnenie z leteckej snímky z roku 2018 (© GKÚ Bratislava, NLC, CC BY 4.0). Vedenia mimo areálu sa v hre nekreslia.
// Odhad: farby a okná stien, tvar prístrojov v poli. Budova rozvodne je o 1,6 m užšia, aby popri nej prešiel vlak.
import { blok } from '../stanice/bloky.js';

const kv = (S, x0, x1, y0, y1, z0, z1, c) => S.b.box((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2, x1 - x0, y1 - y0, z1 - z0, c);
const SIV = 0x9aa1a2, TR = 0x7f8b8d, HN = 0x8a4a34, BET = 0xaaa69b, PORC = 0x7c4630;
/** izolátor s rebrami */
const izol = (S, x, z, y0, y1, c = PORC) => { S.b.rod([x, y0, z], [x, y1, z], 0.09, c, 6); for (let y = y0 + 0.25; y < y1 - 0.1; y += 0.35) S.b.rod([x, y, z], [x, y + 0.07, z], 0.17, c, 6); };
const st = { OM: 0xc9c6ba, SOK: 0x8a867b, LEM: 0x7d8284, RAM: 0xd9d8d0 };

const lehotaMeniaren = blok({
  nazov: 'Trakčná meniareň Kráľova Lehota', druh: 'meniareň', holy: 1, p: [198070670, 490180389], os: [0.92157, 0.38821], podlazia: 2, nm: 669, F: 0.3, st, dominanta: 1500,
  obrys: [[-0.5, 0.9], [51.4, 0.9], [51.4, 24.2], [-0.5, 24.2]], uzemia: [[[-27, -0.5], [-0.5, 0], [69, 0], [77, 9], [77, 20], [55, 30], [0, 29], [-22, 19]]],
  D: [[0, 19, 5.2, 19.2, 10.8, 'p', { pas: 1, n: 2, w: 3.1, dv: 0 }], [19, 49.6, 5.2, 19.2, 9, 'p', { pas: 1, n: 2, w: 3.1, dv: 0 }], [2, 50.9, 19.2, 24, 5.8, 'p', { w: 3.4, dv: 5 }], [2, 23, 1, 5.2, 5.8, 'p', { w: 3.4, dv: 0, bez: 'N' }], [47.5, 50.9, 1, 5.2, 5.8, 'p', { bez: 'NV', dv: 0 }], [49.6, 50.9, 5.2, 19.2, 5, 'p', { dv: 0, w: 4 }]],
  e: (S, { F }) => {
    // štyri otvorené kobky, transformátor sa z vagóna presúva priamo na koľajničky
    kv(S, 23, 47.5, -1.5, F + 0.5, 1, 5.2, BET); kv(S, 22.9, 47.6, F + 5.2, F + 5.8, 1, 1.35, SIV);
    for (let i = 0; i <= 4; i++) { const x = 23.1 + i * 6.08; kv(S, x - 0.18, x + 0.18, 0, F + 5.8, 1, 5.2, 0xb9b6ab); if (i === 4) break; const m = x + 3.04, y = F + 0.5;
      for (const s of [-0.75, 0.75]) kv(S, m + s - 0.05, m + s + 0.05, y, y + 0.12, 1, 5, 0x5a4a40);
      kv(S, m - 1.5, m + 1.5, y + 0.2, y + 2.5, 2.7, 4.4, TR); for (let k = 0; k < 8; k++) kv(S, m - 1.35 + k * 0.36, m - 1.25 + k * 0.36, y + 0.5, y + 2.3, 1.9, 2.7, 0x6c787a);
      S.b.rod([m - 1.1, y + 3.1, 3], [m + 1.1, y + 3.1, 3], 0.32, 0x8d999b, 10); for (const u of [-0.8, 0, 0.8]) izol(S, m + u, 3.9, y + 2.5, y + 3.7); }
    for (let i = 0; i < 3; i++) S.b.rod([23.2, F + 4.8, 3.2 + i * 0.6], [47.4, F + 4.8, 3.2 + i * 0.6], 0.03, 0xb06a3a, 4);
    for (const x of [6, 13]) { kv(S, x - 0.6, x + 0.6, F + 11, F + 11.9, 11, 12.4, SIV); }
    for (const x of [26, 33, 40]) kv(S, x - 0.5, x + 0.5, F + 9.2, F + 10, 11.5, 12.7, SIV);
    S.svetlo(-0.05, F + 4, 12, -1); S.svetlo(12, F + 4.6, 0.95, -1);
  },
});

const lehotaRozvodna = blok({
  nazov: 'Rozvodňa Kráľova Lehota', druh: 'rozvodňa', holy: 1, p: [198067968, 490175343], os: [0.69825, 0.71585], podlazia: 2, nm: 671, F: 0.25, st: { ...st, OM: 0xd4d3cc, LEM: 0x9fb0bb }, dominanta: 1500,
  obrys: [[-0.5, 1.6], [28.9, 1.6], [28.9, 10.3], [-0.5, 10.3]], uzemia: [[[-39, 0], [59, 0], [60, 62], [-17, 87], [-31, 92], [-43, 90]]],
  povrch: [{ pts: [[1, 10.3], [20.5, 10.3], [20.5, 35.3], [1, 35.3]], farba: '#9a9788', maska: '#000000' }, ...[[[24.5, 11], [24.6, 37], [0, 37], [-1, 12]], [[-1, 37], [-13, 61]]].map((ciara) => ({ ciara, w: 2.6, farba: '#a3a197', maska: '#000000' }))],
  D: [[0, 21.5, 1.6, 10.3, 9.3, 'p', { n: 2, w: 3.4, dv: 0 }], [21.5, 28.4, 1.6, 10.3, 6.6, 'p', { n: 1, w: 3.2, dv: 0 }]],
  casti: [[0, 28.4, 1.6, 10.3], [3.5, 7.5, 12, 34], [14, 18, 12, 34], [-9.5, -5.5, 17.6, 22.6]],
  e: (S, { F }) => {
    const b = S.b; S.dvere('V', 28.4, 6, 3.2, 3.6, { c: 0x6f7b80 }); S.dvere('S', 10.3, 25, 1, 2.1, { c: 0x6f7b80 });
    kv(S, -9.5, -5.5, -0.5, 2.6, 17.6, 22.6, 0xc3c0b5); kv(S, -9.8, -5.2, 2.6, 2.8, 17.3, 22.9, 0x7d8284);
    // dve polia: stĺpy s prípojnicami, odpojovače, vypínače a meracie transformátory
    for (const c of [5.5, 16]) {
      for (const z of [12.5, 22.5, 33.5]) { for (const s of [-2.4, 2.4]) { b.rod([c + s, -0.5, z], [c + s, 7, z], 0.13, SIV, 6); kv(S, c + s - 0.35, c + s + 0.35, -0.5, 0.25, z - 0.35, z + 0.35, BET); } b.rod([c - 2.8, 7, z], [c + 2.8, 7, z], 0.14, SIV, 6); for (const u of [-1.7, 0, 1.7]) izol(S, c + u, z, 5.9, 6.9); }
      for (const u of [-1.7, 0, 1.7]) { b.rod([c + u, 5.9, 12.5], [c + u, 5.9, 33.5], 0.03, 0x4c5153, 4);
        for (const [z, h, t] of [[14.8, 3.6, 0], [17.4, 3.9, 1], [20, 3.6, 0], [25.4, 3.6, 0], [28, 3.9, 1], [30.8, 3.4, 2]]) { b.rod([c + u, -0.4, z], [c + u, 2.1, z], 0.08, SIV, 5); izol(S, c + u, z, 2.1, h, t === 2 ? HN : PORC); if (t === 1) kv(S, c + u - 0.25, c + u + 0.25, 1.7, 2.2, z - 0.25, z + 0.25, TR); if (t === 2) b.rod([c + u, h, z], [c + u, h + 0.35, z], 0.2, 0xb8bdbd, 8); b.rod([c + u, h, z], [c + u, 5.9, z], 0.02, 0x4c5153, 3); } }
    }
    for (const z of [22.5]) b.rod([7.9, 7, z], [13.6, 7, z], 0.12, SIV, 6);
    // vysoký vstupný portál na okraji poľa
    for (const x of [3, 11, 19]) { for (const [u, v] of [[-0.4, -0.4], [0.4, -0.4], [0.4, 0.4], [-0.4, 0.4]]) b.rod([x + u, -0.5, 35 + v], [x + u * 0.5, 11.5, 35 + v * 0.5], 0.06, SIV, 4); for (let y = 0.5, s = 1; y < 11; y += 1.2, s = -s) { const k = 0.4 - 0.2 * y / 11.5; b.rod([x - s * k, y, 35 - k], [x + s * k, y + 1.2, 35 - k], 0.035, SIV, 3); b.rod([x - s * k, y, 35 + k], [x + s * k, y + 1.2, 35 + k], 0.035, SIV, 3); } b.rod([x, 11.5, 35], [x, 13.6, 35], 0.04, SIV, 4); }
    for (const y of [10.8, 11.5]) for (const s of [-0.2, 0.2]) b.rod([3, y, 35 + s], [19, y, 35 + s], 0.05, SIV, 4); for (let x = 3; x < 19; x += 1) b.rod([x, 10.8, 34.8], [x + 1, 11.5, 34.8], 0.03, SIV, 3);
    S.nizka(-2, 0, 14, 1, 6); S.nizka(23, 0, 33, -1, 6);
  },
});

const lehotaDielna = blok({
  nazov: 'Prevádzková budova meniarne Kráľova Lehota', druh: 'dielňa', holy: 1, p: [198056860, 490172835], os: [0.71565, -0.69845], podlazia: 1, nm: 675.4, F: 0.25, st: { OM: 0xe6e2d4, SOK: 0x8a867b, LEM: 0x2f8f73, RAM: 0xf0efe9, KR: 0x3fae8c },
  obrys: [[-0.4, -0.4], [22.9, -0.4], [22.9, 13.6], [-0.4, 13.6]],
  povrch: [{ pts: [[-3.6, -0.5], [24.4, -0.5], [24.4, 25.5], [-3, 24.7]], farba: '#b3b0a6', maska: '#000000' }, { ciara: [[-3, 14.5], [-15, 14.5]], w: 7, farba: '#a9a69c', maska: '#000000' }],
  D: [[0, 22.5, 0, 13.2, 3.1, 'p', { n: 1, w: 3.7, ow: [1.8, 1.4], dv: 0, bez: 'S', lh: 0.1 }], [13.2, 18.6, 13.2, 16.2, 3, 'p', { n: 1, w: 2.7, dv: 2 }]],
  e: (S, { F }) => {
    const c = 0xe6e2d4, H = F + 3.1; S.pult(-0.5, 23, -0.6, F + 6.3, 13.8, F + 3.1, { c: 0x3fae8c, l: 0x2f8f73, pod: 0xd8d5c8 }); // pultová strecha stúpa smerom od dvora
    for (const x of [0, 22.5]) S.stit([[x, H, 0], [x, H, 13.2], [x, F + 6.1, 0]], c); kv(S, 0, 22.5, H, F + 6.1, 0, 0.2, c); S.rad('N', 0, 0.5, 22, F + 4.7, 1.6, 0.9, 6, { par: 0 });
    for (const x of [2.8, 7, 11]) S.dvere('S', 13.2, x, 3, 2.7, { c: 0x6f8f86 }); S.okno('S', 13.2, 20.5, F + 1.8, 1.8, 1.3);
  },
});

export const MENIAREN_LEHOTA = [lehotaMeniaren, lehotaRozvodna, lehotaDielna];
