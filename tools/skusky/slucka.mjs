// node tools/skusky/slucka.mjs   (výpočet loopingu bez prehliadača: koľko sekúnd strmého letu treba, rýchlosť hlavou dole, preťaženie, či krídlo prepadne)
import { krokKridla, KRIDLO } from '../../src/lietanie.js';
function let_(drz, kr = {}) { const T = { x: 0, y: 1000, z: 0, a: 0, r: 0, p: 0, v: 11, vz: -1 }; let t = 0, faza = 0, max = 0, min = 99, hl = 0, vst = 0, pad = 0;
  for (; t < 40; t += 0.02) { let f = faza === 0 ? 1 : faza === 1 ? -1 : 0; if (faza === 0 && t >= drz) { faza = 1; vst = T.v; } krokKridla(T, 0.02, { f, H: 500, kridlo: kr });
    if (faza === 1) { if (T.lpa) { max = Math.max(max, T.g); if (Math.cos(T.lp) < -0.9) { hl = 1; min = Math.min(min, T.v); } } if (T.pad) pad = 1; if (!T.lpa && t > drz + 1) break; if (hl && Math.cos(T.lp) > 0.9) faza = 2; } }
  return { drz, vst: +vst.toFixed(1), hlavouDole: hl, vHore: +min.toFixed(1), g: +max.toFixed(1), pad, t: +(t - drz).toFixed(1), y: Math.round(T.y - 1000), v: +T.v.toFixed(1) }; }
for (const d of [1.5, 2.2, 2.5, 3, 5]) console.log('rogalo', JSON.stringify(let_(d)));
const V = { vt: 25, vmin: 18, vmax: 49, kles: 0.85, klz: 28, obrat: 0.62 }; for (const d of [5, 7, 10]) console.log('blanik', JSON.stringify(let_(d, V)));
// odozva: za aký čas je náklon 0,3 rad
{ const T = { x: 0, y: 1000, z: 0, a: 0, r: 0, p: 0, v: 11, vz: -1 }; let t = 0; while (T.r < 0.3 && t < 5) { krokKridla(T, 0.02, { r: 1, H: 500 }); t += 0.02; } console.log('náklon 0,3 rad za', t.toFixed(2), 's'); }
