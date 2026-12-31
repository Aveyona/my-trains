// Kontajnerové prekladisko Žilina pri Bratislavskej ceste: spevnená plocha pozdĺž koľají, hromady námorných kontajnerov, dva čelné prekladače, osvetľovacie stožiare a plot pri ceste.
// Miesta a výšky hromád sú z laserového merania (© ÚGKK SR, CC BY 4.0), vyrába ich tools/prekladisko-zilina.py. Prekladače stoja približne tam, kde na leteckej snímke (© GKÚ Bratislava, NLC, CC BY 4.0).
// Odhad: farby jednotlivých kontajnerov, tvar prekladačov, výška stožiarov a plota. Bez nápisov a log firiem.
import * as THREE from 'three';
import { Stavbar as Builder } from '../../build.js';
import { Mur } from '../stanice/spolocne.js';
import { USEKY } from './udaje-prekladisko-zilina.js';

const FARBY = [0xa8452f, 0x274f86, 0xb9562f, 0x8f2f2b, 0x3a6f9c, 0xc99a2e, 0x2f6d57, 0xa9adab, 0x7e3b2c, 0x24405f, 0xc46a35, 0x6fa3a0], ZL = 0xe0ad18, TM = 0x2b2f31, SI = 0x9aa0a1, SK = 0x22303a;
const V = 2.62, S = 1.21, dl = (d) => (d === 12 ? 6.09 : 3.03), nah = (a, b, c) => { const x = Math.sin(a * 12.9898 + b * 78.233 + c * 37.719) * 43758.5453; return x - Math.floor(x); };
const novy = () => ({ G: new THREE.Group(), b: new Builder(), o: new Mur(1.1), t: new Mur(0.62), svetla: [], lampy: [] });
const tien = (c, k) => new THREE.Color(c).multiplyScalar(k).getHex();

/** kontajner so stredom u, v a spodkom y; bok = [sever, juh] a cela = [západ, východ]: steny, ktoré nezakrýva sused */
function kontajner(b, u, y, v, L, c, bok, cela, dvere) {
  const h = V - 0.04, tm = tien(c, 0.72); b.box(u, y + h / 2, v, 2 * L, h, 2 * S, c);
  for (const s of [-1, 1]) if (bok[s < 0 ? 0 : 1]) { // vlnitý plech zdiaľky: tmavšie zvislé pásy
    const z = v + s * (S + 0.012), n = Math.round(L * 1.5), p = (2 * L - 0.4) / n; for (let i = 0; i < n; i++) { const a = u - L + 0.2 + (i + 0.25) * p, e = a + p * 0.45, Q = [[a, y + 0.2, z], [e, y + 0.2, z], [e, y + h - 0.16, z], [a, y + h - 0.16, z]]; if (s < 0) Q.reverse(); b.quad(...Q, tm); }
  }
  for (const s of [-1, 1]) if (cela[s < 0 ? 0 : 1]) {
    const x = u + s * (L + 0.012), q = (a, e, y0, y1, f) => { const Q = [[x, y0, e], [x, y0, a], [x, y1, a], [x, y1, e]]; if (s < 0) Q.reverse(); b.quad(...Q, f); };
    if (s === dvere) { q(v - 0.02, v + 0.02, y + 0.12, y + h - 0.1, TM); for (const k of [-0.75, -0.3, 0.3, 0.75]) q(v + k - 0.03, v + k + 0.03, y + 0.1, y + h - 0.08, SI); } else for (const k of [-0.9, -0.45, 0, 0.45, 0.9]) q(v + k - 0.1, v + k + 0.1, y + 0.2, y + h - 0.16, tm);
  }
}
/** čelný prekladač: podvozok na veľkých kolesách, kabína, šikmý výsuvný výložník s rámom na kontajner; s = kam pozerá (1 východ) */
function prekladac(b, u, v, s) {
  const X = (d) => u + s * d; b.box(u, 1.45, v, 6.6, 1.1, 2.6, ZL).box(X(-3.4), 1.7, v, 1.6, 1.8, 3.2, ZL).box(X(-4.22), 1.7, v, 0.06, 1.1, 2.6, TM); b.box(X(-1.1), 2.9, v, 1.8, 1.9, 1.5, SK).box(X(-1.1), 3.92, v, 2, 0.14, 1.7, ZL);
  for (const z of [-1, 1]) { for (const [d, w] of [[2.4, 1.1], [-2.6, 0.7]]) b.rod([X(d), 0.85, v + z * 1.35], [X(d), 0.85, v + z * (1.35 + w)], 0.85, TM, 14).rod([X(d), 0.85, v + z * (1.36 + w)], [X(d), 0.85, v + z * (1.4 + w)], 0.4, ZL, 10); b.rod([X(0.4), 1.9, v + z * 1.05], [X(1.8), 4.9, v + z * 0.35], 0.14, SI, 8); }
  const A = [X(-3.4), 3.3, v], C = [X(4.6), 7.6, v]; b.rod(A, [X(1.6), 5.98, v], 0.42, ZL, 4).rod([X(1.2), 5.77, v], C, 0.3, ZL, 4).rod(C, [X(4.6), 5.4, v], 0.2, TM, 8).box(X(4.6), 5.3, v, 1.1, 0.4, 1.2, ZL).box(X(4.6), 5.0, v, 0.5, 0.3, 11.6, ZL); for (const z of [-5.9, 5.9]) b.box(X(4.6), 4.9, v + z, 2.3, 0.34, 0.24, ZL);
}
const PREKLADACE = { 4: [[48, 5, 1], [104, 1.6, -1]] };

