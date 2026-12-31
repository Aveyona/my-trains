// Bratislava hlavná stanica: dlhá krémová budova pri koľajach z nízkych krídel a vyšších pavilónov s valbovými strechami, za ňou k mestu hala z 80. rokov s lomenými bielymi pásmi.
// Pôdorys a výšky striech sú z laserového skenovania (© ÚGKK SR), vzhľad haly a strany od koľají podľa verejných fotografií. Rozdelenie okien historickej budovy je odhad, znaky a reklamy sú vynechané.
// Nástupištia so strechami, stánkami a tabuľami sú v blava-nastupistia.js. Trať klesá na východ, preto má každá časť budovy vlastnú výšku dlažby F.
// Os x = juhovýchod pozdĺž koľají, z = od koľají na juhozápad k mestu (prvá koľaj je asi na -6), počiatok je severozápadný roh.
import { TYCE } from '../../build.js';
import { stavebnica } from './stavebnica.js';
import { nastupistia, PREKAZKY, KRYTE } from './blava-nastupistia.js';

const OM = 0xe4d6ae, SV = 0xe6e2d8, SK = 0x46545a, RI = 0xcfc3a0, ZEM = -0.35;
/** časti budovy: x0, x1, z0, z1, dlažba pri nástupišti, vrch steny, vrch strechy (0 = plochá so zábradlím), počet osí okien */
const CASTI = [[0, 14.5, 1.4, 13, 0.34, 12.8, 13.9, 4], [14.5, 48.4, 1.9, 13, 0.27, 9.2, 0, 11], [48.4, 63.5, 1.4, 24.6, 0.15, 12.8, 15.7, 5], [63.5, 126, 1.9, 18, 0.02, 9.3, 0, 20], [126, 141, 1.4, 24.6, -0.18, 12.9, 17, 5], [141, 161, 1.9, 17, -0.28, 8.7, 0, 6]];
const HALA = [[63.3, 27], [68, 44.5], [83.4, 60], [106, 60], [121.8, 44], [121.8, 27]];
/** nápis na hale: modré písmená na bielych doskách */
const PISMENA = (g, w, h) => { const T = [...'BRATISLAVA HLAVNÁ STANICA'], d = w / T.length; g.clearRect(0, 0, w, h); g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = `700 ${Math.round(h * 0.8)}px Arial, sans-serif`; T.forEach((c, i) => { if (c === ' ') return; g.fillStyle = '#eceae2'; g.fillRect(d * i + d * 0.08, 0, d * 0.84, h); g.fillStyle = '#2f5fa8'; g.fillText(c, d * (i + 0.5), h * 0.54, d * 0.74); }); };

