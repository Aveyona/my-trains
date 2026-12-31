// Zrážky vlakov s autami a ľuďmi na trati: vlak hráča, automatické vlaky aj vlaky iných hráčov. Auto odletí nabok a ostane stáť;
// človek zo scény zmizne, nič sa neukazuje. Vyšetrovanie rieši src/nehody.js, dostane ho cez h.stalo(co, rýchlosť v m/s, auto alebo človek).
import * as THREE from 'three';
import { uhni } from './uhni.js';
import { VrakyAut, HMOT, tazke } from './vrak-auta.js';

const v = new THREE.Vector3(), POL = 1.45, DRUH = { 4: 'autobus', 11: 'motorka', 12: 'traktor', 3: 'nakladne', 9: 'nakladne', 14: 'nakladne', 17: 'nakladne', 18: 'nakladne', 19: 'nakladne', 22: 'nakladne' }, ZIVE = 60000;
/** druh vozidla pre vyšetrovanie a poškodenie rušňa */
export const druhAuta = (k) => DRUH[k] || 'auto';
export class Zrazky {
  /** h = { S, loco(), spec(), vlak(), cars, ces, snd, stalo(co, v), cudzie() = [{ g, V, L, meno, gvd alebo hrac, v = rýchlosť, ktorú vlak posiela }], staloCudzi(vlak, co, v), hmota() = kg vlaku hráča, scene, nic(), zvuk(), slabe(), uid, miesto(lon, lat) → [x, z],
   *  autaHracov() = [{ id, ja, k, c, x, y, z, a, v }] a autoKoniec({ x, y, z, kmh, vlak, vysledok }) dodá jazda autom, hlas(o, c, r, U, T) pošle zrážku auta hráča na server } */
  constructor(h) { this.h = h; this.t = 0; this.tc = new WeakMap(); this.vraky = new VrakyAut(h); this.videl = new Map(); this.zle = new Map(); }
  /** vozidlá vlaku ako [skupina, polovica dĺžky] */
  casti(body, spec, V) { const T = [[body, spec.len / 2]], p = body.userData.par; if (p && p.body) { T.push([p.body, spec.len / 2]); for (const m of [p.stred || []].flat()) if (m.body) T.push([m.body, spec.len / 2]); } for (const w of V.voz) if (w.G) T.push([w.G, w.z.len / 2]); return T; }
  /** vlak stratí toľko rýchlosti, koľko hybnosti odovzdá autu */
  spomal(m) { const M = Math.max(2e4, this.h.hmota ? this.h.hmota() : 2e5); this.h.S.v *= M / (M + m); }
  krok(dt) {
    this.t += dt; this.vraky.krok(); const { S } = this.h; if (S.run && !S.sleduj && !S.havaria && Math.abs(S.v) >= 0.8) { const r = Math.abs(S.v), b = this.h.loco(); this.vlak(this, b, () => this.casti(b, this.h.spec(), this.h.vlak()), r, (co, m, c) => { this.spomal(m); this.h.snd.naraz(Math.min(0.7, 0.15 + r / 45)); this.h.stalo(co, r, c); }, (q) => { this.h.snd.hit(0.4, 80); this.h.stalo('clovek', r, q); }); }
    // cudzie vlaky stačí pozrieť každý druhý krok; rýchlosť sa berie z ich pohybu
    this.dc = (this.dc || 0) + dt; if ((this.par = !this.par)) return; const d = this.dc; this.dc = 0; if (!this.h.cudzie || !(d > 0)) return; const ja = this.h.autaHracov && this.h.autaHracov().find((q) => q.ja); this.ja = ja && !this.jeVrak(ja.id) ? ja : null;
    for (const o of this.h.cudzie()) { const b = o.L.body, m = o.g.zrM, p = m ? Math.hypot(b.position.x - m.x, b.position.z - m.z) / d : 0, r = p >= 0.8 && p <= 70 && Number.isFinite(o.v) ? o.v : p; /* vlak iného hráča posiela svoju rýchlosť, z pohybu by pri dobiehaní polohy vyšla vyššia */ if (r < 0.8 || r > 70) { o.g.zrM = b.position.clone(); continue; } this.vlak(o.g, b, () => this.casti(b, o.V.loko, o.V), r, (co, t, c) => { this.h.snd.naraz(Math.min(0.5, 0.15 + r / 45) * Math.min(1, 40 / Math.max(40, this.dial(b)))); this.h.staloCudzi(o, co, r, c); }, (q) => this.h.staloCudzi(o, 'clovek', r, q), this.ja && ((c, vx, vz, T) => this.mojeAuto(o, c, r, vx, vz, T))); }
  }
  /** prekrýva sa auto c so skriňou vozidla G? L = polovica dĺžky */
  zasiahol(c, G, L) { if (Math.abs(c.x - G.position.x) + Math.abs(c.z - G.position.z) > L + 22 || Math.abs(c.y - G.position.y) > 2.6) return false; const pol = this.h.cars.pol(c.k), sm = Math.abs(Math.sin(c.a - G.rotation.y)), sir = 0.9 + sm * (pol - 0.9), dl = pol - sm * (pol - 0.9); v.set(c.x, G.position.y, c.z); G.worldToLocal(v); return Math.abs(v.x) <= POL + sir - 0.15 && Math.abs(v.z) <= L + dl; }
  /** kam auto odletí: [vx, vz, strana] */
  smer(c, G, fx, fz, r) { const bok = ((c.x - G.position.x) * -fz + (c.z - G.position.z) * fx) >= 0 ? 1 : -1, b = (2.2 + r * 0.32) * bok, k = tazke(c.k) ? 0.6 : 1; return [(fx * r * 0.85 - fz * b) * k, (fz * r * 0.85 + fx * b) * k, bok]; }
  odleti(c, vx, vz, r, bok, T) { this.h.cars.zraz(c, vx, vz, (1.2 + r * 0.11) * (tazke(c.k) ? 0.5 : 1), bok); this.vraky.novy(c, vx, vz, T, r); }