export const PREKLADISKO_ZILINA = USEKY.map((q, k) => {
  const { l, w, o, h } = q, U = l / 2, W = w / 2, juh = Math.max(...h.map((x) => x[1])) + 1.9, H = h.map(([u, v, d, n]) => [u - U, v - W, dl(d), n]), sever = o.map((v, i) => [i * l / 4 - U, v - W]), J = juh - W;
  const sus = (u, v, y) => H.some((a) => a[3] > y && Math.abs(a[1] - v) < 0.6 && Math.abs(a[0] - u) < a[2] - 0.3), casti = [], P = [Math.round(q.p[0] + (U * q.os[0] - W * q.os[1]) / 72760 * 1e7), Math.round(q.p[1] - (U * q.os[1] + W * q.os[0]) / 111200 * 1e7)];
  for (const a of H) { const c = casti.find((x) => Math.abs(x[0] - (a[0] - a[2])) < 0.4 && Math.abs(x[1] - (a[0] + a[2])) < 0.4 && a[1] - S - x[3] < 0.5 && x[2] - a[1] - S < 0.5); if (c) { c[2] = Math.min(c[2], a[1] - S); c[3] = Math.max(c[3], a[1] + S); } else casti.push([a[0] - a[2], a[0] + a[2], a[1] - S, a[1] + S]); }
  const obrys = [...sever, [U, J], [-U, J]];
  return { nazov: 'Kontajnerové prekladisko Žilina', druh: 'prekladisko', p: P, os: q.os, podlazia: 1, nm: q.nm, zem: 0, oblast: 1, stred: [0, 0], obrys, povrch: [{ pts: obrys, farba: '#77767a', maska: '#000000' }], casti,
    postav() {
      const g = novy(), { b } = g; H.forEach(([u, v, L, n], i) => { for (let y = 0; y < n; y++) {
        const bok = [-2.5, 2.5].map((d) => !sus(u - L + 1, v + d, y) || !sus(u + L - 1, v + d, y)), cela = [-1, 1].map((s) => !sus(u + s * (L + 1), v, y)); if (!bok[0] && !bok[1] && !cela[0] && !cela[1] && y < n - 1) continue; // zo všetkých strán zakrytý
        kontajner(b, u, y * V + 0.05, v, L, FARBY[Math.floor(nah(k, i, y) * FARBY.length)], bok, cela, nah(i, y, k) > 0.5 ? 1 : -1); } });
      for (const [u, v, s] of PREKLADACE[k] || []) prekladac(b, u - U, v - W, s);
      if (k < 5) { // plot a stožiare pri ceste
        for (let u = -U; u < U; u += 3) b.box(u, 1, J - 0.3, 0.07, 2, 0.07, SI); for (const y of [0.3, 1.1, 1.9]) b.box(0, y, J - 0.3, l, 0.05, 0.04, SI);
        for (let u = -U + 18; u < U; u += 46) { b.rod([u, -0.5, J - 0.75], [u, 14, J - 0.75], 0.13, SI, 8).box(u, 14, J - 1.2, 1.6, 0.16, 0.5, SI); g.lampy.push([u, 13.8, J - 1.4]); g.svetla.push([u, 13.88, J - 1.2, 1.4, 0.4]); }
      }
      return g;
    } };
});
