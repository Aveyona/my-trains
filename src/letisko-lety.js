// Prevádzka letiska Lisková: lietadlo Cessna s nápisom Chmelko robí cez deň okruhy nad dolinou, občas pristane vírnik „milan bez mapy“ a po chvíli odletí.
// Poloha sa počíta zo spoločného času servera, preto ju všetci hráči vidia rovnako a nič sa o nej neposiela. Kreslí ich src/lietadla.js.
import { nah } from './plan-aut.js';
import { REF, HANGAR, OS } from './letisko-udaje.js';

export const KOLO = 1500; // s: jeden okruh Cessny a po ňom miesto pre vírnik
export const KX = Math.cos(REF[1] * Math.PI / 180) * 111320, KY = 111250;
/** súradnice stavby [x, z] → metre [východ, sever] od vzťažného bodu */
export const zoStavby = ([u, v]) => [HANGAR[0] + u * OS[0] - v * OS[1], HANGAR[1] - u * OS[1] - v * OS[0]];
/** zem na letisku mierne stúpa na východ, m n. m. */
const zem = (E) => Math.max(488.6, Math.min(493, 490.6 + E * 0.0042));

/** let z bodov [východ, sever, výška nad letiskom, rýchlosť m/s]; body spojí hladkou krivkou a spočíta čas */
function trasa(B) {
  const n = B.length - 1, K = 24, cr = (u, j) => { const i = Math.min(n - 1, Math.floor(u)), f = u - i, q = (k) => B[Math.max(0, Math.min(n, i + k))][j], a = q(-1), b = q(0), c = q(1), d = q(2); return b + 0.5 * f * (c - a + f * (2 * a - 5 * b + 4 * c - d + f * (3 * (b - c) + d - a))); };
  const T = [0]; for (let k = 1; k <= n * K; k++) { const u = k / K, w = (k - 1) / K, d = Math.hypot(cr(u, 0) - cr(w, 0), cr(u, 1) - cr(w, 1)), i = Math.min(n - 1, Math.floor(w)), f = (u + w) / 2 - i, v = Math.max(0.8, B[i][3] + (B[i + 1][3] - B[i][3]) * f); T.push(T[k - 1] + d / v); }
  return { cas: T[n * K], bod: (t) => { let a = 0, b = n * K; t = Math.max(0, Math.min(T[b], t)); while (b - a > 1) { const c = (a + b) >> 1; if (T[c] <= t) a = c; else b = c; } const g = (i) => T[Math.max(0, Math.min(n * K, i))], h = T[b] - T[a] || 1, f = (t - T[a]) / h, m0 = Math.min(3, 2 * h / (g(b) - g(a - 1) || h)), m1 = Math.min(3, 2 * h / (g(b + 1) - g(a) || h)), f2 = f * f, f3 = f2 * f, p = (f3 - 2 * f2 + f) * m0 + 3 * f2 - 2 * f3 + (f3 - f2) * m1, u = Math.min(n, (a + p) / K), E = cr(u, 0), N = cr(u, 1); return [REF[1] + N / KY, REF[0] + E / KX, zem(E) + 1.44 + Math.max(0, cr(u, 2))]; } };
}
const z = (u, v, s, h = 0) => [...zoStavby([u, v]), h, s];
/** bod dráhy 06R: s = metre od západného prahu, n = odstup vľavo (sever) */
const DR = Math.hypot(814.7, 459.6), dr = (s, h, v, n = 0) => [-389.4 + 814.7 / DR * s - 459.6 / DR * n, -250.9 + 459.6 / DR * s + 814.7 / DR * n, h, v];

const ROLOVAT = [z(-32, -49, 0.8), z(-18, -53, 2), z(6, -62, 4), z(60, -100, 6), z(110, -160, 6), z(150, -206, 5), dr(4, 0, 3), dr(24, 0, 4)], SPAT = [dr(150, 0, 7, 8), dr(60, 0, 6, 12), z(170, -236, 5), z(120, -185, 6), z(60, -112, 6), z(10, -78, 5), z(-25, -68, 4), z(-39, -57, 2.5), z(-32, -49, 0.8)];
const ODLET = [dr(80, 0, 14), dr(190, 0, 24), dr(300, 0.6, 29), dr(420, 9, 31), dr(620, 27, 33), dr(900, 55, 35)], PRISTAT = [dr(-2300, 150, 36), dr(-1500, 98, 33), dr(-800, 52, 31), dr(-300, 18, 29), dr(-60, 5, 28), dr(60, 1, 26), dr(140, 0, 23), dr(280, 0, 13), dr(400, 0, 5), dr(430, 0, 2.5, 6), dr(400, 0, 4, 11), dr(300, 0, 7, 10)];
let CH = null, MI = null;
/** Cessna: rolovanie, vzlet na východ, okruh severom ponad trať a pristátie od Ružomberka */
export const chmelko = () => (CH ||= trasa([...ROLOVAT, ...ODLET, dr(1500, 130, 39), dr(2300, 220, 42, 150), dr(2650, 262, 43, 800), dr(2100, 280, 44, 1350), dr(900, 280, 44, 1400), dr(-900, 270, 44, 1400), dr(-2300, 240, 42, 1330), dr(-3000, 200, 39, 720), dr(-2850, 172, 37, 180), ...PRISTAT, ...SPAT]));
const STOJI = 210; // s, koľko vírnik stojí pri hangári
/** vírnik: priletí od Ružomberka, zaroluje k hangáru, postojí a odletí na východ */
export const milan = () => {
  if (MI) return MI; const v = 0.8, st = (B) => B.map(([E, N, h, s]) => [E, N, h, s * v]), P = trasa(st([dr(-6500, 330, 34, 500), dr(-5000, 300, 34, 250), dr(-3600, 235, 34), ...PRISTAT.slice(0, 7), dr(200, 0, 8), dr(230, 0, 2.5, 6), dr(200, 0, 5, 11), ...SPAT.slice(1, 6), z(-16, -60, 3), z(-10, -46, 1)])), O = trasa(st([z(-10, -46, 1), z(0, -56, 2), z(24, -72, 4), ...ROLOVAT.slice(3), dr(80, 0, 16), dr(170, 0.5, 26), dr(300, 16, 29), dr(600, 55, 32), dr(1500, 160, 35), dr(3500, 300, 36, -100), dr(6500, 360, 36, -500)]));
  return (MI = { cas: P.cas + STOJI + O.cas, bod: (t) => (t < P.cas ? P.bod(t) : O.bod(t - P.cas - STOJI)), stoji: (t) => t > P.cas && t < P.cas + STOJI });
};
/** od ktorej sekundy kola letí vírnik a ktoré kolá sú preň */
export const MILAN_OD = 560, prideMilan = (k) => nah(k, 4711, 7) < 0.4;

/** [šírka, dĺžka, výška] Cessny; keď neletí, stojí na stojisku. den(t) = je vidno na lietanie? */
export function polohaChmelko(t, den) { const k = Math.floor(t / KOLO), c = chmelko(); return c.bod(den(k * KOLO + 200) ? t - k * KOLO : 0); }
export function polohaMilan(t, den) { const k = Math.floor((t - MILAN_OD) / KOLO), s = t - MILAN_OD - k * KOLO, m = milan(); return prideMilan(k) && s < m.cas && den(k * KOLO + MILAN_OD + 400) ? m.bod(s) : null; }
/** letí Cessna práve teraz? (pre tabuľu na letisku a skúšky) */
export const chmelkoLeti = (t, den) => { const k = Math.floor(t / KOLO); return den(k * KOLO + 200) && t - k * KOLO < chmelko().cas; };
