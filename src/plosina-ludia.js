// Cestujúci na vozíku: v stanici občas nastúpi alebo vystúpi zdvíhacou plošinou vozňa, ktorý ju má (t.m.vozik).
// Kto nastúpi, zaparkuje v oddiele pre vozíčkarov a vezie sa, kým nevystúpi. Všetko sa počíta v súradniciach vozňa, lebo vlak pritom stojí.
import * as THREE from 'three';
import { vozik } from './spolucest.js';
import { HORE, doska } from './modely/vagony/plosina.js';
import { nah, cislo } from './plan-aut.js';

const RYCH = 1.15, KRAJ = 3.15, NAJ = 100; // m/s, kde pred plošinou zastane, najdlhší čas nástupu v sekundách
const v = new THREE.Vector3();
/** ten istý človek na vozíku dvakrát: do vozňa zvonku a do pohľadu zvnútra; pozerá smerom −z */
const postav = (h) => { const G = vozik(h), I = new THREE.Group(); for (const m of G.children) I.add(new THREE.Mesh(m.geometry, m.material)); return { A: [G, I], zahod() { for (const q of this.A) if (q.parent) q.parent.remove(q); for (const m of G.children) m.geometry.dispose(); } }; };
export class NaPlosine {
  /** h = { ces, dvere, cam, toast } */
  constructor(h) { this.h = h; this.A = new Map(); /* vlak → práve nastupuje alebo vystupuje */ this.O = []; /* odchádzajú po nástupišti */ this.videl = new WeakSet(); }
  /** nastupuje alebo vystupuje niekto na vozíku? Vlak s ním počká */
  drzi(id) { return this.A.has(String(id)); }
  /** má vlak vozeň s plošinou pre vozíčkarov? */
  ma(id) { const z = this.h.ces.vl.get(id); return !!z && z.V.voz.some((w) => w.t && w.t.m.vozik); }
  static dvere(w, s) { return w.t && w.t.m.vozik && w.t.dvv ? w.t.dvv.findIndex((q) => q.pl && q.s === s) : -1; }
  reset() { for (const q of [...this.A.values(), ...this.O]) this.prec(q); this.A.clear(); this.O = []; }
  daj(q) { q.w.G.add(q.f.A[0]); q.w.I.add(q.f.A[1]); }
  prec(q) { q.f.zahod(); if (q.w && q.w.vozik === q) q.w.vozik = null; }
  kresli(q) { for (const G of q.f.A) { G.position.set(q.x, q.y, q.z); G.rotation.y = q.a; } }
  /** pohyb k bodu [x, z] v súradniciach vozňa; true = je tam */
  chod(q, x, z, dt, r = RYCH) {
    const dx = x - q.x, dz = z - q.z, d = Math.hypot(dx, dz); if (d < 0.02) return true; let e = Math.atan2(-dx, -dz) - q.a; e -= Math.round(e / 6.283185) * 6.283185; const o = Math.min(1, dt * 2.6 / Math.max(0.05, Math.abs(e))); q.a += e * o; if (Math.abs(e) > 0.45 && d > 0.08) return false; const s = Math.min(d, r * dt); q.x += dx / d * s; q.z += dz / d * s; return false;
  }
  /** celá cesta po bodoch C; vráti true na konci */
  poBodoch(q, C, dt) { while (q.n < C.length && this.chod(q, ...C[q.n], dt)) q.n++; return q.n >= C.length; }
  vidno(p) { const { cam } = this.h, d = Math.hypot(p.x - cam.position.x, p.z - cam.position.z); if (d > 90) return false; v.set(p.x, p.y + 1, p.z).project(cam); return v.z < 1 && Math.abs(v.x) < 1.1 && Math.abs(v.y) < 1.1; }
  /** v stanici: kto by mohol nastúpiť alebo vystúpiť */
  zastavka(id, z) {
    const { ces, cam } = this.h, s = z.D[0].s, w = z.V.voz.find((q) => NaPlosine.dvere(q, s) >= 0); if (!w || !w.I || w.prazdny || w.G.position.distanceTo(cam.position) > 260) return; const i = NaPlosine.dvere(w, s), Q = w.t.dvv[i], zc = doska(1).z + Q.z, ve = w.vozik, u = nah(z.kl, 611); if (u > (ve ? 0.55 : 0.4) && !this.vzdy) return;
    w.G.updateMatrixWorld(true); const b = w.G.localToWorld(v.set(s * KRAJ, 0, zc)).clone(); let P = null, n = null; for (const p of new Set(z.D.map((d) => d.p))) if ((n = ces.naPerone(p, b.x, b.z, 0.2))) { P = p; break; } if (!P) return; const zem = ces.miesto(P, n[0], n[1], {}); if (Math.abs(zem.y - w.G.position.y) > 1.2) return;
    const L = ces.os(P).L, V = ces.vchod(P), sm = V.u > n[0] ? 1 : -1, od = Math.abs(V.u - n[0]), M = [Math.min(od, 24), od < 45 ? od : 24, -24].map((k) => Math.max(1.5, Math.min(L - 1.5, n[0] + sm * k))), kon = M.find((k) => Math.abs(k - n[0]) > 4 && !this.vidno(ces.miesto(P, k, n[1], {}))) ?? M[1];
    const q = ve || { w, x: 0, y: 0, z: 0, a: 0, f: postav(cislo(z.kl, 613)) }; Object.assign(q, { w, i, s, zc, P, u: ve ? n[0] : kon, ud: n[0], o: n[1], kon, faza: ve ? 'von0' : 'cesta', n: 0, t: 0, ja: id === 'ja' }); if (!ve) { this.naPerone(q, 0); this.daj(q); } this.A.set(String(id), q);
  }
  /** poloha na nástupišti podľa q.u; je = 0 len postaví */
  naPerone(q, dt) { const { ces } = this.h, c = q.faza === 'cesta' ? q.ud : q.kon, d = c - q.u, s = Math.min(Math.abs(d), 1.5 * dt); q.u += Math.sign(d) * s; const m = ces.miesto(q.P, q.u, q.o, {}), l = q.w.G.worldToLocal(v.set(m.x, m.y, m.z)), dx = l.x - q.x, dz = l.z - q.z; if (s > 0 && Math.hypot(dx, dz) > 1e-4) { let e = Math.atan2(-dx, -dz) - q.a; e -= Math.round(e / 6.283185) * 6.283185; q.a += e * Math.min(1, dt * 4); } q.x = l.x; q.y = l.y; q.z = l.z; return Math.abs(d) < 0.02; }
  krok(dt) {
    const { ces, dvere, toast } = this.h; for (const [id, z] of ces.vl) if (z.D && z.D.length && !this.videl.has(z)) { this.videl.add(z); if (!/^h/.test(String(id)) && !this.A.has(String(id))) this.zastavka(id, z); }
    for (const [id, q] of this.A) {
      const { w, i, s, zc } = q, F = 1.25, m = w.t.m.vozik; q.t += dt; const d = dvere.stav(w), zije = !!w.G.parent, ide = d.ide > 0.2; if (!zije || ide || q.t > NAJ) { this.koniec(id, q, zije); continue; } const pl = d.pl[i], D = doska(pl, d.py[i]), stred = s * D.x, C = s > 0 ? m.vpravo : m.vlavo; const drz = (u) => { dvere.drz(w, i); d.ur[i] = u; d.drzi[i] = 1; };
      if (q.faza === 'cesta') { if (Math.abs(q.ud - q.u) < 9) drz(1); if (this.naPerone(q, dt) && pl >= 1) { q.faza = 'naPl'; if (q.ja) toast('Do vozňa Bdghmeer nastupuje cestujúci na vozíku, vlak naňho počká.'); } }
      else if (q.faza === 'naPl') { drz(1); q.y += ((Math.abs(q.x) < 2.9 ? D.y : q.y) - q.y) * Math.min(1, dt * 6); if (this.chod(q, stred, zc, dt, 0.8)) q.faza = 'hore'; }
      else if (q.faza === 'hore') { drz(HORE); q.y = D.y; if (pl <= HORE + 1e-3) { q.faza = 'dnu'; q.n = 0; } }
      else if (q.faza === 'dnu') { drz(HORE); q.y += (F - q.y) * Math.min(1, dt * 6); if (Math.abs(q.x) < 1 && q.n > 0 && Math.abs(q.z - zc) > 1.3) { d.drzi[i] = 0; d.st[i] = -9; } if (this.poBodoch(q, C, dt)) { q.a = m.ry; this.nastupil(id, q); } }
      else if (q.faza === 'von0') { drz(HORE); if (pl >= HORE - 1e-3) { q.faza = 'von'; q.n = 0; if (q.ja) toast('Z vozňa Bdghmeer vystupuje cestujúci na vozíku, vlak naňho počká.'); } }
      else if (q.faza === 'von') { drz(HORE); if (this.poBodoch(q, [...C.slice(0, -1).reverse(), [s * doska(HORE).x, zc]], dt)) q.faza = 'dole'; }
      else if (q.faza === 'dole') { drz(1); q.y = D.y; if (pl >= 1) q.faza = 'zPl'; }
      else if (q.faza === 'zPl') { drz(1); const h = this.vyska(q); q.y += ((Math.abs(q.x) > 2.9 ? h : D.y) - q.y) * Math.min(1, dt * 6); if (this.chod(q, s * KRAJ, zc, dt, 0.9)) { d.drzi[i] = 0; d.st[i] = -9; w.vozik = null; q.faza = 'odchod'; this.A.delete(id); this.doSveta(q); this.O.push(q); } }
      this.kresli(q);
    }
    this.O = this.O.filter((q) => { q.t += dt; const hot = this.svetom(q, dt); if (hot || q.t > 160) { q.f.zahod(); return false; } return true; });
  }
  vyska(q) { const m = this.h.ces.miesto(q.P, q.ud, q.o, {}); return q.w.G.worldToLocal(v.set(m.x, m.y, m.z)).y; }
  nastupil(id, q) { const d = q.w.vd; d.drzi[q.i] = 0; d.st[q.i] = -9; q.w.vozik = q; this.A.delete(id); this.kresli(q); }
  /** vlak sa pohol alebo zmizol: kto je dnu, ostane vo vozni, kto vonku, už nenastúpi */
  koniec(id, q, zije) { this.A.delete(id); if (q.w.vd) q.w.vd.drzi[q.i] = 0; const dnu = zije && (q.faza === 'dnu' || q.faza === 'von0' || q.faza === 'von' || q.faza === 'hore' || q.faza === 'dole'); if (!dnu) return this.prec(q); const m = q.w.t.m.vozik, C = m.vpravo[m.vpravo.length - 1]; q.x = C[0]; q.z = C[1]; q.y = 1.25; q.a = m.ry; this.nastupil(id, q); }
  /** vystúpil: ďalej ide po nástupišti sám, nezávisle od vlaku */
  doSveta(q) { const p = q.f.A[0], W = q.w.G; W.updateMatrixWorld(true); const b = W.localToWorld(v.set(q.x, q.y, q.z)).clone(); q.w.I.remove(q.f.A[1]); W.parent.add(p); q.x = b.x; q.y = b.y; q.z = b.z; q.a += W.rotation.y; q.u = q.ud; }
  svetom(q, dt) { const m = this.h.ces.miesto(q.P, q.u + Math.sign(q.kon - q.u) * Math.min(0.6, Math.abs(q.kon - q.u)), q.o, {}); this.chod(q, m.x, m.z, dt, 1.3); const n = this.h.ces.naPerone(q.P, q.x, q.z, 1.5); if (n) q.u = n[0]; q.y += (m.y - q.y) * Math.min(1, dt * 8); const G = q.f.A[0]; G.position.set(q.x, q.y, q.z); G.rotation.y = q.a; return Math.abs(q.kon - q.u) < 0.7 && (!this.vidno(q) || q.t > 90) || !G.parent; }
}
