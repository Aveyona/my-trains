// Prípojky vlastných diep: koľaj z konca kusej koľaje alebo z novej výhybky do pozemku. Údaje sú v assets/pozemky.json, vznikne, až keď na pozemku stojí hala.
// Trolej ani lampy nad ňou nie sú, elektrický rušeň po nej prejde rovnako ako po koľaji, z ktorej odbočuje.
// Čísla hrán siete sa nemenia, prípojka má číslo PRI + poradie pozemku, preto sa z pozemky.json nesmie nič vymazať ani v ňom prehodiť.
import { POZEMKY } from './depo-pravidla.js';

export const PRI = 2000000, jePripojka = (e) => e >= PRI;
/** kód pozemku → koľko metrov vedie koľaj vnútri pozemku; spoločné pre všetky siete v hre */
export const PRIPOJKY = new Map();
/** nastaví zoznam zo servera { kód: metre } */
export function nastavPripojky(o) { PRIPOJKY.clear(); for (const k in o || {}) { const p = POZEMKY.find((q) => q.id === k); if (p && p.od && o[k] > 0) PRIPOJKY.set(k, +o[k]); } }

/** plynulý svah od 0 po 1: na krajoch sa ohne, medzi tým má stály sklon */
const svah = (f, a = 0.18) => (f < a ? f * f / (2 * a) : f > 1 - a ? 1 - a - (1 - f) ** 2 / (2 * a) : f - a / 2) / (1 - a);
/** pridá do siete prípojky, ktorých okolité koľaje sú už načítané; vráti nové hrany */
export function pridajPripojky(net) {
  const out = []; if (net.podz) return out;
  for (const [id, dnu] of PRIPOJKY) {
    const j = POZEMKY.findIndex((q) => q.id === id), p = POZEMKY[j], i = PRI + j; if (net.edges[i] || !(p.f ? [...p.od, p.f] : p.od).every((k) => net.edges[k >> 1] && (net.links.get(k) || []).every((q) => net.edges[q >> 1]))) continue;
    const Q = net.pts(p.c), k0 = p.od[0], E0 = net.edges[k0 >> 1], g = net.at(k0 >> 1, k0 & 1 ? E0.len : 0), y0 = net.y(k0 >> 1, k0 & 1 ? E0.len : 0), y1 = p.y / 100 - net.raw.h0, P = [[g.x, g.z]], D = p.d + dnu, HF = [y0]; let l = 0;
    if (p.f) { const F = net.edges[p.f >> 1], z = p.f & 1; for (let s = 2.5; s <= p.t + 0.01; s += 2.5) { const S = z ? F.len - s : s, q = net.at(p.f >> 1, S); P.push([q.x, q.z]); HF.push(net.y(p.f >> 1, S)); } } // výhybka ďalej za stykom hrán: prvé metre ide presne po koľaji, z ktorej odbočí
    for (let k = 1; k < Q.length && l < D; k++) { const a = P[P.length - 1], b = Q[k], L = Math.hypot(b[0] - a[0], b[1] - a[1]); if (L < 0.5) continue; const f = Math.min(1, (D - l) / L); P.push([a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f]); l += L * f; }
    const t = p.t || 0, n = Math.max(2, Math.ceil((l + t) / 2.5)), h = [], yT = HF[HF.length - 1]; for (let k = 0; k <= n; k++) { const s = (l + t) * k / n; if (s < t) { const q = s / 2.5, j = Math.min(HF.length - 2, Math.floor(q)); h.push(HF[j] + (HF[j + 1] - HF[j]) * (q - j)); continue; } const f = Math.max(0, Math.min(1, (s - t - 4) / Math.max(1, p.d - 8))); h.push(yT + (y1 - yT) * svah(f)); }
    out.push(net.hrana(i, P, h, { v: [[0, 10]], nap: E0.nap, depo: id }));
    for (const k of p.od) net.links.set(k, [...(net.links.get(k) || []), i * 2]); net.links.set(i * 2, p.od.slice());
  }
  return out;
}

/** prípojky, ktoré pribudli počas jazdy: koľaj, násyp aj terén okolo nej sa postavia hneď */
export function dostavPripojky(net, world, land, addNet, obnovMiesto) {
  const N = pridajPripojky(net); if (!N.length) return; const S = new Set(N.flatMap((e) => net.links.get(e.i * 2)));
  for (const d of world.pieces.values()) if (d.stops.some((s) => S.has(s.id))) d.stops = d.stops.filter((s) => !S.has(s.id)); // zarážadlo na konci pôvodnej koľaje
  addNet(N, { sg: [], x: [], pl: [], b: [] }); for (const e of N) for (let s = 0; ; s = Math.min(e.len, s + 60)) { const q = net.at(e.i, s); obnovMiesto(world, land, q.x, q.z, 45); if (s >= e.len) break; }
}
