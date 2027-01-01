// Letisko Ružomberok v Liskovej (LZRU): dve trávnaté dráhy 941 × 40 m, hala s aeroklubom a vežičkou, hangár, búdy, záhrada a stánok pri ceste.
// Pôdorysy, výšky a rozloženie sú z laserového merania DMP 1.0 a leteckej snímky (© ÚGKK SR, GKÚ/NLC, CC BY 4.0), farby a tvary podľa pohľadu z cesty a fotografií z letiska, ktoré v hre ani v gite nie sú.
// Odhad ostáva severná stena hlavnej budovy, vnútro dvora za búdami a nápisy na reklamných tabuliach (skutočné firmy v hre nie sú).
// Tri časti, lebo zem stúpa k ceste: hlavná budova (0 = 492,6 m n. m.), rad búd na západe (491,7) a stánok na násype cesty (495).
// Osi: x = pozdĺž haly (východ), z = od dráhy (juh), y = 0 zem pri budove. Pohyblivé veci (rukáv, lietadlá, rogalo) kreslí src/letisko-liskova.js.
import { blok } from '../stanice/bloky.js';
import { REF, HANGAR, OS, DRAHY, HRANICA, doStavby } from '../../letisko-udaje.js';

const L = Math.cos(REF[1] * Math.PI / 180) * 111320, p = [Math.round((REF[0] + HANGAR[0] / L) * 1e7), Math.round((REF[1] + HANGAR[1] / 111250) * 1e7)];
const kv = (S, x0, x1, y0, y1, z0, z1, c) => S.b.box((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2, x1 - x0, y1 - y0, z1 - z0, c);

/** pokosené pruhy dráhy: striedavo svetlejšia a tmavšia tráva, ako ju necháva kosačka */
const pruhy = DRAHY.flatMap(({ a, b, w }) => [-1.5, -0.5, 0.5, 1.5].map((k) => { const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy), o = k * w / 4, n = [-dy / l * o, dx / l * o]; return { ciara: [a, b].map((q) => doStavby([q[0] + n[0], q[1] + n[1]])), w: w / 4, farba: Math.abs(k) > 1 === k > 0 ? '#7c9447' : '#6f893e', maska: '#c00000' }; }));

/** biele dosky po okrajoch trávnatých dráh každých 60 m a dvojice na prahoch, ležia na zemi (letecká snímka 2018) */
const znacky = DRAHY.flatMap(({ a, b, w }) => { const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy), u = [dx / l, dy / l], n = [-u[1], u[0]], Z = [], D = (t, o, dl, sr) => { const c = [a[0] + u[0] * t + n[0] * o, a[1] + u[1] * t + n[1] * o]; Z.push({ pts: [[-dl, -sr], [dl, -sr], [dl, sr], [-dl, sr]].map(([p, q]) => doStavby([c[0] + u[0] * p + n[0] * q, c[1] + u[1] * p + n[1] * q])), farba: '#eef0ea', maska: '#000000' }); }; for (let t = 60; t < l - 30; t += 60) for (const s of [-1, 1]) D(t, s * (w / 2 + 0.6), 1.5, 0.5); for (const t of [0, l]) for (const s of [-1, 1]) { D(t, s * (w / 2 - 1.5), 0.6, 3); D(t + (t ? -2 : 2), s * (w / 2 + 0.4), 2.6, 0.6); } return Z; });

const SIV = 0x8c9296, CER = 0xb5312c, KRV = 0x84352f, BIEL = 0xeceae3, PLOT = 0x5e3a28;
/** nízky latkový plot po lomenej čiare */
const latky = (S, L, h = 0.95, c = PLOT) => { for (let i = 1; i < L.length; i++) { const [a, d] = L[i - 1], [x, z] = L[i], l = Math.hypot(x - a, z - d), m = Math.max(1, Math.round(l / 2.4)), r = -Math.atan2(z - d, x - a); for (const y of [0.3, 0.75]) S.b.rod([a, y * h, d], [x, y * h, z], 0.035, c, 4); for (let k = 0; k <= m; k++) S.b.box(a + (x - a) * k / m, h / 2 - 0.4, d + (z - d) * k / m, 0.1, h + 0.8, 0.1, c); const q = Math.round(l / 0.34); for (let k = 1; k < q; k++) S.b.box(a + (x - a) * k / q, h / 2 + 0.03, d + (z - d) * k / q, Math.abs(Math.cos(r)) > 0.7 ? 0.12 : 0.03, h, Math.abs(Math.cos(r)) > 0.7 ? 0.03 : 0.12, c); } };

