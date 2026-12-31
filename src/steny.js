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
  let M = null, B = 5.5, C = null; for (const m of mos) { if (x < m.x0 - 6 || x > m.x1 + 6 || z < m.z0 - 6 || z > m.z1 + 6 || m.w < 6) continue; const b = mosty.bod(m, x, z), o = b[0] - m.w / 2; if (b[2] > -25 && b[2] < m.L + 25 && o < B) { B = o; M = m; C = b; } }
  // horný okraj steny nekopíruje každý hrboľ terénu: päta je v priemere zeme na 16 metroch, spodok aj tak siaha do zeme
  const kraj = (v, u) => { const m = v - Math.floor(v / 200) * 200; return Math.min(m, 200 - m) / Math.max(0.02, Math.abs(u)); }, dk = Math.min(8, kraj(x, ux), kraj(z, uz)) / 8; // na hranici štvorca krajiny platí presná výška, aby obe strany nadviazali
  const zem = (X, Z) => { let g = 0; for (const k of [-8 * dk, -4 * dk, 0, 4 * dk, 8 * dk]) g += at(X + ux * k, Z + uz * k) / 5; const t = at(X, Z); return Math.max(t - 0.7, Math.min(t + 1.2, g)); };
  if (M) {
    const e = 0.5, gx = mosty.bod(M, x + e, z)[0] - mosty.bod(M, x - e, z)[0], gz = mosty.bod(M, x, z + e)[0] - mosty.bod(M, x, z - e)[0], g = Math.hypot(gx, gz), si = g < 0.5 ? 1 : Math.abs(gx * ux + gz * uz) / g;
    if (si < 0.42 && (D > 8 || si < kos)) { const pas = (v) => Math.max(0, Math.min(1, v)), za = Math.max(0, -C[2], C[2] - M.L), k = (1 - za / 25) * (B < 0 || C[1] - at(x, z) > 1.6 ? 1 : pas((5.5 - B) / 2.5) * pas(0.15 + Math.max(0, Math.min(C[2], M.L - C[2])) / 10)), v = (0.12 - B) * k, X = x + gx / g * v, Z = z + gz / g * v; // ďalej od mosta a pri jeho koncoch prechádza k okraju plynule
      if (mos.some((m) => m !== M && mosty.bod(m, X, Z)[0] < m.w / 2 + 1.6)) return 0; const n = { x: X, z: Z, y: C[1] - 0.45, zem: 0, nx: -gx / g, nz: -gz / g, l: 0.12 }; if (za || k < 0.9) { const t = zem(X, Z); n.y = t + (n.y - t) * k; n.zem = 1; } return n; }
  }
  if (D < 0.6) return null;
  if (most && D < KONZOLA) { const o = Math.max(MOST, D); return { x: x + nx * (o - D), z: z + nz * (o - D), y: y - 0.5, zem: 0, nx: -nx, nz: -nz, l: o - 2.5 }; }
  if (!most && D < 9.5) { // násyp: k jeho korune sa stena posúva plynule podľa priemeru terénu na 16 metroch, inak by sa posúvala po schodoch
    const g = zem(x, z), pas = (v) => Math.max(0, Math.min(1, v)), kD = pas((9.5 - D) / 2.5), kZ = pas((y + GROUND_Y - 0.2 - g) / 0.8) * kD, o = Math.max(3.1, D - Math.max(0, D - KORUNA) * kZ), X = x + nx * (o - D), Z = z + nz * (o - D), t = zem(X, Z);
    return { x: X, z: Z, y: t + Math.max(0, y + GROUND_Y - 0.1 - t) * kD, zem: 1 }; }
  return { x, z, y: zem(x, z), zem: 1 };
}
