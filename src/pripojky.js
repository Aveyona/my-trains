// Prípojky vlastných diep: koľaj z konca kusej koľaje alebo z novej výhybky do pozemku. Údaje sú v assets/pozemky.json, vznikne, až keď na pozemku stojí hala.
// Trolej ani lampy nad ňou nie sú, elektrický rušeň po nej prejde rovnako ako po koľaji, z ktorej odbočuje.
// Čísla hrán siete sa nemenia, prípojka má číslo PRI + poradie pozemku, preto sa z pozemky.json nesmie nič vymazať ani v ňom prehodiť.
import { POZEMKY, TOC_X, TOC_R } from './depo-pravidla.js';
import { TOC, OKRAJ } from './net.js';

// S točňou končí prípojka pri jame, za ňou pokračuje koľaj do haly s číslom ZA + poradie a most má číslo TOC + VTOC + poradie.
export const PRI = 2000000, ZA = PRI + 100000, VTOC = 500000, jePripojka = (e) => e >= PRI;
/** kód pozemku → koľko metrov vedie koľaj vnútri pozemku, S_TOCNOU = kódy pozemkov s točňou; spoločné pre všetky siete v hre */
export const PRIPOJKY = new Map(), S_TOCNOU = new Set();
/** nastaví zoznam zo servera { kód: metre alebo [metre, 1 = točňa] } */
export function nastavPripojky(o) { PRIPOJKY.clear(); S_TOCNOU.clear(); for (const k in o || {}) { const p = POZEMKY.find((q) => q.id === k), [m, t] = [o[k]].flat(); if (p && p.od && m > 0) { PRIPOJKY.set(k, +m); if (t) S_TOCNOU.add(k); } } }

/** plynulý svah od 0 po 1: na krajoch sa ohne, medzi tým má stály sklon */
const svah = (f, a = 0.18) => (f < a ? f * f / (2 * a) : f > 1 - a ? 1 - a - (1 - f) ** 2 / (2 * a) : f - a / 2) / (1 - a);
/** pridá do siete prípojky, ktorých okolité koľaje sú už načítané; vráti nové hrany */
export function pridajPripojky(net) {
  const out = []; if (net.podz) return out;
  for (const [id, dnu] of PRIPOJKY) {
    const j = POZEMKY.findIndex((q) => q.id === id), p = POZEMKY[j], i = PRI + j; if (net.edges[i] || !(p.f ? [...p.od, p.f] : p.od).every((k) => net.edges[k >> 1] && (net.links.get(k) || []).every((q) => net.edges[q >> 1]))) continue;
    const Q = net.pts(p.c), k0 = p.od[0], E0 = net.edges[k0 >> 1], g = net.at(k0 >> 1, k0 & 1 ? E0.len : 0), y0 = net.y(k0 >> 1, k0 & 1 ? E0.len : 0), y1 = p.y / 100 - net.raw.h0, P = [[g.x, g.z]], T = S_TOCNOU.has(id), D = p.d + (T ? TOC_X - TOC_R : dnu), HF = [y0]; let l = 0;
    if (p.f) { const F = net.edges[p.f >> 1], z = p.f & 1; for (let s = 2.5; s <= p.t + 0.01; s += 2.5) { const S = z ? F.len - s : s, q = net.at(p.f >> 1, S); P.push([q.x, q.z]); HF.push(net.y(p.f >> 1, S)); } } // výhybka ďalej za stykom hrán: prvé metre ide presne po koľaji, z ktorej odbočí
    for (let k = 1; k < Q.length && l < D; k++) { const a = P[P.length - 1], b = Q[k], L = Math.hypot(b[0] - a[0], b[1] - a[1]); if (L < 0.5) continue; const f = Math.min(1, (D - l) / L); P.push([a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f]); l += L * f; }
    if (T) { const [q] = usek(Q, D, D + 1), r = P[P.length - 2], z = P[P.length - 1]; l += Math.hypot(q[0] - r[0], q[1] - r[1]) - Math.hypot(z[0] - r[0], z[1] - r[1]); P[P.length - 1] = q; } // koniec presne na okraji jamy
    const t = p.t || 0, n = Math.max(2, Math.ceil((l + t) / 2.5)), h = [], yT = HF[HF.length - 1]; for (let k = 0; k <= n; k++) { const s = (l + t) * k / n; if (s < t) { const q = s / 2.5, j = Math.min(HF.length - 2, Math.floor(q)); h.push(HF[j] + (HF[j + 1] - HF[j]) * (q - j)); continue; } const f = Math.max(0, Math.min(1, (s - t - 4) / Math.max(1, p.d - 8))); h.push(yT + (y1 - yT) * svah(f)); }
    out.push(net.hrana(i, P, h, { v: [[0, 10]], nap: E0.nap, depo: id }));
    for (const k of p.od) net.links.set(k, [...(net.links.get(k) || []), i * 2]); net.links.set(i * 2, p.od.slice()); if (T) out.push(...tocna(net, p, j, Q, dnu, y1, E0.nap));
  }
  return out;
}