export const letiskoLiskova = blok({
  nazov: 'Letisko Lisková', druh: 'športové letisko', holy: 1, p, os: OS, podlazia: 1, nm: 492.6, zem: 0, dominanta: 2500,
  obrys: [[-15, -11.4], [24.4, -11.4], [24.4, 12.5], [-15, 12.5]], stred: [4, 0], oblast: 1, uzemia: [HRANICA.map(doStavby)], plochy: [[-16, 26, -14, 14, 0]],
  povrch: [{ pts: HRANICA.map(doStavby), farba: '#67803a', maska: '#d80000' }, ...pruhy, ...znacky,
    { ciara: [[-21, -14], [-21.5, -40], [-10, -62], [60, -110], [150, -215], [185, -235]], w: 5, farba: '#75863f', maska: '#c00000' }, // vyjazdená tráva z dvora na dráhu
    { pts: [[-38, -7], [-34, -10.5], [-30, -13], [-18, -14.3], [-15, -11.5], [-15, -1], [-20, 5], [-22.4, 9], [-22, 20], [-19.5, 24], [-30, 24.6], [-26, 20], [-26.6, 11], [-30, 7.2], [-36, 6], [-38.6, 0]], farba: '#a7a59c', maska: '#000000' }, // štrkový dvor s vjazdom
    { pts: [[-70, 28.6], [-55, 24.6], [-40, 23.6], [0, 23.8], [12, 28.6]], farba: '#aaa291', maska: '#000000' }, // krajnica pri ceste
    ...[[-34.6, -30, -52.3, -45.3], [-41.3, -38.6, -50.2, -46.3], [-38.6, -34.6, -50, -47.7]].map(([a, b, c, d]) => ({ pts: [[a, c], [b, c], [b, d], [a, d]], farba: '#98a08a', maska: '#000000' })), // betónové panely stojiska
    { ciara: [[118.6, -25.8], [68.9, 96.9]].map(doStavby), w: 2.8, farba: '#84745a', maska: '#000000' }], // poľná cesta cez dráhu
  F: 0.08, st: { OM: BIEL, SOK: 0x9b9a94, LEM: 0x5a5f62, RAM: 0xf1f0ea, KR: KRV, KM: 0xa5563f, OD: 0x9c4a42 },
  D: [[-7, 24.2, -2.6, 12.3, 4, 's', { r: 2.45, cs: 0xbdb7a8, bez: 'NSZV', dv: 0, pe: 0.5, pr: 0.45 }], // hala so sedlovou strechou, odkvap 4,1 m, hrebeň 6,7 m
    [-7, 21.2, -11.2, -2.6, 3.3, 'p', { n: 1, w: 3.1, ow: [1.4, 1.35], dv: 4, bez: 'ZS', pe: 0.2, k: [[-1.4, -6.7]] }], // nízke severné krídlo
    [-14.8, -7, -11.2, 11, 3.3, 'p', { c: 0xb4b8b9, bez: 'NSZV', pe: 0.2 }]], // západné krídlo: garáže a predajňa
  e: (S, { F }) => {
    const b = S.b, R = 3.73; for (let i = 0; i < 6; i++) S.okno('S', 12.3, -4.4 + i * 5.2, F + 2.75, 1.9, 0.75, { n: 3, p: 0 });
    // reklamné tabule na stojkách pred južnou stenou
    { const T = (t, w, h, x, y, bg, fg) => S.tab(t, w, h, x, y, 13.12, 0, { bg, fg }), R = (x, y, w, h, c) => b.box(x, y, 13.09, w, h, 0.03, c); // podoba, miesto a veľkosť tabúľ podľa pohľadu z cesty 8/2026, názvy sú vymyslené
      [[-4.6, 4.3, 0.5, 5.7, '#25282c'], [1.7, 5.2, 1.5, 5.6, '#f6f5f0'], [8, 5.4, 3.5, 5.7, '#9cc6e0'], [14, 5.4, 3.5, 5.7, '#3a3d41'], [20.4, 6.2, 3.3, 5.3, '#f6f5f0']].forEach(([x, w, y0, y1, bg]) => { S.tab(' ', w, y1 - y0, x, (y0 + y1) / 2, 13.05, 0, { bg, fg: bg }); for (const k of [-0.42, 0, 0.42]) b.rod([x + k * w, -0.5, 12.95], [x + k * w, y1, 12.95], 0.05, 0x8a4038, 5); });
      T('AJ AUTO CHCE', 3.9, 0.52, -4.6, 5.25, '#25282c', '#f1f0ea'); T('BYŤ AKO NOVÉ', 3.9, 0.52, -4.6, 4.68, '#25282c', '#f1f0ea'); R(-4.6, 3, 3.7, 2.3, 0x4a4f55); R(-4.6, 2.55, 2.7, 0.55, 0xb9bec4); R(-4.45, 3.05, 1.5, 0.5, 0x8d949b); for (const k of [-0.85, 0.85]) R(-4.6 + k, 2.27, 0.5, 0.5, 0x1b1c1e);
      T('AUTOLESK', 3.2, 0.55, -4.6, 1.42, '#25282c', '#ffd84a'); T('RUČNÉ ČISTENIE ÁUT', 3.6, 0.3, -4.6, 0.88, '#25282c', '#f1f0ea');
      T('CHOČSTAV', 2.6, 0.62, 0.55, 5.1, '#f6f5f0', '#d23a34'); T('STAVIAME', 2.5, 0.55, 0.45, 4.3, '#f6f5f0', '#d23a34'); T('S ÚSMEVOM!', 2.9, 0.55, 0.65, 3.7, '#f6f5f0', '#d23a34'); R(3.1, 3, 1.6, 1.1, 0xe0cda9); R(3.1, 3.68, 1.9, 0.26, 0xb5312c); R(2.8, 2.9, 0.35, 0.5, 0x6d8fa6); R(3.5, 2.8, 0.3, 0.7, 0x7a5238); T('DOMY · STRECHY · PRESTAVBY', 4.9, 0.36, 1.7, 1.78, '#d23a34', '#ffffff');
      R(8, 4.25, 5.4, 0.75, 0x6f9a4a); R(7, 4.85, 1.2, 0.9, 0xf1f0ea); R(8.5, 4.95, 1.1, 1.1, 0xe6e2d8); for (const [x, y] of [[6.8, 4.95], [7.2, 4.95], [8.3, 5.1], [8.7, 5.1], [8.3, 4.7], [8.7, 4.7]]) R(x, y, 0.25, 0.22, 0x55707f); T('NOVÉ BYTY NA LIPTOVE', 3, 0.3, 9.1, 5.5, '#9cc6e0', '#1f3a55'); R(5.75, 5.5, 0.9, 0.4, 0xc23a32); T('REZIDENCIA TRI LIPY', 5.4, 0.48, 8, 3.74, '#2b2f33', '#ffffff');
      T('SLNEČNÉ ELEKTRÁRNE', 5.4, 0.4, 14, 5.5, '#f1f0ea', '#25282c'); T('LIPTO', 1.3, 0.6, 12.2, 4.65, '#3a3d41', '#ffffff'); T('SOLAR', 1.4, 0.6, 14.5, 4.65, '#3a3d41', '#ffffff'); b.rod([13.35, 4.65, 13.06], [13.35, 4.65, 13.11], 0.36, 0xd23a34, 14); R(16, 4.62, 1.15, 1.15, 0xffffff); for (let i = 0; i < 16; i++) if ((i * 7 + 3) % 5 < 3) R(15.58 + (i % 4) * 0.28, 4.2 + (i >> 2) * 0.28, 0.24, 0.24, 0x1b1c1e); T('MONTÁŽ · SERVIS · PORADENSTVO', 5.4, 0.3, 14, 3.66, '#f1f0ea', '#b5312c');
      R(21.5, 4.75, 4, 1.1, 0x4f9a3f); T('VÝKUP', 1.6, 0.46, 21.5, 5.02, '#4f9a3f', '#ffffff'); T('ŠROTU, KOVOV A PAPIERA', 3.8, 0.34, 21.5, 4.5, '#4f9a3f', '#ffffff'); b.rod([18.05, 4.75, 13.06], [18.05, 4.75, 13.11], 0.42, 0x4f9a3f, 14); T('ZBERKO', 1.35, 0.4, 18.75, 4.3, '#f6f5f0', '#3c7a32'); T('RUŽOMBEROK · DENNE 7 – 15', 3.4, 0.26, 21.5, 3.72, '#f6f5f0', '#555a5e'); }
    // východný štít: dva plagáty, tabuľa pod hrebeňom, odkvapy
    S.tab('LIETANIE PRE RADOSŤ', 6.6, 2.7, 24.3, 1.95, 8, Math.PI / 2, { bg: '#f3f2ec', fg: '#b5312c' }); S.tab('ŠKOLA LIETANIA', 6.2, 2.7, 24.3, 1.95, 1.2, Math.PI / 2, { bg: '#bcd3df', fg: '#25435a' }); S.tab('LETISKO LISKOVÁ', 7.4, 1.1, 24.3, 4.75, 4.85, Math.PI / 2, { bg: '#25282c', fg: '#ffd84a' }); kv(S, 24.2, 24.5, 3.7, 3.9, -2.6, 12.3, SIV);
    // západný štít s nápisom aeroklubu nad plochou strechou
    S.stit([[-7.03, 4.03, -2.6], [-7.03, 4.03, 12.3], [-7.03, 6.5, 4.85]], 0xf1f0ea); S.tab('AEROKLUB', 5.6, 0.95, -7.05, 4.75, 4.85, -Math.PI / 2, { bg: '#e6cf3c', fg: '#22252a' });
    // západné krídlo: vlnitý plech, päť svetlých garážových vrát, okno, predajňa s červenými rámami
    for (let z = -11; z < 11; z += 0.55) b.box(-14.83, F + 2, z, 0.05, 2.6, 0.07, 0xa3a8aa); for (let x = -14.6; x < -7.1; x += 0.55) b.box(x, F + 2, 11.03, 0.07, 2.6, 0.05, 0xa3a8aa);
    for (let i = 0; i < 5; i++) { const z = -9.6 + i * 2.75; b.box(-14.88, F + 1.3, z, 0.07, 2.5, 2.4, 0xc9cfd3); for (const e of [-1.22, 0, 1.22]) b.box(-14.93, F + 1.3, z + e, 0.04, 2.5, 0.06, 0x7d8589); } S.okno('Z', -14.8, 6, F + 1.75, 1.1, 1.3, { c: CER, mreza: 1 });
    for (const [x, z] of [[-14.8, 11], [-7.1, 11], [-14.8, -11.2]]) b.box(x, F + 1.65, z, 0.5, 3.3, 0.5, CER); kv(S, -14.9, -7, F + 2.75, F + 3.35, 10.9, 11.12, CER); kv(S, -14.95, -14.75, F + 2.95, F + 3.35, 4.2, 11, CER); S.tab('STREŠNÉ KRYTINY · PREDAJŇA', 6.6, 0.75, -10.9, F + 3.45, 11.14, 0, { bg: '#f1f0ea', fg: '#b5312c' }); for (const x of [-13.2, -8.6]) S.okno('S', 11.05, x, F + 1.75, 1.3, 1.35, { c: CER, mreza: 1 }); S.dvere('S', 11.05, -10.9, 1, 2.1, { c: 0x8a5a34, sklo: 1, r: CER }); kv(S, -12, -9.8, -0.5, F + 0.05, 11, 12.6, 0xa39d90);
    S.komin(-11.4, 5.8, R - 0.2, 4.95, { c: 0xa5563f, w: 0.7, d: 0.7 }); b.rod([-11.4, 4.9, 5.8], [-11.4, 6.2, 5.8], 0.09, 0x9aa1a2, 8); for (const [x, z, y] of [[0.5, -7.2, 6.2], [7.4, -4.6, 5.9]]) b.rod([x, R - 0.1, z], [x, y, z], 0.06, 0x9aa1a2, 6); b.box(4.2, 4, -5.6, 0.6, 0.6, 0.6, SIV);
    // riadiaca vežička: žltá šesťboká kabína na streche, červené zábradlie, anténa na trojnožke
    const X = 19.6, Z = -9.9, V = 6.3; b.rod([X, R - 0.1, Z], [X, R + 1.05, Z], 1.35, 0xe9b52c, 6).rod([X, R + 1, Z], [X, V - 0.4, Z], 1.24, 0x33434b, 6).rod([X, V - 0.45, Z], [X, V, Z], 1.35, 0xe9b52c, 6).rod([X, V, Z], [X, V + 0.08, Z], 1.5, 0xc9ccca, 6);
    for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3, x = X + Math.sin(a) * 1.27, z = Z + Math.cos(a) * 1.27; b.rod([x, R + 1, z], [x, V - 0.4, z], 0.11, 0xe9b52c, 5); } for (const a of [0, 2.1, 4.2]) b.rod([X + Math.sin(a) * 0.8, V, Z + Math.cos(a) * 0.8], [X, V + 1.2, Z], 0.03, 0xc9ccca, 5); b.rod([X, V + 0.9, Z], [X, V + 3.4, Z], 0.025, 0x8d9498, 5).rod([X, V + 1.1, Z], [X, V + 1.4, Z], 0.16, 0xeceae3, 8);
    for (const [x0, x1, z0, z1] of [[13.8, 18.4, -11.3, -11.2], [13.8, 13.9, -11.3, -8.4], [13.8, 18.4, -8.5, -8.4]]) { kv(S, x0, x1, R + 0.92, R + 1, z0, z1, CER); const l = Math.max(x1 - x0, z1 - z0), m = Math.round(l / 0.3); for (let k = 0; k <= m; k++) b.box(x0 + (x1 - x0) * k / m, R + 0.45, z0 + (z1 - z0) * k / m, 0.13, 0.95, 0.06, CER); }
    // vzorková stena krytín a vysoký pútač pri vjazde
    [0x2b2d30, 0x7a2f2a, 0xc9b48f, 0x6b4a35, 0x9e2f2a].forEach((c, i) => { b.box(-8, 1.5, 12.2 + i * 1.25, 0.14, 4, 1.22, c); for (let y = 0.4; y < 3.4; y += 0.38) b.box(-8.09, y, 12.2 + i * 1.25, 0.05, 0.05, 1.22, 0x1f2022); });
    b.box(-10.5, 3.6, 19.3, 0.3, 8.3, 1.9, 0xb9bdc0).box(-10.5, 3.6, 20.35, 0.36, 8.3, 0.24, CER); for (const s of [-1, 1]) { S.tab('PREDAJŇA', 1.7, 0.6, -10.5 + s * 0.17, 6.9, 19.3, s * Math.PI / 2, { bg: '#b5312c', fg: '#ffffff' }); S.tab('LISKOVÁ', 1.7, 0.5, -10.5 + s * 0.17, 3.2, 19.3, s * Math.PI / 2, { bg: '#e6e6e2', fg: '#25282c' }); }
    // záhrada za budovou: latkový plot, altánok, stoly s lavicami, betónový chodník
    latky(S, [[-18, -14.6], [-18, -30.5], [-11, -37.5], [16.5, -37.5], [22, -32], [22, -11.4]]); latky(S, [[-42, -23.6], [-23.5, -25.4]]); kv(S, 3.2, 14.6, -0.4, 0.07, -14.2, -13.2, 0xa39d90);
    for (const [x, z] of [[-14.6, -26.1], [-11, -26.1], [-14.6, -22.7], [-11, -22.7]]) b.box(x, 1, z, 0.14, 2.4, 0.14, 0x6d4a34); S.sedlo(0, -14.8, -10.8, -26.4, -22.4, 2, 3, { c: 0xb0452f, pe: 0.35, pr: 0.3, st: 0x8a5f3c }); for (const x of [-12.8, -11.4, -7.4, -3.4]) { const z = x === -12.8 ? -24.4 : -16.5; b.box(x, 0.72, z, 1.9, 0.06, 0.8, 0x7a5238).box(x, 0.35, z, 0.12, 0.7, 0.6, 0x5c4630); for (const e of [-0.75, 0.75]) b.box(x, 0.42, z + e, 1.9, 0.05, 0.3, 0x7a5238).box(x, 0.2, z + e, 1.5, 0.4, 0.08, 0x5c4630); }
    // živý plot pri západnom plote záhrady, stožiar so zástavou pri vežičke a červený kontajner pri východnom okraji (fotografia z plochy 10/2021, pohľad z cesty 8/2026)
    for (let z = -30; z < -15; z += 1.5) b.box(-18.75 + Math.sin(z * 2.3) * 0.12, 0.45 + Math.sin(z * 1.7) * 0.08, z + 0.75, 1.1, 1.9, 1.6, z % 3 ? 0x3e6a33 : 0x47743a);
    b.rod([12.6, -0.3, -14.9], [12.6, 7.2, -14.9], 0.05, 0xd8dadb, 6); [0xf1f0ea, 0x2c4f9e, 0xc23a32].forEach((c, i) => b.box(13.25, 6.95 - i * 0.26, -14.9, 1.25, 0.26, 0.03, c));
    kv(S, 53, 55.5, -0.3, 2.3, 15, 17.5, 0xb8352d); kv(S, 52.95, 55.55, 2.3, 2.38, 14.95, 17.55, 0x8e2a25);
    // karavan pri dvore, meteorologická búdka a dvojitá tabuľa pri ceste na východe
    kv(S, -28.6, -23.4, 0.15, 2.35, -23, -20.8, BIEL); kv(S, -28.62, -23.38, 1.2, 1.35, -23.02, -20.78, SIV); for (const x of [-27, -25]) b.box(x, 1.65, -20.78, 1, 0.5, 0.05, 0x33434b); b.rod([-26, 0.05, -23.03], [-26, 0.05, -20.77], 0.32, 0x26282a, 10);
    for (const [x, z] of [[59.6, 13.7], [60.4, 13.7], [59.6, 14.3], [60.4, 14.3]]) b.box(x, 0.4, z, 0.08, 2.2, 0.08, BIEL); b.box(60, 1.75, 14, 0.95, 0.7, 0.75, BIEL).box(60, 2.15, 14, 1.35, 0.08, 1.1, KRV); for (let y = 1.48; y < 2.05; y += 0.1) b.box(60, y, 14.39, 0.85, 0.02, 0.02, 0xb9b6ad);
    const c = Math.cos(0.6), q = Math.sin(0.6), T = (u, v = 0) => [69 + u * c + v * q, 20 - u * q + v * c]; for (const u of [-3, -1, 1, 3]) for (const v of [-0.25, -1.5]) { const [x, z] = T(u, v); b.rod([x, -2, z], [x, v < -1 ? 4.7 : 7.3, z], 0.12, 0x5a3a2e, 6); } for (const u of [-3, 3]) { const [x, z] = T(u, -1.5), [x1, z1] = T(u, -0.25); b.rod([x, 4.6, z], [x1, 6.5, z1], 0.06, 0x5a3a2e, 5); }
    [['SEZÓNA OD 25 €', '#c23a32', '#ffffff'], ['ŠŤASTNÚ CESTU', '#b5312c', '#ffffff']].forEach(([t, bg, fg], i) => { const [x, z] = T(i ? 1.95 : -1.95); S.tab(t, 3.8, 2.7, x, 5.95, z, 0.6, { bg, fg }); }); S.svetlo(-14.9, F + 3, 3.9, 1); S.svetlo(10, F + 3, -11.3); S.svetlo(24.4, F + 3.4, 4.85, 1);
  },
});

