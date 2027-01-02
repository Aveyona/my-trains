// Účinok oblakov na let. Samostatný modul bez väzby na Three.js. Druhy sú v src/oblaky-druhy.js, modely (kusy) v src/oblaky-modely.js.
import { druhOblaku, mnozstvo } from './oblaky-druhy.js';
const hex = (t) => parseInt(t.slice(1), 16);
const med = (x, a, b) => Math.max(a, Math.min(b, x)), hl = (a, b, x) => { const k = med((x - a) / (b - a), 0, 1); return k * k * (3 - 2 * k); };
export { kusy } from '../oblaky-modely.js';
/** nakoľko objekt oblaku pôsobí v bode: r = vzdialenosť od stredu, 1 vnútri, k okraju klesá; mn = množstvo 0–100 (chýba = 100) */
export const silaOblaku = (u, r) => (1 - hl(u.r * 0.7, u.r, r)) * (u.kr / 100);
/** stúpanie pod oblakom v m/s: m = výška nad morom, zem = výška zeme, r = vzdialenosť od stredu. Pod kopou stúpa do jej spodku, búrkový oblak nasáva až do vrchu. */
export function stupPod(u, r, m, zem) {
  const D = druhOblaku(u.q), W = D.uc.stup; if (!W || r >= u.r) return 0;
  if (D.tvar === 'veza') return m > u.vrch ? 0 : W * (1 - hl(u.r * 0.25, u.r * 0.7, r)) * hl(zem, u.dno, m);
  if (m > u.dno + 80) return 0; const n = Math.max(0, m - zem), jadro = 1 - hl(u.r * 0.2, u.r * 0.75, r), pole = u.r >= 700 ? 0.5 + 0.5 * Math.sin(r / 260 + (u.p[0] % 7)) : 1; // vo veľkom poli kôp sa stúpanie strieda s klesaním
  return W * mnozstvo(u) * (u.kr / 100) * jadro * Math.max(-0.3, pole) * hl(120, 450, n) * (1 - hl(u.dno - 60, u.dno + 80, m));
}