/** úsek osi Q od a po b metrov od jej začiatku */
function usek(Q, a, b) { const P = []; let l = 0; for (let k = 1; k < Q.length && l < b; k++) { const A = Q[k - 1], B = Q[k], L = Math.hypot(B[0] - A[0], B[1] - A[1]); if (L < 0.01) continue; const V = (s) => [A[0] + (B[0] - A[0]) * (s - l) / L, A[1] + (B[1] - A[1]) * (s - l) / L]; if (a >= l && a < l + L) P.push(V(a)); if (l + L > a) P.push(V(Math.min(b, l + L))); l += L; } return P; }
/** most točne na konci prípojky a za ním koľaj do haly; vráti novú koľaj */
function tocna(net, p, j, Q, dnu, y, nap) {
  const i = PRI + j, e = TOC + VTOC + j, [c] = usek(Q, p.d + TOC_X, p.d + TOC_X + 1), out = [], B = [[i, net.edges[i].len, 1]];
  if (dnu > TOC_X + TOC_R + 4) { const P = usek(Q, p.d + TOC_X + TOC_R, p.d + dnu), E = net.hrana(ZA + j, P, [y, y], { v: [[0, 10]], nap, depo: p.id }); out.push(E); B.push([E.i, 0, 0]); }
  const q = {}, K = B.map(([k, s, z]) => { net.at(k, s, q); OKRAJ.add(k * 2 + z); return { k: k * 2 + z, u: Math.atan2(q.z - c[1], q.x - c[0]) }; }), len = 2 * TOC_R, F = (v) => Float64Array.from(v);
  net.edges[e] = { i: e, x: F([0, 0]), z: F([0, 0]), s: F([0, len]), c: F([0, len]), n: 2, h: Float32Array.from([y, y]), len, br: [], sp: [], tu: [], v: [[0, 10]], main: 0, rz: 1435, oz: [], nap, el: false, depo: p.id };
  const T = { i: VTOC + j, e, x: c[0], z: c[1], r: TOC_R, y, K, stanica: p.m, u: 0, m: null, poz: p.id }; net.toc.set(T.i, T); net.natocMost(T, K[0].u, true); return out;
}

/** prípojky, ktoré pribudli počas jazdy: koľaj, násyp aj terén okolo nej sa postavia hneď */
export function dostavPripojky(net, world, land, addNet, obnovMiesto) {
  const N = pridajPripojky(net); if (!N.length) return; const S = new Set(N.flatMap((e) => net.links.get(e.i * 2) || []));
  for (const d of world.pieces.values()) if (d.stops.some((s) => S.has(s.id))) d.stops = d.stops.filter((s) => !S.has(s.id)); // zarážadlo na konci pôvodnej koľaje
  addNet(N, { sg: [], x: [], pl: [], b: [] }); for (const e of N) for (let s = 0; ; s = Math.min(e.len, s + 60)) { const q = net.at(e.i, s); obnovMiesto(world, land, q.x, q.z, 45); if (s >= e.len) break; }
}
