// Banská Bystrica: vysoká kamenná hala s farebnými oknami medzi piliermi a hodinami, po stranách žlté poschodové krídla s vyššími koncami.
// Pôdorys je z OpenStreetMap, vzhľad od koľají aj od mesta podľa verejných fotografií. Vitráže a okrídlené koleso sú vlastné jednoduché kresby.
// Os x = západ pozdĺž koľají, z = od koľají na sever k mestu (prvá koľaj je na -10,3), počiatok je juhovýchodný roh.
import * as THREE from 'three';
import { stavebnica } from './stavebnica.js';

const F = 0.35, ZL = 0xe9dfb6, KA = 0xcfc8ba, SV = 0xe3dfd3, PI = Math.PI;
/** farebné sklo: náhodné tabuľky v spodnej polovici */
const sklo = (g, w, h) => { let s = 11; const r = () => ((s = (s * 16807) % 2147483647) / 2147483647), P = ['#3f6f8a', '#8a4a3a', '#b08a3a', '#4a7a55', '#6a5a80', '#2f4a5a']; for (let j = 0; j < 40; j++) for (let i = 0; i < 6; i++) { g.fillStyle = j < 20 ? (r() > 0.8 ? '#2f4452' : '#26323a') : P[Math.floor(r() * 6)]; g.fillRect(i * w / 6, j * h / 40, w / 6, h / 40); } g.strokeStyle = '#1c2022'; g.lineWidth = w * 0.02; for (let i = 0; i <= 6; i++) { g.beginPath(); g.moveTo(i * w / 6, 0); g.lineTo(i * w / 6, h); g.stroke(); } for (let j = 0; j <= 20; j++) { g.beginPath(); g.moveTo(0, j * h / 20); g.lineTo(w, j * h / 20); g.stroke(); } };
function postav(nazov, textMat) {
  const S = stavebnica({ F, OM: ZL, SOK: 0x9b9282, vs: 0.8, RAM: 0x5a4a40, LEM: 0xc9c0a4, DR: 0x5a4438 }, textMat), { b, okno, dvere } = S, W = 105.9, D = 17.2, T = nazov.toUpperCase(), M = { bg: '#2549a0' };
  // krídla a vyššie konce
  for (const [x0, x1] of [[13, 35.6], [70.2, 93]]) { S.stena(x0, x1, 0, D, F + 8); S.plocha(x0, x1, 0, D, F + 8, { h: 0.35 }); for (const [d, k] of [['N', 0], ['S', D]]) { S.rad(d, k, x0 + 0.4, x1 - 0.4, F + 6.1, 1.4, 1.8, 7); for (let i = 0; i < 7; i++) { const x = x0 + 1.9 + i * 3.14; i === 3 ? dvere(d, k, x, 1.8, 2.7, { sklo: 1 }) : okno(d, k, x, F + 2.2, 1.6, 1.9); } } }
  for (const [x0, x1, e, d] of [[0, 13, 0, 'Z'], [93, W, W, 'V']]) { S.stena(x0, x1, -0.4, D, F + 9.4); S.plocha(x0, x1, -0.4, D, F + 9.4, { h: 0.45, pe: 0.5 }); for (const [q, k] of [['N', -0.4], ['S', D]]) for (const y of [2.2, 6.6]) S.rad(q, k, x0 + 0.8, x1 - 0.8, F + y, 1.5, 2, 4); for (const y of [2.2, 6.6]) S.rad(d, e, 1, D - 1, F + y, 1.5, 2, 5); b.box((x0 + x1) / 2, F + 4.5, D / 2 - 0.2, x1 - x0 + 0.12, 0.2, D + 0.52, 0xcfc49c); S.tab(T, 6, 0.85, e + (e ? 0.1 : -0.1), F + 8.7, D / 2, e ? PI / 2 : -PI / 2, M); }
  // hala
  { const x0 = 35.6, x1 = 70.2, z1 = 22.6, h = F + 14; S.stena(x0, x1, 0.3, 20.7, h, KA); S.plocha(x0, x1, 0.3, 20.7, h, { h: 0.35, pe: 0.15, c: SV }); S.stena(x0, x1, 20.7, z1, F + 4.6, KA);
    for (const [k, s, sm] of [[20.7, 1, 0], [0.3, -1, PI]]) { for (let i = 0; i < 8; i++) { const x = 43.4 + i * 2.72; S.obr(1.95, 7.2, 256, sm, x, F + 9, k + s * 0.05, sklo); } for (let i = 0; i <= 8; i++) b.box(42.04 + i * 2.72, F + 9.1, k + s * 0.35, 0.62, 8.2, 0.7, SV); }
    // hodiny a názov na strane mesta (pri pohľade od mesta je +x vpravo)
    for (let i = 0; i < 12; i++) { const a = i * PI / 6; b.box(67 + Math.sin(a) * 1.15, F + 10.4 + Math.cos(a) * 1.15, 20.78, i % 3 ? 0.12 : 0.2, i % 3 ? 0.12 : 0.36, 0.1, 0x3a3632); } b.rod([67, F + 10.4, 20.8], [67.5, F + 10.9, 20.8], 0.06, 0x3a3632, 4).rod([67, F + 10.4, 20.8], [66.2, F + 10.6, 20.8], 0.045, 0x3a3632, 4); for (const [i, t] of ['ŽELEZNIČNÁ', 'STANICA', 'BANSKÁ', 'BYSTRICA'].entries()) S.tab(t, t.length * 0.44, 0.62, 38.9, F + 11.7 - i * 0.8, 20.74, 0, { bg: '#cfc8ba', fg: '#4a453e' });
    { const y = h + 1.5, c = 53; let pr = null; for (let i = 0; i <= 16; i++) { const a = i * PI / 8, q = [c + Math.cos(a) * 0.8, y + Math.sin(a) * 0.8, 20]; if (pr) b.rod(pr, q, 0.12, 0x2f4f9a, 5); pr = q; } for (let i = 0; i < 3; i++) b.rod([c - 0.7, y + 0.5 - i * 0.35, 20], [c - 3 + i * 0.5, y + 0.9 - i * 0.35, 20], 0.09, 0x2f4f9a, 5); b.rod([c, h, 20], [c, y - 0.7, 20], 0.06, 0x6d7276, 5); }
    S.krov(x0 - 6, x1 + 6, 22.5, 26, F + 4.3, { l: 0xb9b3a4, pod: 0x8f887b, st: 0x8f887b, Z: [25.4], k: 6, h: 0.5, r: 0.15 }); for (let i = 0; i < 9; i++) { const x = x0 + 2.4 + i * 3.75; i % 2 ? dvere('S', z1, x, 2.4, 2.9, { sklo: 1 }) : okno('S', z1, x, F + 2.1, 2.9, 2.6, { n: 3, par: 0 }); } for (let i = 0; i < 8; i++) { const x = x0 + 2.6 + i * 4.2; i % 3 === 1 ? dvere('N', 0.3, x, 2.4, 2.9, { sklo: 1 }) : okno('N', 0.3, x, F + 2.2, 2.4, 2.2, { n: 2 }); } }
  S.krov(13, 93, -4.6, -0.05, F + 4.2, { l: 0x8f887b, c: 0x5f5a53, pod: 0xa39c8d, st: 0x5a524b, Z: [-3.7], k: 6.4, h: 0.45, r: 0.14 }); S.tab(T, 6, 0.85, 53, F + 5.25, -4.4, PI, M); for (let i = 0; i < 8; i++) S.lavicka(18 + i * 10, -0.8, { w: 2.2 }); for (const x of [26, 52, 80]) S.kos(x, -3); S.dlazba(-1, W + 1, -5.8, 0.4, { c: 0x968f84, k: 3 }); S.dlazba(13, 93, D, 28, { c: 0x968f84, k: 3 }); return S.von();
}
export const bystrica = {
  nazov: 'Banská Bystrica', p: [191640876, 487353035], os: [-0.96095, 0.27673], podlazia: 2, zem: 0.25,
  casti: [[0, 105.9, -0.4, 17.2], [13, 93, -4.5, -0.4], [35.6, 70.2, 17.2, 26]], obrys: [[0, 0], [105.9, 0], [105.9, 17.5], [70.2, 17.5], [70.2, 22.8], [35.6, 22.8], [35.6, 17.3], [0, 17]], plocha: [-2, 108, -5.9, 28.4], stred: [53, 9], dosah: 60,
  perony: { dlazba: 0x968f84, hrana: 0xa39b8c, bok: 0x6f685c, pas: [0xe6e2d6, 0x6b645a], krok: 1.2 }, dlazba: [-1, 106.9, -5.8, 0, F], postav,
};