/** západný rad: búda, hangár aeroklubu a plechové sklady pri hranici letiska */
export const letiskoBudy = blok({
  nazov: 'Hangár letiska Lisková', druh: 'hangár', holy: 1, p, os: OS, podlazia: 1, nm: 491.7, zem: 0, dominanta: 1200, stred: [-53, -18],
  obrys: [[-59, -51.6], [-44.5, -51.6], [-44.5, 17.4], [-59, 17.4]], plochy: [[-60, -44, -52.5, 17.5, 0]],
  F: 0.05, st: { OM: 0xd9cfb8, SOK: 0x8d8a82, LEM: 0x4c4540, KR: 0x9aa3a6, RAM: 0x5c666b },
  D: [[-58.3, -46.6, -51.3, -44, 3.3, 's', { r: 0.25, bez: 'NSZV', kr: 0x7c4a45, pe: 0.25, pr: 0.2 }], // búda s hnedočervenou strechou
    [-58.4, -44.8, -42.3, -22.8, 3.2, 's', { r: 0.95, c: 0xdad9d2, cs: 0xdad9d2, bez: 'NSZV', kr: 0x9aa1a4, pe: 0.3, pr: 0.35 }], // hangár: biely plech, odkvap 3,2 m, hrebeň 4,2 m
    [-57.4, -51.1, -22.4, -15, 2.4, 'p', { c: 0xc3c8c8, bez: 'NSZV', lem: 0xc9cdcd, pe: 0.1, lh: 0.2 }], [-57, -51.6, -14.5, -11.6, 2.5, 'p', { c: 0xb9c2c6, bez: 'NSZV', lem: 0xb5bdc1, pe: 0.1, lh: 0.2 }],
    [-56.7, -48.4, -11.4, -4.1, 2.5, 's', { r: 0.6, c: 0xa9a08c, bez: 'NSZV', kr: 0x6f7678, pe: 0.2, pr: 0.2 }], [-54, -50, -3.8, -0.9, 2.4, 'p', { c: 0x8a7350, bez: 'NSZV', lem: 0x7a684c, pe: 0.1, lh: 0.2 }], [-54.8, -50, -0.2, 3.1, 2.2, 'p', { c: 0xb98a55, bez: 'NSZV', lem: 0xa88253, pe: 0.1, lh: 0.2 }],
    [-55, -49.4, 4, 10.4, 2.6, 'p', { c: 0xaeb4b5, bez: 'NSZV', lem: 0x8f979a, pe: 0.1, lh: 0.2 }], [-53, -49.4, 10.6, 17, 3.6, 'p', { c: 0x6e7679, bez: 'NSZV', lem: 0x50575a, pe: 0.1, lh: 0.2 }]],
  e: (S, { F }) => {
    const b = S.b, H = -44.8, m = -32.55; // čelo hangára do letiska: biele posuvné plechové vráta, stredné pole otvorené, nad nimi tmavý lem strechy
    b.box(H + 0.03, F + 1.55, m - 1.5, 0.05, 3.1, 8.6, 0x2a2c2d); for (const [z, w] of [[m - 7.6, 3.6], [m + 4.6, 3.6], [m + 7.9, 3]]) { b.box(H + 0.1, F + 1.55, z, 0.07, 3.05, w, 0xe9e8e2); for (let k = -w / 2 + 0.3; k < w / 2; k += 0.45) b.box(H + 0.15, F + 1.55, z + k, 0.03, 3, 0.05, 0xcfcfc8); }
    b.box(H + 0.12, F + 3.2, m, 0.16, 0.22, 19.4, 0x4b4f51).box(H + 0.12, F + 0.04, m, 0.1, 0.08, 19.4, 0x6b7073).box(H + 1, -0.45, m, 2.2, 1, 13, 0xa39d90);
    for (const [x0, x1, z0, z1, h, c] of [[-57.4, -51.1, -22.4, -15, 2.4, 0xc9cdcd], [-57, -51.6, -14.5, -11.6, 2.5, 0xb5bdc1], [-54, -50, -3.8, -0.9, 2.4, 0x7a684c], [-54.8, -50, -0.2, 3.1, 2.2, 0xa88253], [-55, -49.4, 4, 10.4, 2.6, 0x8f979a]]) kv(S, x0, x1, F + h + 0.2, F + h + 0.26, z0, z1, c); // plechové strechy
    const dv = (x, z, w, h, c) => { b.box(x + 0.04, F + h / 2 + 0.05, z, 0.08, h, w, c); b.box(x + 0.1, F + h / 2, z + w * 0.4, 0.05, 0.16, 0.05, 0x26282a); }; dv(-46.6, -47.6, 3, 2.6, 0xb7a98c); for (const [x, z, w, c] of [[-51.1, -20, 2.4, 0x9ba4a8], [-51.1, -17, 1, 0x9ba4a8], [-51.6, -13, 1, 0x7f898e], [-48.4, -7.8, 2.4, 0x7a5238], [-50, -2.3, 0.9, 0x5c4630], [-50, 1.5, 0.9, 0x7a5238], [-49.4, 7, 2.2, 0x848c8f], [-49.4, 14, 2.4, 0x565d60]]) dv(x, z, w, 2, c);
    { const x0 = -56.9, x1 = -48.2, y = (z) => F + 2.5 + 0.6 * (1 - (z + 7.75) / 3.65) + 0.15; b.quad([x0, y(-7.75), -7.75], [x0, y(-3.95), -3.95], [x1, y(-3.95), -3.95], [x1, y(-7.75), -7.75], 0xa8503c); } // južná polovica strechy skladu je červená
    for (const z of [11, 14.6, 18.2, 21]) b.rod([-54.6, -1, z], [-54.6, 7.6, z], 0.1, 0x6b7276, 6); for (const s of [-1, 1]) { S.tab('LETISKO LISKOVÁ', 5.2, 2.6, -54.6 + s * 0.14, 6.7, 13.7, s * Math.PI / 2, { bg: '#1f4a86', fg: '#ffffff' }); S.tab('VYHLIADKOVÉ LETY', 5.2, 2.6, -54.6 + s * 0.14, 6.7, 19, s * Math.PI / 2, { bg: '#e6cf3c', fg: '#22252a' }); }
  },
});

