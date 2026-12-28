// Podjazdy, ktoré mapa vedie ako krátky tunel cesty pod traťou: tunel sa zmení na obyčajnú cestu, trať nad ňou má most (tools/podjazdy.py).
import { ROADS } from './paint.js';

let zoz = null; const moze = (f) => f.t === 2 && !f.b && ROADS[f.c] >= 1.6;
/** zoznam miest [zemepisná dĺžka, šírka] × 1e6; bez neho ostanú tunely tunelmi */
const nacitaj = (zaklad) => zoz || (zoz = fetch(zaklad + 'podjazdy.json?v=1').then((r) => (r.ok ? r.json() : { p: [] })).then((d) => d.p).catch(() => { zoz = null; return []; }));

/** otvorí tunely ciest v dlaždici; X, Z = prevod na metre */
export async function otvorPodjazdy(a, zaklad, X, Z) {
  const T = a.filter((f) => f.t === 2 && f.b === 'tunnel' && ROADS[f.c] >= 2.8); if (!T.length || !zaklad) return; const p = await nacitaj(zaklad);
  for (let i = 0; i < p.length; i += 2) { const x = X(p[i] / 1e6), z = Z(p[i + 1] / 1e6); for (const f of T) { if (x < f.x0 - 5 || x > f.x1 + 5 || z < f.z0 - 5 || z > f.z1 + 5) continue; if (f.r.some((r) => { for (let k = 2; k < r.length; k += 2) { const dx = r[k] - r[k - 2], dz = r[k + 1] - r[k - 1], t = Math.max(0, Math.min(1, ((x - r[k - 2]) * dx + (z - r[k - 1]) * dz) / (dx * dx + dz * dz || 1e-9))); if (Math.hypot(r[k - 2] + dx * t - x, r[k - 1] + dz * t - z) < 5) return true; } return false; })) { f.b = ''; f.podj = 1; } } }
}

/** pokračovanie cesty za koncom čiary: [čiara, prvý bod, smer]; najrovnejšie z tých, ktoré sa tu začínajú */
export function pokracuj(tiles, x, z, tx, tz, okrem) {
  let m = 0.2, o = null; for (const t of tiles) for (const f of t.transportation || []) { if (!moze(f) || x < f.x0 - 1 || x > f.x1 + 1 || z < f.z0 - 1 || z > f.z1 + 1) continue; for (const r of f.r) { if (okrem.includes(r)) continue; const n = r.length; for (const [i, g] of [[0, 1], [n - 2, -1]]) { if (Math.abs(r[i] - x) > 1 || Math.abs(r[i + 1] - z) > 1) continue; const dx = r[i + 2 * g] - r[i], dz = r[i + 2 * g + 1] - r[i + 1], c = (dx * tx + dz * tz) / (Math.hypot(dx, dz) || 1); if (c > m) { m = c; o = [r, i, g]; } } } } return o;
}
