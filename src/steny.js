// Protihlukové steny: v údajoch okolia trate sú to betónové ploty s inou výškou než bežný plot (tools/okraj.py). Obyčajný plot stojí na teréne,
// stena popri koľaji alebo ceste však ide v ich výške: na moste po jeho okraji, na násype po jeho korune. Prehľad stien vypíše tools/protihlukove.py.
import { GROUND_Y } from './nature.js';

const KORUNA = 4.6, MOST = 2.72, KONZOLA = 9;
export const jeStena = (t, h) => t === 3 && h > 1.9 && Math.abs(h - 2.1) > 0.01;

/** miesto steny pri bode x, z so smerom ux, uz: { x, z, y = päta, zem = 0 na moste, n = smer k mostu, l = medzera k mostu }, null = obyčajné miesto na teréne, 0 = nekresliť */
export function stenaPri(x, z, ux, uz, segs, mos, mosty, at) {
  let D = 12, y = 0, nx = 0, nz = 0, most = 0, kos = 1; // najbližšia rovnobežná koľaj
  for (const s of segs) {
    if (s[6] === 2 || Math.max(s[0], s[2]) < x - 12 || Math.min(s[0], s[2]) > x + 12 || Math.max(s[1], s[3]) < z - 12 || Math.min(s[1], s[3]) > z + 12) continue;
    const dx = s[2] - s[0], dz = s[3] - s[1], l = Math.hypot(dx, dz) || 1, si = Math.abs(dz * ux - dx * uz) / l; if (si > 0.42) continue;
    const k = Math.max(0, Math.min(1, ((x - s[0]) * dx + (z - s[1]) * dz) / (l * l))), ex = x - s[0] - dx * k, ez = z - s[1] - dz * k, d = Math.hypot(ex, ez); if (d < D) { D = d; y = s[4] + (s[5] - s[4]) * k; nx = ex / (d || 1); nz = ez / (d || 1); most = s[6] === 1; kos = si; }
  }
  // cestný most, popri ktorom stena ide: stojí na jeho kraji; medzi dvoma pásmi mosta sa nekreslí
  let M = null, B = 5.5, C = null; for (const m of mos) { if (x < m.x0 - 6 || x > m.x1 + 6 || z < m.z0 - 6 || z > m.z1 + 6 || m.w < 6) continue; const b = mosty.bod(m, x, z), o = b[0] - m.w / 2; if (b[2] > 0 && b[2] < m.L && o < B) { B = o; M = m; C = b; } }
  if (M) {
    const e = 0.5, gx = mosty.bod(M, x + e, z)[0] - mosty.bod(M, x - e, z)[0], gz = mosty.bod(M, x, z + e)[0] - mosty.bod(M, x, z - e)[0], g = Math.hypot(gx, gz), si = g < 0.5 ? 1 : Math.abs(gx * ux + gz * uz) / g;
    if (si < 0.42 && (D > 8 || si < kos)) { const v = 0.12 - B, X = x + gx / g * v, Z = z + gz / g * v; if (mos.some((m) => m !== M && mosty.bod(m, X, Z)[0] < m.w / 2 + 1.6)) return 0; return { x: X, z: Z, y: C[1] - 0.45, zem: 0, nx: -gx / g, nz: -gz / g, l: 0.12 }; }
  }
  if (D < 0.6) return null;
  if (most && D < KONZOLA) { const o = Math.max(MOST, D); return { x: x + nx * (o - D), z: z + nz * (o - D), y: y - 0.5, zem: 0, nx: -nx, nz: -nz, l: o - 2.5 }; }
  if (!most && D < 8) { const g = at(x, z), o = g < y + GROUND_Y - 0.35 ? Math.min(D, KORUNA) : D; if (o < D || D < 3.1) { const v = Math.max(3.1, o) - D, X = x + nx * v, Z = z + nz * v; return { x: X, z: Z, y: Math.max(at(X, Z), y + GROUND_Y - 0.1), zem: 1 }; } }
  return null;
}
