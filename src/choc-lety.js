// Lety rogalistov a paraglajdistov z Predného Choča na lúku letiska Lisková. Dráha sa raz vypočíta jednoduchým letom (kĺzanie, krúženie v stúpavom prúde, klesanie a pristátie) a potom sa len prehráva podľa spoločného času, preto ju všetci hráči vidia rovnako.
// Súradnice: východ a juh v metroch od miesta rozbehu, výška v m n. m., uhol ako v hre (0 = sever, π = juh).
import { cislo, nah } from './plan-aut.js';
import { ROZBEH, PRISTATIE, SKALY } from './choc-udaje.js';

const KX = Math.cos(ROZBEH[1] * Math.PI / 180) * 111320, KY = 111250, od = ([lo, la]) => [(lo - ROZBEH[0]) * KX, -(la - ROZBEH[1]) * KY], uhol = (a) => Math.atan2(Math.sin(a), Math.cos(a));
export const HLP = 490.5, HSTART = 1184; // m n. m.: lúka na pristátie a miesto rozbehu
const CIEL = od(PRISTATIE), S1 = od(SKALY[0]);
/** druh 0 = rogalo, 1 = padák; vráti { n, p: [x, z, h, a, r, v] po sekundách, od: sekunda odlepenia, dol: sekunda dosadnutia } */
export function let1(druh) {
  const P = [], V = druh ? 9.5 : 11.5, KLES = druh ? 1.2 : 1.1, DT = 0.25, NAK = druh ? 0.35 : 0.5; let x = 0, z = 0, h = HSTART, a = Math.PI, v = 0, r = 0, t = 0, faza = 0, odl = 0, dol = 0, tf = 0; const kam = (X, Z) => Math.atan2(-(X - x), -(Z - z)), uloz = () => { if (Math.round(t / DT) % 4 === 0) P.push(x, z, h, a, r, v); };
  const priamo = (X, Z, vh) => { const u = uhol(kam(X, Z) - a); r += (Math.max(-NAK, Math.min(NAK, -u * 1.4)) - r) * DT * 1.5; h += vh * DT; }, kruh = (vh, X, Z, R) => { /* doľava okolo osi */ const d = Math.hypot(x - X, z - Z) || 1, u = uhol(kam(X, Z) + (d > R ? -Math.PI / 2 * R / d : -Math.PI / 2 - Math.min(0.5, (R - d) / R)) - a); r += (Math.max(-NAK, Math.min(NAK, -u * 1.4 - V * V / (9.81 * R) * (d < R * 1.6 ? 1 : 0))) - r) * DT * 1.5; h += vh * DT; };
  const F = [CIEL[0] + 10, CIEL[1] - (druh ? 260 : 380)], K = [CIEL[0] + 40, CIEL[1] - (druh ? 420 : 560)];
  for (; t < 2400; t += DT, tf += DT) {
    if (faza === 0) { v = Math.min(V * 0.8, v + (druh ? 2.2 : 3) * DT); h -= v * DT * 0.49; if (v >= V * 0.8) { faza = 1; odl = t; tf = 0; } }
    else if (faza === 1) { v += (V - v) * DT * 0.4; if (tf < 14) h -= 0.6 * DT; else priamo(S1[0], S1[1], -KLES); if (Math.hypot(S1[0] - x, S1[1] - z) < 120) { faza = 2; tf = 0; } } // rovno od svahu, až potom k skalám
    else if (faza === 2) { kruh(1.7 + 0.5 * Math.sin(tf / 20), S1[0], S1[1], 85); if (h > (druh ? 1440 : 1400) && Math.abs(uhol(kam(...K) - a)) < 0.3) { faza = 3; tf = 0; } }
    else if (faza === 3) { priamo(K[0], K[1], -KLES); if (Math.hypot(K[0] - x, K[1] - z) < 110) { faza = 4; tf = 0; } }
    else if (faza === 4) { const zv = h - HLP - (druh ? 62 : 78); kruh(-Math.min(2.4, Math.max(0.7, zv * 0.05)), K[0], K[1], 80); if (zv < 8 && Math.abs(uhol(kam(...F) - a)) < 0.25) { faza = 5; tf = 0; } }
    else if (faza === 5) { priamo(F[0], F[1], -KLES); if (Math.hypot(F[0] - x, F[1] - z) < 40) { faza = 6; tf = 0; } }
    else if (faza === 6) { const d = Math.max(4, Math.hypot(CIEL[0] - x, CIEL[1] - z)); priamo(CIEL[0], CIEL[1], -Math.min(3, (h - HLP) / (d / v))); if (h - HLP < 0.25 || d < 7) { h = HLP; faza = 7; dol = t; } }
    else { h = HLP; r *= 0.8; v = Math.max(0, v - 3 * DT); if (v <= 0) { uloz(); break; } }
    if (faza && faza < 7) a -= 9.81 * Math.tan(r) / Math.max(5, v) * DT; x -= Math.sin(a) * v * DT; z -= Math.cos(a) * v * DT; uloz();
  }
  return { n: P.length / 6, p: Float32Array.from(P), od: odl, dol, kon: faza === 7 };
}
const L = []; export const dajLet = (d) => (L[d] ||= let1(d));
export const KOLA = [{ kolo: 1620, posun: 0, sanca: 0.75 }, { kolo: 1380, posun: 640, sanca: 0.85 }]; // kto často štartuje
/** miesto v dráhe v čase t (s od rozbehu) */
export function bod(l, t, o = {}) { const i = Math.max(0, Math.min(l.n - 2, Math.floor(t))), f = Math.max(0, Math.min(1, t - i)), q = (j) => l.p[i * 6 + j], w = (j) => l.p[i * 6 + 6 + j], m = (j) => q(j) + (w(j) - q(j)) * f; o.x = m(0); o.z = m(1); o.h = m(2); o.a = q(3) + uhol(w(3) - q(3)) * f; o.r = m(4); o.v = m(5); return o; }
/** let, ktorý práve beží: { t = s od rozbehu (záporné = chystá sa), kto = číslo pilota } alebo null */
export function terazLeti(d, cas) { const K = KOLA[d], T = cas - K.posun, e = Math.floor(T / K.kolo), k = cislo(e, d, 4177); if (nah(k, 1) > K.sanca) return null; const t = T - e * K.kolo - 40 - nah(k, 2) * 120, l = dajLet(d); return t > l.n + 70 ? null : { t, kto: k }; }