/** drevený stánok so syrom na krajnici cesty */
export const letiskoStanok = blok({
  nazov: 'Stánok pri letisku Lisková', druh: 'stánok', holy: 1, p, os: OS, podlazia: 1, nm: 495, zem: 0, dominanta: 700, stred: [-35, 20],
  obrys: [[-38.6, 17], [-31.6, 17], [-31.6, 22.8], [-38.6, 22.8]], plochy: [[-39.5, -30.5, 16.5, 24.4, 0]],
  F: 0.1, st: { OM: 0x5a3a28, SOK: 0x4a3022, KR: 0x7a3f35, LEM: 0x4a2c20, RAM: 0x9e2f2a, OD: 0x5a3a28 },
  D: [[-38.2, -32, 17.4, 22.3, 2.4, 'q', { r: 1.2, bez: 'NSZV' }]],
  e: (S, { F }) => {
    const b = S.b, z = 22.3; for (let y = 0.35; y < 2.4; y += 0.26) { b.box(-35.1, F + y, z + 0.05, 6.3, 0.06, 0.06, 0x432a1d); for (const x of [-38.25, -31.95]) b.box(x, F + y, 19.85, 0.06, 0.06, 4.9, 0x432a1d); } // zruby
    S.okno('S', z, -33.9, F + 1.45, 2.6, 1.2, { n: 3, p: 0, c: CER }); S.okno('S', z, -36.6, F + 1.45, 1.2, 1.2, { c: CER }); b.box(-35.1, F + 0.78, z + 0.35, 5.6, 0.06, 0.6, 0x6d4a34); S.tab('SYROVÉ ŠPECIALITY', 2.6, 0.5, -35.1, F + 2.5, z + 0.12, 0, { bg: '#b5312c', fg: '#ffffff' });
    for (const s of [-1, 1]) S.tab('OVČÍ SYR', 2.4, 1.3, -35.1 + s * 0.05, F + 4.75, 20.4, s * Math.PI / 2, { bg: '#b5312c', fg: '#ffffff' }); for (const e of [-1.1, 1.1]) b.rod([-35.1, F + 3.4, 20.4 + e], [-35.1, F + 5.4, 20.4 + e], 0.04, 0x3a3d3e, 5); // tabuľa na hrebeni
    b.box(-35.1, F + 4.35, 22, 0.36, 0.4, 0.8, BIEL).box(-35.1, F + 4.65, 22.45, 0.24, 0.3, 0.3, BIEL); for (const [x, y] of [[-35.22, 21.75], [-34.98, 21.75], [-35.22, 22.25], [-34.98, 22.25]]) b.box(x, F + 4, y, 0.08, 0.4, 0.08, BIEL); // drevená ovečka
    [0xb98a55, 0xa8743f, 0xc79a63, 0x9a6a3a, 0xb98a55].forEach((c, i) => b.rod([-37.3 + i * 0.62, F, z + 0.95], [-37.3 + i * 0.62, F + 0.36, z + 0.95], 0.24, c, 10)); // košíky
    for (const y of [0.45, 0.95]) b.rod([-31, y, 23.2], [-27.4, y - 0.5, 22.6], 0.07, 0x6d4a34, 5); for (const [x, k, h] of [[-31, 23.2, 1.2], [-29.2, 22.9, 0.9], [-27.4, 22.6, 0.7]]) b.box(x, h / 2 - 0.5, k, 0.16, h + 1, 0.16, 0x6d4a34); for (const x of [-27, -20.6]) b.box(x, 0, 22.3, 0.14, 2.8, 0.14, 0x2f7a45); S.svetlo(-35.1, F + 2.15, z + 0.1, 1);
  },
});

