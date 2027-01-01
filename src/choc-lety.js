// Let rogalistu nad Predným Chočom: rozbeh, krúženie popri hrebeni v stúpaní nad južným svahom, pristátie na čistine a znova štart. Dráha sa raz vypočíta jednoduchým letom vo vetre a potom sa len prehráva podľa spoločného času, preto ju všetci hráči vidia rovnako.
// Súradnice: východ a juh v metroch od miesta rozbehu, výška v m n. m., uhol ako v hre (0 = sever, π = juh).
const uhol = (a) => Math.atan2(Math.sin(a), Math.cos(a)), med = (x, a, b) => Math.max(a, Math.min(b, x));
export const HSTART = 1184; // m n. m. miesta rozbehu
const VIETOR = -6, KRUZI = 560, DOSAH = 380; // m/s na sever; koľko sekúnd krúži; ako ďaleko na východ a na západ
/** vráti { n, p: [x, z, h, a, r, v] po sekundách, od: sekunda odlepenia, dol: sekunda dosadnutia } */
export function let1() {
  const P = [], DT = 0.25, V = 11; let x = 0, z = 0, h = HSTART, a = Math.PI, v = 0, r = 0, t = 0, faza = 0, odl = 0, dol = 0, s = 1; const uloz = () => { if (Math.round(t / DT) % 4 === 0) P.push(x, z, h, a, r, v); };
  /** kurz k bodu s opravou na bočný vietor; toc = 1 cez východ na juh, −1 opačne, 0 najkratšie */
  const kurz = (X, Z, toc = 0) => { const D = Math.hypot(X - x, Z - z) || 1, ex = (X - x) / D, ez = (Z - z) / D, b = med(-VIETOR * ex / v, -0.7, 0.7) /* vietor kolmo na smer */, c = Math.sqrt(1 - b * b), hx = ex * c - ez * b, hz = ez * c + ex * b; let u = uhol(Math.atan2(-hx, -hz) - a); if (toc && Math.abs(u) > 1.6 && Math.sign(u) !== toc) u = toc * 2; r += (med(-u * 1.3, -0.5, 0.5) - r) * DT * 1.5; return D; };
  for (; t < 1500; t += DT) {
    if (faza === 0) { v = Math.min(6, v + 2.4 * DT); z += v * DT; h -= v * DT * 0.49; if (v >= 6) { faza = 1; odl = t; v = V; } uloz(); continue; }
    if (faza === 1) { kurz(0, 400); h += 0.4 * DT; if (z > 110) faza = 2; }
    else if (faza === 2) { const D = kurz(s * DOSAH, 150, s > 0 ? 1 : -1); if (D < 60) s = -s; const c = 1335 + 45 * Math.sin(t / 70); h += med((c - h) * 0.03, -0.9, 1.5) * DT; if (t > KRUZI && s > 0 && x < -200) faza = 3; } // ďalej od svahu sa otáča cez juh
    else if (faza === 3) { const D = kurz(-150, 330); h += med((1235 - h) * 0.06, -2.6, 0.5) * DT; if (D < 60) faza = 4; }
    else if (faza === 4) { const D = kurz(0, 230); h += med((1205 - h) * 0.08, -2.4, 0.5) * DT; if (D < 55) faza = 5; }
    else if (faza === 5) { const D = kurz(0, 8), c = HSTART - 4 + D * 0.09; v += (8.5 - v) * DT * 0.3; h += med((c - h) * 0.3, -2.2, 1) * DT; if (D < 12) { faza = 6; dol = t; h = HSTART - 4; v = 4; r = 0; } } // do svahu, dobehne hore
    else { v = Math.max(0, v - 1.6 * DT); if (v > 0) { x -= Math.sin(a) * v * DT; z -= Math.cos(a) * v * DT; } else { a += med(uhol(Math.PI - a), -0.4 * DT, 0.4 * DT); if (Math.abs(uhol(Math.PI - a)) < 0.02) { uloz(); break; } } uloz(); continue; }
    a -= 9.81 * Math.tan(r) / Math.max(6, v) * DT; x -= Math.sin(a) * v * DT; z += (-Math.cos(a) * v + VIETOR) * DT; uloz();
  }
  return { n: P.length / 6, p: Float32Array.from(P), od: odl, dol, kon: faza === 6 };
}
let L = null; export const dajLet = () => (L ||= let1());
export const KOLO = 780; // s od štartu po ďalší štart, zvyšok si pilot na kopci oddýchne
/** miesto v dráhe v čase t (s od rozbehu) */
export function bod(l, t, o = {}) { const i = Math.max(0, Math.min(l.n - 2, Math.floor(t))), f = Math.max(0, Math.min(1, t - i)), q = (j) => l.p[i * 6 + j], w = (j) => l.p[i * 6 + 6 + j], m = (j) => q(j) + (w(j) - q(j)) * f; o.x = m(0); o.z = m(1); o.h = m(2); o.a = q(3) + uhol(w(3) - q(3)) * f; o.r = m(4); o.v = m(5); return o; }
/** let, ktorý práve beží: { t = s od rozbehu } alebo null, keď pilot oddychuje na kopci */
export function terazLeti(cas) { const t = ((cas % KOLO) + KOLO) % KOLO; return t > dajLet().n + 3 ? null : { t }; }
