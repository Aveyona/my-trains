// Zrážky vlakov s autami a ľuďmi na trati: vlak hráča, automatické vlaky aj vlaky iných hráčov. Auto odletí nabok a ostane stáť;
// človek zo scény zmizne, nič sa neukazuje. Vyšetrovanie rieši src/nehody.js, dostane ho cez h.stalo(co, rýchlosť v m/s, auto alebo človek).
import * as THREE from 'three';

const v = new THREE.Vector3(), POL = 1.45, DRUH = { 4: 'autobus', 11: 'motorka', 12: 'traktor', 3: 'nakladne', 9: 'nakladne' };
export class Zrazky {
  /** h = { S, loco(), spec(), vlak(), cars, ces, snd, stalo(co, v), cudzie() = [{ g, V, L, meno }], staloCudzi(vlak, co, v) } */
  constructor(h) { this.h = h; this.t = 0; this.tc = new WeakMap(); }
  /** vozidlá vlaku ako [skupina, polovica dĺžky] */
  casti(body, spec, V) { const T = [[body, spec.len / 2]], p = body.userData.par; if (p && p.body) { T.push([p.body, spec.len / 2]); for (const m of [p.stred || []].flat()) if (m.body) T.push([m.body, spec.len / 2]); } for (const w of V.voz) if (w.G) T.push([w.G, w.z.len / 2]); return T; }
  krok(dt) {
    this.t += dt; const { S } = this.h; if (S.run && !S.sleduj && !S.havaria && Math.abs(S.v) >= 0.8) { const r = Math.abs(S.v), b = this.h.loco(); this.vlak(this, b, () => this.casti(b, this.h.spec(), this.h.vlak()), r, (co, tazke, c) => { S.v *= tazke ? 0.8 : 0.94; this.h.snd.naraz(Math.min(0.7, 0.15 + r / 45)); this.h.stalo(co, r, c); }, (q) => { this.h.snd.hit(0.4, 80); this.h.stalo('clovek', r, q); }); }
    // cudzie vlaky stačí pozrieť každý druhý krok; rýchlosť sa berie z ich pohybu
    this.dc = (this.dc || 0) + dt; if ((this.par = !this.par)) return; const d = this.dc; this.dc = 0; if (!this.h.cudzie || !(d > 0)) return;
    for (const o of this.h.cudzie()) { const b = o.L.body, m = o.g.zrM, r = m ? Math.hypot(b.position.x - m.x, b.position.z - m.z) / d : 0; if (r < 0.8 || r > 70) { o.g.zrM = b.position.clone(); continue; } this.vlak(o.g, b, () => this.casti(b, o.V.loko, o.V), r, (co, t, c) => { this.h.snd.naraz(Math.min(0.5, 0.15 + r / 45) * Math.min(1, 40 / Math.max(40, this.dial(b)))); this.h.staloCudzi(o, co, r, c); }, (q) => this.h.staloCudzi(o, 'clovek', r, q)); }
  }
  dial(b) { return b.position.distanceTo(this.h.loco().position); }
  /** g = kde si pamätá minulé miesto, casti() = vozidlá vlaku, r = rýchlosť, auto(druh, ťažké) a clovek() = čo sa stalo */
  vlak(g, body, casti, r, auto, clovek) {
    const { cars, ces } = this.h, pr = g.zrM || body.position, dx = body.position.x - pr.x, dz = body.position.z - pr.z, l = Math.hypot(dx, dz); g.zrM = body.position.clone(); if (l < 1e-4 || l > 12) return; const fx = dx / l, fz = dz / l;
    for (const [G, L] of casti()) {
      for (const c of cars.cars) { if (c.x === undefined || c.dead || c.zr || Math.abs(c.x - G.position.x) + Math.abs(c.z - G.position.z) > L + 22 || Math.abs(c.y - G.position.y) > 2.6) continue; const pol = cars.pol(c.k), sm = Math.abs(Math.sin(c.a - G.rotation.y)), sir = 0.9 + sm * (pol - 0.9), dl = pol - sm * (pol - 0.9); v.set(c.x, G.position.y, c.z); G.worldToLocal(v); if (Math.abs(v.x) > POL + sir - 0.15 || Math.abs(v.z) > L + dl) continue; const bok = ((c.x - G.position.x) * -fz + (c.z - G.position.z) * fx) >= 0 ? 1 : -1, b = (2.2 + r * 0.32) * bok; cars.zraz(c, fx * r * 0.85 - fz * b, fz * r * 0.85 + fx * b, 1.2 + r * 0.11, bok); auto(DRUH[c.k] || 'auto', c.k === 3 || c.k === 4 || c.k === 9, c); }
      for (const q of [...(ces.naCeste || []), ...(this.h.chodci ? this.h.chodci() : [])]) { if (q.koniec || q.skry || Math.abs(q.x - G.position.x) + Math.abs(q.z - G.position.z) > L + 5 || Math.abs(q.y - G.position.y) > 1.6) continue; v.set(q.x, G.position.y, q.z); G.worldToLocal(v); if (Math.abs(v.x) > POL || Math.abs(v.z) > L + 0.4) continue; q.koniec = 1; q.skry = true; if (this.t - (this.tc.get(g) ?? -99) > 6) { this.tc.set(g, this.t); clovek(q); } }
    }
  }
}