/** bod stavby [x, z] → [dĺžka, šírka] × 1e7 pre okolie (autá, zvodidlo) */
const geo = (x, z) => { const e = HANGAR[0] + x * OS[0] - z * OS[1], n = HANGAR[1] - (x * OS[1] + z * OS[0]); return [Math.round((REF[0] + e / L) * 1e7), Math.round((REF[1] + n / 111250) * 1e7)]; };
/** zaparkované autá na štrkovom dvore a oceľové zvodidlo pri ceste východne od haly (pohľad z cesty 8/2026, letecká snímka 2018) */
letiskoLiskova.okolie = () => ({
  auta: [[-35.5, -8.2, 74, 2, 0xb8352d], [-35.5, -5.4, 74, 0, 0xd9dcde], [-35.5, -2.6, 74, 1, 0x2c3f6b], [-35.5, 0.4, 74, 1, 0x4a4f55], [-17.6, -6, 254, 0, 0xe8e6df], [-17.6, -3.1, 254, 2, 0x6d7478], [-17.6, 2.4, 254, 0, 0x1f2326]].map(([x, z, a, k, c]) => ({ p: geo(x, z), a, k, c })),
  zvodidla: [{ t: 'plech', p: [[26, 27.1], [60, 27.1], [95, 27.1], [125, 27.1]].map((q) => geo(...q)) }],
});
