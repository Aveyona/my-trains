// Dráhy, rolovacie dráhy a stojiská letísk Košice a Poprad na zemi. Domy z mapy ostávajú, bez stromov je len pás okolo dráh.
// Kreslia sa do povrchu krajiny ako dráha v Liskovej, terén sa nemení. Osi a plochy: OpenStreetMap (src/letiska-plochy.js), značenie dráh je zjednodušené.
import { stavebnica } from '../stanice/stavebnica.js';
import { spolu } from './film.js';
import { DRAHY, LETISKA } from '../../letiska-start.js';
import * as P from '../../letiska-plochy.js';

const ASF = '#56595a', ROL = '#63666a', BET = '#8f9190', BIEL = '#e8e8e2', N = '#000000', TR = '#d80000';
function letisko(id, nm) {
  const A = LETISKA[id], K = Math.cos(A.la * Math.PI / 180) * 111320, b = ([lo, la]) => [(lo - A.lo) * K, -(la - A.la) * 111250], plo = P[id.toUpperCase()], povrch = [], uzemia = [];
  for (const q of plo.stoj) povrch.push({ pts: q.map(b), farba: BET, maska: N }); for (const q of plo.rol) povrch.push({ ciara: q.map(b), w: id === 'kosice' ? 18 : 12, farba: ROL, maska: N });
  for (const d of DRAHY[id]) {
    const a = b(d.a), c = b(d.b), l = Math.hypot(c[0] - a[0], c[1] - a[1]), u = [(c[0] - a[0]) / l, (c[1] - a[1]) / l], na = (s, n) => [a[0] + u[0] * s - u[1] * n, a[1] + u[1] * s + u[0] * n], ciara = (s0, s1, n, w, farba, maska = N) => povrch.push({ ciara: [na(s0, n), na(s1, n)], w, farba, maska }), o = d.w / 2 + 35;
    uzemia.push([na(-60, -o), na(l + 60, -o), na(l + 60, o), na(-60, o)]); if (d.tr) { for (const k of [-1.5, -0.5, 0.5, 1.5]) ciara(0, l, k * d.w / 4, d.w / 4, Math.abs(k) > 1 === k > 0 ? '#7c9447' : '#6f893e', '#c00000'); continue; }
    ciara(0, l, 0, d.w, ASF); for (const s of [-1, 1]) ciara(0, l, s * (d.w / 2 - 1), 0.9, BIEL); for (let s = 90; s < l - 110; s += 50) ciara(s, s + 30, 0, 0.9, BIEL); // kraje a prerušovaná os
    for (const e of [0, 1]) { const S = (s) => (e ? l - s : s); for (let n = 3; n < d.w / 2 - 3; n += 3.6) for (const k of [-1, 1]) ciara(S(6), S(36), k * n, 1.8, BIEL); for (const k of [-1, 1]) ciara(S(300), S(345), k * 8, 5, BIEL); } // prah a zameriavacie polia
  }
  return { nazov: A.n + ', dráhy', druh: 'letisková dráha', holy: 1, p: [A.lo, A.la].map((q) => Math.round(q * 1e7)), os: [1, 0], podlazia: 1, nm, zem: 0, oblast: 1, stred: [0, 0], dosah: 60, obrys: [[-1, -1], [1, -1], [1, 1], [-1, 1]], casti: [], uzemia, povrch,
    postav: (nazov, textMat) => { const S = stavebnica({ F: 0 }, textMat); S.b.box(0, -8, 0, 0.3, 0.3, 0.3, 0x8a8a80); return spolu(S); } }; // model nemá nič nad zemou, kameň je hlboko pod dráhou
}
export const drahyKosice = letisko('kosice', 229), drahyPoprad = letisko('poprad', 717);