  // ---------------------------------------------------------------- autá, v ktorých sedia hráči
  /** auto hráča id práve zničil vlak, jeho kreslenie preberá vrak */
  jeVrak(id) { return Date.now() < (this.zle.get(id) || 0); }
  /** z auta hráča spraví vrak v premávke; T = bod na osi vlaku, ticho = zrážka sa stala dávnejšie */
  vrakHraca(q, vx, vz, r, T, ticho) { const c = { k: q.k, c: q.c, nc: q.c, x: q.x, y: q.y, z: q.z, a: q.a, r: 0, p: 0, v: 0, h: q.h, hrac: q.id }, bok = (vx * Math.cos(q.a) - vz * Math.sin(q.a)) >= 0 ? 1 : -1; this.h.cars.cars.push(c); this.zle.set(q.id, Date.now() + ZIVE); this.h.cars.zraz(c, vx, vz, (1.2 + r * 0.11) * (tazke(q.k) ? 0.5 : 1), bok); this.vraky.novy(c, vx, vz, T, r, ticho); return c; }
  /** vlak trafil auto, ktoré šoféruje tento hráč: zistí to jeho hra, server rozhodne o vine a povie to rušňovodičovi */
  mojeAuto(o, c, r, vx, vz, T) {
    const h = Math.abs(Math.round(c.x * 7 + c.z * 13)) % 9973 + 1, g = this.h.cars.groups.find((q) => Math.hypot(q.x - c.x, q.z - c.z) < 14 + q.w), w = this.vrakHraca({ ...c, h }, vx, vz, r, T); this.h.snd.naraz(Math.min(1, 0.3 + r / 35)); if (o.ai) o.g.nudza = Date.now() + 40000;
    const vysledok = this.h.hlas({ ...(o.hrac ? { hrac: o.hrac } : { gvd: o.gvd || 0 }), k: c.k, c: c.c, a: +c.a.toFixed(3), h, r: +r.toFixed(1), sm: [+(vx).toFixed(2), +(vz).toFixed(2)], os: [+(T.x - c.x).toFixed(1), +(T.z - c.z).toFixed(1)], pr: !g ? 0 : g.bez ? 1 : 2 }, c); if (this.h.autoKoniec) this.h.autoKoniec({ x: c.x, y: c.y, z: c.z, kmh: Math.round(r * 3.6), vlak: o.meno, vysledok }); return w;
  }
  /** zrážky áut hráčov s vlakmi zo servera: [{ id, vek, auto, hrac, meno, x, y, k, c, a, h, r, sm, os, vlakvin }] */
  zoServera(L) {
    for (const q of L || []) {
      if (this.videl.has(q.id)) continue; this.videl.set(q.id, 1); if (this.videl.size > 80) this.videl.delete(this.videl.keys().next().value); if (q.auto === this.h.uid) continue;
      const { S, center } = this.h, [x, z] = this.h.miesto(q.x, q.y), ja = q.hrac === this.h.uid, D = Math.hypot(x - center.x, z - center.z); if (D > 1300) continue; const y = this.h.vyska(x, z), c = this.vrakHraca({ id: q.auto, k: q.k, c: q.c, x, y, z, a: q.a, h: q.h }, q.sm[0], q.sm[1], q.r, { x: x + q.os[0], z: z + q.os[1] }, q.vek > 12);
      if (q.vek > 12) continue; this.h.snd.naraz(Math.min(0.9, 0.2 + q.r / 40) * Math.min(1, 60 / Math.max(60, D))); if (ja && S.run && !S.sleduj && !S.havaria) { this.spomal(HMOT[q.k] || 1500); this.h.stalo(druhAuta(q.k), q.r, c, q); }
    }
  }
  dial(b) { return b.position.distanceTo(this.h.loco().position); }
  /** g = kde si pamätá minulé miesto, casti() = vozidlá vlaku, r = rýchlosť, auto(druh, hmotnosť, auto) a clovek() = čo sa stalo, moje() = vlak trafil auto, v ktorom sedí hráč */
  vlak(g, body, casti, r, auto, clovek, moje) {
    const { cars, ces } = this.h, pr = g.zrM || body.position, dx = body.position.x - pr.x, dz = body.position.z - pr.z, l = Math.hypot(dx, dz); g.zrM = body.position.clone(); if (l < 1e-4 || l > 12) return; const fx = dx / l, fz = dz / l; const K = casti(); uhni(this.h, K, fx, fz, r, Math.min(0.3, l / r)); // ľudia pred vlakom uskočia
    for (const [G, L] of K) {
      const os = (c) => { const q = (c.x - G.position.x) * fx + (c.z - G.position.z) * fz; return { x: G.position.x + fx * q, z: G.position.z + fz * q }; }; /* bod na osi vlaku oproti autu */ for (const c of cars.cars) { if (c.x === undefined || c.dead || c.zr || !this.zasiahol(c, G, L)) continue; const [vx, vz, bok] = this.smer(c, G, fx, fz, r); this.odleti(c, vx, vz, r, bok, os(c)); auto(druhAuta(c.k), HMOT[c.k] || 1500, c); }
      if (moje && this.ja && this.zasiahol(this.ja, G, L)) { const c = this.ja, [vx, vz] = this.smer(c, G, fx, fz, r); this.ja = null; moje(c, vx, vz, os(c)); }
      for (const q of [...(ces.naCeste || []), ...(this.h.chodci ? this.h.chodci() : [])]) { if (q.koniec || q.skry || Math.abs(q.x - G.position.x) + Math.abs(q.z - G.position.z) > L + 5 || Math.abs(q.y - G.position.y) > 1.6) continue; v.set(q.x, G.position.y, q.z); G.worldToLocal(v); if (Math.abs(v.x) > POL || Math.abs(v.z) > L + 0.4) continue; q.koniec = 1; q.skry = true; if (this.t - (this.tc.get(g) ?? -99) > 6) { this.tc.set(g, this.t); clovek(q); } }
    }
  }
}
