// Zrážky vlaku hráča s autami a ľuďmi na trati. Auto odletí nabok a ostane stáť; človek zo scény zmizne, nič sa neukazuje.
// Vyšetrovanie a následky nehôd sa pridajú neskôr, hlásenie preto dostáva funkcia h.stalo(co, rýchlosť v m/s).
import * as THREE from 'three';

const v = new THREE.Vector3(), POL = 1.45;
export class Zrazky {
  /** h = { S, loco(), spec(), vlak(), cars, ces, snd, stalo(co, v) } */
  constructor(h) { this.h = h; this.t = 0; }
  krok(dt) {
    this.t += dt; const { S, cars, ces } = this.h, r = Math.abs(S.v); if (!S.run || S.sleduj || S.havaria || r < 0.8) return; const body = this.h.loco(), V = this.h.vlak(), T = [[body, this.h.spec().len / 2]]; const p = body.userData.par; if (p && p.body) { T.push([p.body, this.h.spec().len / 2]); for (const m of [p.stred || []].flat()) if (m.body) T.push([m.body, this.h.spec().len / 2]); } for (const w of V.voz) T.push([w.G, w.z.len / 2]);
    const pr = this.min || body.position, dx = body.position.x - pr.x, dz = body.position.z - pr.z, l = Math.hypot(dx, dz); this.min = body.position.clone(); if (l < 1e-4 || l > 5) return; const fx = dx / l, fz = dz / l;
    for (const [G, L] of T) {
      for (const c of cars.cars) { if (c.x === undefined || c.dead || c.zr || Math.abs(c.x - G.position.x) + Math.abs(c.z - G.position.z) > L + 22 || Math.abs(c.y - G.position.y) > 2.6) continue; const pol = cars.pol(c.k), sm = Math.abs(Math.sin(c.a - G.rotation.y)), sir = 0.9 + sm * (pol - 0.9), dl = pol - sm * (pol - 0.9); v.set(c.x, G.position.y, c.z); G.worldToLocal(v); if (Math.abs(v.x) > POL + sir - 0.15 || Math.abs(v.z) > L + dl) continue; const bok = ((c.x - G.position.x) * -fz + (c.z - G.position.z) * fx) >= 0 ? 1 : -1, b = (2.2 + r * 0.32) * bok; cars.zraz(c, fx * r * 0.85 - fz * b, fz * r * 0.85 + fx * b, 1.2 + r * 0.11, bok); S.v *= c.k === 3 || c.k === 4 || c.k === 9 ? 0.8 : 0.94; this.h.snd.naraz(Math.min(0.7, 0.15 + r / 45)); this.h.stalo(c.k === 4 ? 'autobus' : c.k === 11 ? 'motorka' : c.k === 12 ? 'traktor' : c.k === 3 || c.k === 9 ? 'nakladne' : 'auto', r); }
      for (const q of ces.naCeste || []) { if (q.koniec || q.skry || Math.abs(q.x - G.position.x) + Math.abs(q.z - G.position.z) > L + 5 || Math.abs(q.y - G.position.y) > 1.6) continue; v.set(q.x, G.position.y, q.z); G.worldToLocal(v); if (Math.abs(v.x) > POL || Math.abs(v.z) > L + 0.4) continue; q.koniec = 1; q.skry = true; if (this.t - (this.tc ?? -99) > 6) { this.tc = this.t; this.h.snd.hit(0.4, 80); this.h.stalo('clovek', r); } }
    }
  }
}
