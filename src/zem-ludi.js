// Výška zeme pod nohami: z tých istých trojuholníkov, aké sa kreslia (land.at počíta hladký priebeh, na hrboľatej zemi sa od nich líši aj o desiatky centimetrov),
// a na priecestí z vozovky, ktorá sa ku koľaji dvíha nad terén.
import { povrch } from './priecestie.js';

const C = 200, PLOCHA = 14; // strana štvorca krajiny, dĺžka nájazdu vozovky priecestia
/** výška zeme v bode; null = krajina tu ešte nie je, na vode platí hladina */
export function podNohami(land, x, z) {
  const y = land.y(x, z, null); if (y === null || !land.ch || !land.zem) return y; const c = land.ch.get(Math.floor(x / C) + ',' + Math.floor(z / C)), hladka = land.zem(x, z); if (!c || !c.g || hladka === null || Math.abs(y - hladka) > 0.001) return y;
  const u = (x - c.cx * C) / c.st, v = (z - c.cz * C) / c.st, i = Math.floor(u), j = Math.floor(v), a = u - i, b = v - j, g = c.g, m = c.m, k = (j + 1) * m + i + 1, A = g[k], B = g[k + 1], D = g[k + m], E = g[k + m + 1];
  return (i + j) & 1 ? (a + b <= 1 ? A + (B - A) * a + (D - A) * b : E + (D - E) * (1 - a) + (B - E) * (1 - b)) : a > b ? A + (B - A) * a + (E - B) * b : A + (D - A) * b + (E - D) * a;
}
/** výška na vozovke priecestia alebo na jej krajnici; G = priecestia, y = výška zeme; null = bod mimo nich. q = chodec na ulici: keď tá ulica vedie cez priecestie, platí vzdialenosť od jej osi, v zákrute je presnejšia */
export function naPriecesti(G, land, x, z, y, q) {
  for (const g of G) {
    if (!g.m || !g.m.length) continue; const dx = x - g.x, dz = z - g.z; if (Math.abs(dx) > 40 || Math.abs(dz) > 40) continue; const W = g.w / 2, v = Math.abs(-dx * g.u[1] + dz * g.u[0]); if (v > W + 6) continue;
    const o = q && q.tx !== undefined && Math.abs(q.tx * g.u[0] + q.tz * g.u[1]) > 0.7 ? Math.abs(q.osi ?? q.o) : v, [h, d] = povrch(g.m, land, x, z); if (d > PLOCHA || o > W + 1.7) continue; const k = Math.max(0, Math.min(1, (o - W - 0.55) / 1.15)); return y === null ? h : h + (y - h) * k;
  }
  return null;
}
