// Väčšie budovy tesne pri trati medzi Liptovskou Teplou a Ružomberkom.
// Pôdorysy sú z OpenStreetMap, vzhľad podľa verejných uličných a leteckých snímok. Výšky a strany, ktoré na nich nevidno, sú odhad. Reklamy a logá sa nekreslia.
import { blok } from '../stanice/bloky.js';

const kv = (S, x0, x1, y0, y1, z0, z1, c) => S.b.box((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2, x1 - x0, y1 - y0, z1 - z0, c);

export const meniaren = blok({
  nazov: 'Trakčná meniareň Lisková', druh: 'meniareň', holy: 1, p: [193299608, 490844975], os: [0.99771, -0.0676], podlazia: 2,
  obrys: [[0, 21.3], [0.3, 1], [5, 1], [5, 0], [35.6, 0], [35.5, 21]], st: { OM: 0x9a978d, SOK: 0x77746c, LEM: 0x5c5a55, RAM: 0xc9c7bf },
  D: [[13, 35.6, 6.5, 21, 5, 'p', { bez: 'N', w: 3.2, dv: 0 }], [0.3, 13, 1, 21, 4.4, 'p', { w: 3, lem: 0xa8432f, lh: 0.7, dv: 3, dolu: [1, 0x7c776d] }], [3, 33, 9, 20.5, 8, 'p', { pas: 1, n: 2, w: 2.6, dv: 0 }]],
  e: (S, { F }) => { const TR = 0x7f8b8d; // otvorené kobky s transformátormi
    for (let i = 0; i <= 5; i++) kv(S, 13 + i * 4.48 - 0.15, 13 + i * 4.48 + 0.15, 0, F + 4.6, 0, 6.5, 0x8f8c83); kv(S, 13, 35.5, 0, F + 0.4, 0, 6.5, 0x85827a);
    for (let i = 0; i < 5; i++) { const x = 15.2 + i * 4.48; kv(S, x - 1.1, x + 1.1, F + 0.6, F + 2.9, 2.2, 5.4, TR); for (let k = 0; k < 6; k++) { kv(S, x - 0.9 + k * 0.34, x - 0.78 + k * 0.34, F + 0.8, F + 2.7, 1.5, 2.2, 0x6c787a); } S.b.rod([x - 0.8, F + 3.5, 3], [x + 0.8, F + 3.5, 3], 0.32, 0x8d999b, 10); for (const u of [-0.7, 0, 0.7]) S.b.rod([x + u, F + 2.9, 4.6], [x + u, F + 3.9, 4.6], 0.1, 0x8a4a34, 8); }
    for (const z of [0.4, 5.9]) S.b.rod([13, F + 5.1, z], [35.5, F + 5.1, z], 0.06, 0x6b7274, 6); for (let i = 0; i <= 5; i++) S.b.rod([13 + i * 4.48, F + 4.6, 0.4], [13 + i * 4.48, F + 5.9, 0.4], 0.06, 0x6b7274, 6); },
});

export const skladRuzomberok = blok({
  nazov: 'Nákladný sklad Ružomberok', druh: 'železničný sklad', holy: 1, p: [193107809, 490821652], os: [-0.7224, -0.69148], podlazia: 1,
  obrys: [[0, 0], [104.4, 0], [104.4, 11], [0, 11]], st: { OM: 0xd0a272, SOK: 0x8f8a80, LEM: 0x5d4a3c, RAM: 0xb9b4a8, DR: 0x6e4a34 },
  D: [[0, 34, 1.4, 9.6, 4.9, 's', { r: 0.9, kr: 0xb9b7ae, w: 4.2, ow: [1.3, 0.9], dv: 2, pe: 1.9, k: [[22]] }], [34, 104.4, 1.4, 9.6, 5, 's', { r: 1.1, kr: 0x7e4438, w: 5, ow: [1.4, 0.9], dv: 2, pe: 2, k: [[52], [88]] }]],
  e: (S, { F }) => { for (const [z0, z1] of [[-0.2, 1.4], [9.6, 11.2]]) { kv(S, 0, 104.4, -0.6, F + 0.75, z0, z1, 0x9a958a); } // nakladacie rampy a posuvné brány
    for (let x = 8; x < 102; x += 9.4) for (const [z, d] of [[1.34, -1], [9.66, 1]]) { kv(S, x - 1.5, x + 1.5, F + 0.75, F + 3.7, z - 0.06, z + 0.06, 0x7a5138); S.b.rod([x - 1.6, F + 3.85, z + d * 0.08], [x + 4.4, F + 3.85, z + d * 0.08], 0.05, 0x55504a, 6); }
    for (const x of [44, 66, 82]) { kv(S, x - 2.4, x + 2.4, F + 5.6, F + 6.7, 4.3, 6.7, 0x8f8b80); kv(S, x - 2.6, x + 2.6, F + 6.7, F + 6.82, 4.1, 6.9, 0x7e4438); } },
});

const pasy = (S, F, x0, x1, z0, z1, h, w) => { const m = Math.max(1, Math.round((x1 - x0 - 0.6) / w)), pol = (x1 - x0 - 0.8) / m; for (let i = 0; i < m; i++) { const u = x0 + 0.4 + pol * (i + 0.5); for (const z of [z0 - 0.015, z1 + 0.015]) kv(S, u - 0.85, u + 0.85, F + 1.1, F + h - 0.1, z - 0.012, z + 0.012, 0xf0d183); } };
export const bytovkaRuzomberok = blok({
  nazov: 'Bytovka pri stanici Ružomberok', druh: 'bytový dom', holy: 1, p: [193080992, 490837146], os: [-0.72272, -0.69114], podlazia: 3,
  obrys: [[0, 0], [29.4, 0], [29.4, 16.7], [0, 16.7]], st: { OM: 0xe2a566, SOK: 0x7e8284, LEM: 0x6a5a48, RAM: 0xf0eee8, KR: 0x5a5450 },
  D: [[0, 20.2, 1.9, 14.5, 10.4, 'v', { r: 1.7, n: 3, w: 2.9, dolu: [1.05, 0x85888a], dv: 7, k: [[6, 8], [14, 8]], pe: 0.5 }], [20.1, 29.4, 0, 16.7, 11, 'v', { r: 1.8, n: 3, w: 3.4, dolu: [1.05, 0x85888a], dv: 0, k: [[25, 6]], pe: 0.5 }]],
  e: (S, { F }) => { pasy(S, F, 0, 20.2, 1.9, 14.5, 10.4, 2.9); pasy(S, F, 20.1, 29.4, 0, 16.7, 11, 3.4); },
});

export const obchodRuzomberok = blok({
  nazov: 'Obchod pri stanici Ružomberok', druh: 'supermarket', holy: 1, p: [193072145, 490840680], os: [-0.89283, -0.45039], podlazia: 1,
  obrys: [[0, 0], [42.4, 0], [40.5, 22], [37.2, 24.1], [0, 17.4]], st: { OM: 0xcfcfcb, SOK: 0x6c7076, LEM: 0x545c64 },
  D: [[9, 41, 0, 19.5, 6.6, 'p', { bez: 'NSZV', dolu: [2.3, 0x74787f], lh: 0.4 }], [0.02, 9, 0.02, 17.2, 6.3, 'p', { c: 0x86c44c, bez: 'NSVZ', dolu: [1, 0x74787f], lh: 0.4 }]],
  e: (S, { F }) => { kv(S, 13, 41.03, F + 2.55, F + 3.05, -0.03, 0.03, 0xe58a3a);
    for (const x of [18, 23, 28, 33]) for (let k = 0; k < 10; k++) { const a = 1 - Math.abs(k - 4.5) / 5; kv(S, x - 2.2 * a, x + 2.2 * a, F + 3.9 + k * 0.19, F + 4.09 + k * 0.19, -0.03, 0.02, 0x5e6670); }
    S.pult(13, 41, 0, F + 3.6, -1.7, F + 3.3, { c: 0x8d9499, l: 0x5b646c, pod: 0x9da3a7 }); for (let x = 13.3; x < 41; x += 5.5) S.stlp(x, -1.55, F + 3.25, { c: 0x8d9499 }); kv(S, 13, 41, 0, F + 0.35, -1.7, 0, 0xa8a398); S.b.rod([13, F + 1.4, -1.6], [41, F + 1.4, -1.6], 0.04, 0x8d9499, 6);
    S.dvere('N', 0, 36, 2.6, 2.6, { sklo: 1 }); S.dvere('N', 0.02, 4, 1.3, 2.4, { sklo: 1 }); },
});

export const zdravotneTepla = blok({
  nazov: 'Zdravotné stredisko Liptovská Teplá', druh: 'zdravotné stredisko', holy: 1, p: [194123963, 490988901], os: [-0.09332, 0.99564], podlazia: 1,
  obrys: [[35.8, 0], [35.4, 16.4], [29.9, 22.7], [25, 17.4], [7.1, 17.7], [0, 5], [13.6, 0]], st: { OM: 0x93c898, SOK: 0x2f7a48, LEM: 0x3a4a42, RAM: 0xf1f1ee },
  D: [[7, 25, 1, 15.6, 4.2, 'p', { dolu: [1, 0x2f7a48], ow: [2, 1.6], w: 3.2, pe: 1.2, lh: 0.45 }], [25, 35.4, 0, 17, 5.4, 'p', { n: 1, dolu: [1.1, 0x2f7a48], ow: [2, 1.6], w: 3.6, pe: 1.2, lh: 0.45, dv: 0 }], [1.5, 7, 3, 12, 3.6, 'p', { dolu: [1, 0x2f7a48], w: 3, pe: 0.8 }]],
  e: (S, { F }) => { const DR = 0x8a4f34; kv(S, 6.95, 25, F + 3.1, F + 4.15, 0.95, 15.65, DR); kv(S, 24.95, 35.45, F + 4.1, F + 5.35, -0.05, 17.05, DR); for (const [x0, x1, z0, z1, y0, y1] of [[7, 25, 0.95, 15.65, 3.1, 4.15], [25, 35.4, -0.05, 17.05, 4.1, 5.35]]) for (let x = x0 + 1.5; x < x1; x += 1.5) for (const z of [z0 - 0.01, z1 + 0.01]) kv(S, x - 0.03, x + 0.03, F + y0, F + y1, z - 0.02, z + 0.02, 0x6d3c27); },
});

export const stanovisteTepla = blok({
  nazov: 'Stanovište pri priecestí Liptovská Teplá', druh: 'strážne stanovište', holy: 1, p: [194117782, 490988825], os: [-0.98499, 0.17262], podlazia: 1,
  obrys: [[0, 0], [9, 0], [9, 6.6], [0, 6.6]], st: { OM: 0xe6e8ea, SOK: 0x9a5a48, LEM: 0x5a6068, RAM: 0xf1f1ee },
  D: [[1, 9, 0, 6.6, 3, 'p', { w: 2.6, ow: [1.5, 1.2], dv: 3, pe: 0.5, lh: 0.4, dolu: [0.9, 0xa86a56] }]],
  e: (S, { F }) => { kv(S, 0.1, 1, 0, F + 2.3, 1.3, 3, 0xd9dbdc); S.b.box(6.4, F + 2.6, -0.25, 0.9, 0.6, 0.35, 0xc9ccce); },
});

export const halaLiskova = blok({
  nazov: 'Výrobná hala Lisková', druh: 'výrobná hala', holy: 1, p: [193505764, 490864723], os: [0.93727, -0.34859], podlazia: 1,
  obrys: [[0, 0], [29, 0], [29, 8], [0, 8]], st: { OM: 0xdfe4e6, SOK: 0x8d959a, LEM: 0xb9805a, RAM: 0xc9ced1 },
  D: [[0.2, 28.8, 0.4, 8, 3.7, 's', { r: 0.55, kr: 0xd59c6c, bez: 'NSV', w: 3.6, pe: 0.35 }]],
  e: (S, { F }) => { for (let x = 1; x < 28.5; x += 0.9) kv(S, x - 0.03, x + 0.03, F + 0.3, F + 3.6, 0.36, 0.4, 0xc4cbce); for (let x = 4; x < 28; x += 4.7) kv(S, x - 0.08, x + 0.08, F, F + 3.65, 0.33, 0.4, 0xaeb7bb);
    for (const x of [8, 19]) for (let k = 0; k < 8; k++) { const a = Math.PI * k / 8, c = Math.PI * (k + 1) / 8, P = (t, z) => [x + Math.cos(t) * 1.7, F + 4 + Math.sin(t) * 0.85, z]; S.b.quad(P(a, 1.2), P(c, 1.2), P(c, 7.2), P(a, 7.2), 0xe6dcc0); S.b.quad(P(a, 7.2), P(c, 7.2), P(c, 1.2), P(a, 1.2), 0xe6dcc0); }
    S.b.rod([28, F + 3, 6.5], [28, F + 9, 6.5], 0.28, 0xb4bcc0, 12); kv(S, 0.4, 28.8, -0.3, F + 1.6, -4.62, -4.55, 0x8c98a4); },
});

export const halaLiskova2 = blok({
  nazov: 'Skladová hala Lisková', druh: 'skladová hala', holy: 1, p: [193511955, 490865586], os: [0.35501, 0.93486], podlazia: 1,
  obrys: [[0, 0], [30.8, 0], [30.8, 15.6], [0, 15.6]], st: { OM: 0xe4e8ea, SOK: 0x8d959a, LEM: 0x9aa4aa, RAM: 0xc9ced1 },
  D: [[0.7, 30, 0.9, 15.6, 3.9, 's', { r: 1.1, kr: 0xd2dadf, w: 5, ow: [2.4, 0.9], pe: 0.4, dv: 0 }]], e: (S, { F }) => { for (const x of [8, 22]) kv(S, x - 1.8, x + 1.8, F, F + 3.2, 15.58, 15.68, 0x9fb0ba); },
});

export const energetika = blok({
  nazov: 'Administratívna budova pri trati Ružomberok', druh: 'administratívna budova', holy: 1, p: [193068611, 490847924], os: [0.72244, 0.69144], podlazia: 2,
  obrys: [[0, 0], [23.9, 0], [23.9, 12.2], [0, 12.2]], st: { OM: 0xaaa79f, SOK: 0x77746d, LEM: 0x6d7276, RAM: 0xdcdad3 },
  D: [[0, 19.4, 0, 12.1, 6.8, 'p', { n: 2, pas: 1, w: 2.8, dv: 6, lh: 0.7 }], [19.4, 23.9, 0, 7, 10.6, 'p', { n: 3, w: 4, bez: 'N', lh: 0.4 }], [19.4, 23.8, 7, 12.1, 6.8, 'p', { n: 2, w: 4 }]],
  e: (S, { F }) => { kv(S, 17.2, 19.4, F + 7.4, F + 7.6, 0.4, 4, 0x8c8a83); S.b.rod([17.3, F + 8.5, 0.5], [19.4, F + 8.5, 0.5], 0.04, 0x6d7276, 6); S.b.rod([17.3, F + 7.5, 0.5], [17.3, F + 8.5, 0.5], 0.04, 0x6d7276, 6); },
});

export const kolnaRuzomberok = blok({
  nazov: 'Skladová budova pri trati Ružomberok', druh: 'sklad', holy: 1, p: [193075339, 490843604], os: [-0.68795, 0.72576], podlazia: 1,
  obrys: [[0, 0], [17.8, 0], [17.8, 14.8], [0, 14.8]], st: { OM: 0xaaa59b, SOK: 0x7c7770, LEM: 0x6b665e, KR: 0x8d887f },
  D: [[0, 15.4, 0.6, 14.5, 4.2, 'q', { r: 4.2, w: 3.4, ow: [1.2, 1] }]],
  e: (S, { F }) => { const Y = (x) => F + 4.2 + 4.2 * (1 - Math.abs(x - 7.7) / 7.7) + 0.22; for (const z of [3.5, 6.5, 9.5, 12]) for (const x of [3.7, 11.7]) { const q = [[x - 0.6, Y(x - 0.6), z - 0.5], [x - 0.6, Y(x - 0.6), z + 0.5], [x + 0.6, Y(x + 0.6), z + 0.5], [x + 0.6, Y(x + 0.6), z - 0.5]]; S.b.quad(...q, 0xcfd8dc); } },
});

// Liptovská Teplá, západná strana dvora. Poloha a výška z DMP 1.0 (© ÚGKK SR, CC BY 4.0), vzhľad z pohľadu z ulice (august 2025); strana ku koľaji a zadné steny sú odhad.
export const skladTepla = blok({
  nazov: 'Nákladný sklad Liptovská Teplá', druh: 'železničný sklad', holy: 1, p: [194156651, 490994835], os: [0.97822, -0.20758], podlazia: 1, F: 0.9,
  obrys: [[-24, -1], [23.4, -1], [23.4, 9.8], [-24, 9.8]], st: { OM: 0xe2e6e2, SOK: 0x9aa09c, LEM: 0x3f4a50, KR: 0x6d5b47, RAM: 0x4a3c30, DR: 0x4d3528, OD: 0x5d6b72 },
  D: [[0, 22.7, 0, 8.7, 4.15, 's', { r: 1.2, pe: 1.2, pr: 0.7, bez: 'NSZV' }]],
  e: (S, { F }) => { const KAM = 0x8f887b; kv(S, 0, 21.6, -1, F, 8.7, 10.1, KAM); kv(S, -10, 0, -1, F, -0.8, 10.1, KAM); for (let i = 0; i < 14; i++) kv(S, -24 + i, -23 + i, -1, F * (i + 1) / 15, -0.8, 10.1, KAM); // rampa so šikmým nájazdom
    for (let x = -10; x < 21.4; x += 0.6) kv(S, x, x + 0.6, F - 0.1, F + 0.03, 9.95, 10.14, Math.round(x / 0.6) % 2 ? 0xe2c42e : 0x34332f);
    for (const x of [4, 16.4]) S.okno('S', 8.7, x, F + 2.2, 0.8, 1, { mreza: 1 }); S.dvere('S', 8.7, 9.8, 1.5, 2.6); S.dvere('N', 0, 6, 2.2, 2.7); S.dvere('N', 0, 16, 2.2, 2.7); // brány ku koľaji sú odhad
    S.okno('V', 22.7, 7.6, F + 2.1, 0.95, 0.9); S.dvere('V', 22.7, 5, 1.3, 2.5); for (let i = 0; i < 4; i++) kv(S, 22.7, 23.3 + i * 0.3, -1, F - 0.02 - i * 0.24, 4.1, 5.9, 0xa19a8d); S.zvod(22.8, 8.8, F + 3.5); S.zvod(22.8, -0.1, F + 3.5); },
});

export const obchodTepla = blok({
  nazov: 'Predajňa stavebnín Liptovská Teplá', druh: 'predajňa', holy: 1, p: [194161258, 490993097], os: [0.97822, -0.20758], podlazia: 1, F: 0,
  obrys: [[0, 0], [20.2, 0], [20.2, 16.1], [0, 16.1]], st: { OM: 0x8b9096, SOK: 0x3d4146, vs: 0.35, LEM: 0x6d7175, KR: 0xa9a59c, RAM: 0xdcdcd6, DR: 0x5d3c2c },
  D: [[0, 13.9, 0, 16.1, 5.15, 's', { r: 2.45, pe: 0.5, pr: 0.2, w: 4, ow: [1.4, 1.2], dv: 0, bez: 'V', k: [[13.2, 9.5]] }]],
  e: (S, { F }) => { S.stena(13.9, 19.9, 0.2, 15.9, F + 3.4, 0x8b9096); S.stit([[13.9, F + 3.4, 0.2], [19.9, F + 3.4, 0.2], [13.9, F + 4.75, 0.2]], 0x8b9096); S.stit([[13.9, F + 3.4, 15.9], [19.9, F + 3.4, 15.9], [13.9, F + 4.75, 15.9]], 0x8b9096);
    const A = [13.9, F + 4.85, -0.1], B = [20.3, F + 3.42, -0.1], C = [20.3, F + 3.42, 16.2], E = [13.9, F + 4.85, 16.2]; S.b.quad(A, E, C, B, 0xb08a6c); S.b.quad(A, B, C, E, 0x6b5a4a); kv(S, 20.2, 20.36, F + 3.3, F + 3.46, -0.1, 16.2, 0xc9c4b8);
    for (let z = 1.3; z < 16; z += 1.35) S.b.rod([13.9, F + 4.88, z], [20.3, F + 3.45, z], 0.025, 0x8f7058, 4); S.komin(15.6, 6.4, F + 4, F + 6.1); // pultová prístavba s hrdzavou plechovou strechou
    S.okno('V', 19.9, 2.2, F + 1.85, 1.3, 1.3); S.dvere('V', 19.9, 7.6, 1.4, 2.2); for (let i = 0; i < 6; i++) for (let k = 0; k < 2; k++) kv(S, 20.7, 21.9, F + 0.05 + k * 1.15, F + 1.15 + k * 1.15, 8.9 + i * 1.2, 10 + i * 1.2, i > 3 && k ? 0xe4e4de : 0x2f72c4); },
});