function postav(nazov, textMat) {
  const farby = { OM, SOK: 0x8f8776, vs: 0.8, RAM: 0xefebe0, LEM: RI, KR: 0x6b4a40, DR: 0x4a4038 }, H = stavebnica({ ...farby, F: -0.1 }, textMat), { b } = H, malo = TYCE.hrube, M = { bg: '#2f6fb0' };
  // ---------------------------------------------------------------- historická budova
  for (const [x0, x1, z0, z1, F, ye, yr, n] of CASTI) {
    const S = stavebnica({ ...farby, F, k: H }, textMat), { okno, dvere, na } = S, xm = (x0 + x1) / 2, zm = (z0 + z1) / 2, w = x1 - x0, d = z1 - z0, juh = z1 < 27 && !(x0 === 63.5);
    S.stena(x0, x1, z0, z1, ye); if (ZEM < F - 0.4) b.box(xm, F - 0.9, zm, w + 0.06, 1, d + 0.06, 0x8f8776);
    b.box(xm, F + 5.2, zm, w + 0.18, 0.26, d + 0.18, RI).box(xm, ye - 0.1, zm, w + (yr ? 0.9 : 0.5), 0.34, d + (yr ? 0.9 : 0.5), RI);
    // prízemie s oblúkovými oknami, nad ním jeden alebo dva rady
    const rady = ye > 11 ? [[7, 1.9], [10.7, 1.7]] : [[7, 1.9]];
    for (const [s, k] of [['N', z0], ['S', z1]]) { if (s === 'S' && !juh) continue; for (let i = 0; i < n; i++) { const x = x0 + w * (i + 0.5) / n; if (i % 4 === 2) dvere(s, k, x, 1.7, 2.7, { sklo: 1 }); else okno(s, k, x, F + 2.2, 1.35, 2.5); i % 4 === 2 ? na(s, k, x, F + 3.3, 0.03, 1.7, 0.95, 0.08, SK) : na(s, k, x, F + 3.74, 0.03, 1.5, 0.5, 0.08, 0xefebe0); if (!malo) { na(s, k, x, F + 4.12, 0.05, 1.9, 0.16, 0.14, RI); na(s, k, x, F + 4.2, 0.07, 0.26, 0.42, 0.18, RI); } for (const [y, h] of rady) { okno(s, k, x, F + y, 1.15, h); if (!malo) na(s, k, x, F + y + h / 2 + 0.24, 0.06, 1.6, 0.14, 0.18, RI); } } }
    for (const [s, k, vid] of [['Z', x0, x0 === 0 || yr], ['V', x1, x1 === 161 || yr]]) if (vid) for (let z = z0 + 2.2; z < z1 - 1; z += 3.4) for (const [y, h] of rady) if (yr && x0 ? y > 9 || z > 19 : 1) okno(s, k, z, F + y, 1.15, h);
    if (yr) w > d ? S.valba(x0, x1, z0, z1, ye, yr, { pe: 0.5 }) : S.valba(z0, z1, x0, x1, ye, yr, { pe: 0.5, os: 1 });
    else { // plochá strecha, okolo murované zábradlie so stĺpikmi
      S.plocha(x0, x1, z0, z1, ye, { h: 0.22 }); for (const z of juh ? [z0, z1] : [z0]) { b.box(xm, ye + 1.16, z, w, 0.16, 0.34, RI); for (let i = 0; i <= n; i++) b.box(x0 + w * i / n, ye + 0.68, z, 0.6, 1.1, 0.42, OM); if (!malo) for (let i = 0; i < n; i++) for (let j = 1; j < 6; j++) b.box(x0 + w * (i + j / 6) / n, ye + 0.62, z, 0.14, 0.84, 0.14, RI); }
      for (let i = 1; i < n; i += 5) S.komin(x0 + w * i / n, zm, ye, ye + 1.9, { c: 0xcfc0a0, w: 0.9, d: 0.7 });
    }
  }
  { // stredná veža s čelom k mestu, z haly z nej vidno len vrch
    const S = stavebnica({ ...farby, F: 0, k: H }, textMat); H.stena(63.6, 125.9, 18, 24.5, 5.4); H.plocha(63.6, 125.9, 18.2, 24.5, 5.4, { h: 0.2, pe: 0 }); /* nízka časť medzi krídlom a halou */ H.o.kvader(83, 106.5, 9.3, 12.7, 11.5, 27, OM); S.valba(83, 106.5, 11.5, 25, 12.8, 16, { pe: 0.4 }); b.box(94.75, 12.6, 19, 24.2, 0.3, 15.8, RI);
    H.o.kvader(78.6, 111, 0, 17.3, 24.6, 29.4, OM); b.box(94.8, 17.4, 27, 33.2, 0.36, 5.6, RI).box(94.8, 10.2, 27, 32.7, 0.3, 5.1, RI); for (const x of [81.4, 108.2]) b.box(x, 18.1, 27, 4.6, 1.2, 4.6, OM).box(x, 18.8, 27, 5, 0.2, 5, RI); b.box(94.8, 18.5, 27, 7, 2, 3.4, OM).box(94.8, 19.6, 27, 7.5, 0.24, 3.9, RI);
    for (let i = 0; i < 9; i++) { const x = 80.4 + i * 3.6; for (const [d, k] of [['S', 29.4], ['N', 24.6]]) if (d === 'S' || x < 82 || x > 108) S.okno(d, k, x, 14, 1.3, 3.2, { par: !malo }); } for (let i = 0; i < 6; i++) S.okno('N', 11.5, 85 + i * 3.9, 11.2, 1.2, 1.5);
    b.rod([94.8, 20.4, 29], [94.8, 20.4, 29.3], 0.95, 0x7f8a80, 18).rod([94.8, 20.4, 28.9], [94.8, 20.4, 29.4], 0.25, 0x5f6a60, 10); for (const s of [-1, 1]) H.stit([[94.8 + s * 0.8, 20.2, 29.15], [94.8 + s * 2.7, 21.4, 29.15], [94.8 + s * 2.2, 20.5, 29.15], [94.8 + s * 0.9, 19.9, 29.15]], 0x7f8a80); // okrídlené koleso
  }
  // ---------------------------------------------------------------- hala k mestu
  { const F = -0.1, K = [-1, -1, -0.35, 0.35, 1, 1], O = (e) => HALA.map(([x, z], i) => [x + K[i] * e, i === 2 || i === 3 ? z + e : z]), q2 = (p, q, r, s, c) => { b.quad(p, q, r, s, c); b.quad(s, r, q, p, c); }, pas = (e0, y0, e1, y1, c) => { const A = O(e0), B = O(e1); for (let i = 1; i < A.length; i++) q2([A[i - 1][0], F + y0, A[i - 1][1]], [A[i][0], F + y0, A[i][1]], [B[i][0], F + y1, B[i][1]], [B[i - 1][0], F + y1, B[i - 1][1]], c); }, dosk = (e, y, c) => { const A = O(e).map(([x, z]) => [x, F + y, z]); H.stit(A, c); };
    H.stena(66, 121, 24, 43, F + 9.3); H.stena(76, 113.5, 43, 49.5, F + 9.3); dosk(-0.6, -0.02, 0x9c978c);
    // prízemie: presklené steny so stĺpikmi
    pas(-1.4, -0.3, -1.4, 3.5, 0x8d9698); { const A = O(-1.3); for (let i = 1; i < A.length; i++) { const [a, c] = A[i - 1], [x, z] = A[i], n = Math.max(1, Math.round(Math.hypot(x - a, z - c) / (malo ? 3 : 1.5))); for (let k = 0; k <= n; k++) b.box(a + (x - a) * k / n, F + 1.8, c + (z - c) * k / n, 0.12, 3.6, 0.12, 0x3f4548); for (const y of [0.3, 2.7]) b.rod([a, F + y, c], [x, F + y, z], 0.05, 0x3f4548, 4); } } for (const x of [88.2, 94.7, 101.2]) { b.box(x, F + 1.4, 58.9, 3.6, 2.8, 0.3, 0x2f3336); H.dvere('S', 59.05, x, 2.8, 2.5, { sklo: 1, c: 0x3f4548 }); } H.tab('VCHOD', 2.6, 0.5, 94.7, F + 3.1, 59.12, 0, M);
    // spodný biely pás šikmo von, pás okien, horný pás
    dosk(0.2, 3.5, 0xb9b5aa); pas(0.2, 3.5, 2.4, 5.1, SV); pas(2.4, 5.1, 1.9, 5.7, SV); dosk(1.9, 5.7, 0xc9c5ba); pas(-0.2, 5.7, -0.2, 7.7, SK); { const A = O(-0.1); for (let i = 1; i < A.length; i++) { const [a, c] = A[i - 1], [x, z] = A[i], n = Math.max(1, Math.round(Math.hypot(x - a, z - c) / (malo ? 3.8 : 1.9))); for (let k = 0; k <= n; k++) b.box(a + (x - a) * k / n, F + 6.7, c + (z - c) * k / n, 0.14, 2, 0.14, 0x2f3336); } } dosk(1, 7.7, 0xb9b5aa); pas(1, 7.7, 3.2, 9.3, SV); pas(3.2, 9.3, 2.8, 10, SV); dosk(2.7, 9.6, 0x9fa3a3); pas(2.7, 9.6, 2.7, 10, 0xb5b0a4);
    // osemboká presklená kupola
    { const n = 8, R = 8, r = 4.6, B = (q, y, i) => { const a = Math.PI / 8 + i * Math.PI * 2 / n; return [94.8 + Math.cos(a) * q, y, 38.6 + Math.sin(a) * q]; }; for (let i = 0; i < n; i++) { q2(B(R, 9.4, i), B(R, 9.4, i + 1), B(r, 11.7, i + 1), B(r, 11.7, i), 0x7f979f); const v = B(0, 12.9, 0); H.stit([B(r, 11.7, i), B(r, 11.7, i + 1), v], 0x8fa6ad); b.rod(B(R, 9.45, i), B(r, 11.75, i), 0.07, 0xdadcd8, 4).rod(B(r, 11.75, i), v, 0.06, 0xdadcd8, 4).rod(B(R, 9.55, i), B(R, 9.55, i + 1), 0.12, 0xdadcd8, 4); } }
    H.obr(28, 1.3, 1024, 0, 94.7, F + 11.3, 59.8, PISMENA); b.box(94.7, F + 10.5, 59.7, 28.4, 0.14, 0.14, 0x6d7276); for (let i = 0; i < 6; i++) b.rod([82 + i * 5.1, F + 9.6, 58.6], [82 + i * 5.1, F + 10.5, 59.7], 0.06, 0x6d7276, 4); for (let i = 0; i < 5; i++) H.svetlo(85.5 + i * 4.6, F + 3.45, 59.2, 1);
    // nízky prístavok na východe
    H.stena(122, 144.6, 33, 47, 4.4); H.plocha(122, 144.6, 33, 47, 4.4, { h: 0.3 }); for (let i = 0; i < 7; i++) i % 3 === 1 ? H.dvere('S', 47, 124.2 + i * 3, 1.8, 2.5, { sklo: 1 }) : H.okno('S', 47, 124.2 + i * 3, F + 1.9, 2, 1.8); for (let i = 0; i < 4; i++) H.okno('V', 144.6, 35 + i * 3.4, F + 1.9, 1.8, 1.6);
  }
  H.dlazba(72, 120, 57, 68, { c: 0xa9a497, k: malo ? 0 : 3, y: ZEM + 0.08 }); for (const x of [80, 95, 110]) H.nizka(x, ZEM + 0.08, 66, 1, 7);
  // okrúhla búdka s červenou strechou na západnom konci
  { const x = -45, z = -9.8, y = 0.5; b.rod([x, y - 1, z], [x, y + 2.9, z], 2.4, 0xd9d2bd, 20).rod([x, y + 1, z], [x, y + 2.3, z], 2.43, SK, 20).rod([x, y + 2.9, z], [x, y + 3.1, z], 2.9, 0x9c3a2e, 20); const n = 20; for (let i = 0; i < n; i++) { const a = i * Math.PI * 2 / n, c = (i + 1) * Math.PI * 2 / n; H.stit([[x + Math.cos(a) * 2.9, y + 3.1, z + Math.sin(a) * 2.9], [x + Math.cos(c) * 2.9, y + 3.1, z + Math.sin(c) * 2.9], [x, y + 4.4, z]], 0xa8402f); } }
  nastupistia(H); return H.von();
}
export const blava = {
  nazov: 'Bratislava hlavná stanica', p: [171052683, 481592824], os: [0.82343, 0.56742], podlazia: 4, zem: ZEM,
  casti: [[63.5, 126, 1.4, 24.6], [0, 48.4, 1.4, 13], [48.4, 63.5, 1.4, 24.6], [126, 141, 1.4, 24.6], [141, 161, 1.4, 17], [64, 121.5, 24, 44.5], [80, 109, 44.5, 59], [122, 144.6, 33, 47], [-47.2, -42.8, -12, -7.6], ...PREKAZKY],
  obrys: [[0, 1.4], [161, 1.4], [161, 17], [144.6, 24.6], [144.6, 47], [121.8, 47], [106, 60], [83.4, 60], [68, 44.5], [63.3, 27], [48.4, 24.6], [48.4, 13], [0, 13]], plocha: [-2, 163, 2.3, 68], stred: [96, 25], dosah: 70,
  perony: { dlazba: 0xa39c8f, hrana: 0xb3ad9f, bok: 0x5f5a52, pas: [0xe6c43a, 0x2f2e2b], krok: 0.8, strechy: KRYTE }, postav,
};
