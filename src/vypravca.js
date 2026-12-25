// Ľudia, ktorí dávajú odchod. Sprievodca (rola vlak) po nástupe zamáva zeleným terčíkom, zapíska a nastúpi, potom sa zatvoria dvere.
// Výpravca (rola stanica) je len v staniciach: dohliada a po zatvorení dverí zdvihne výpravku. Na zastávkach nie je.
import * as THREE from 'three';
import { sprievodca } from './modely/vagony/ludia.js';

const MAVA = 3.4, PISK = 1.9; // sekundy mávania a pískania pred nástupom sprievodcu
export class Vypravca {
  /** ces = cestujúci (súradnice nástupíšť a dvere vlakov), povel(id, co) = pisk | dvere | odchod, spr = sprievodca, na ktorú výpravca čaká */
  constructor(scene, ces, world, net, povel, spr = null) {
    Object.assign(this, { scene, ces, world, net, povel, spr, vlak: !spr, q: null, st: -1, t: 0, T: null, gen: -1 }); const m = new THREE.MeshLambertMaterial({ vertexColors: true });
    this.G = [sprievodca(m, { ciapka: 0xc41616, hore: 0x18233d, dole: 0x141b30, vypravka: 1 }), sprievodca(m, { vypravka: 1 })]; for (const g of this.G) { g.visible = false; g.traverse((o) => { if (o.isMesh) o.castShadow = true; }); scene.add(g); }
  }
  reset() { this.q = null; this.st = -1; this.T = null; for (const g of this.G) g.visible = false; }
  /** nástupištia pri okienku rušňa: [{ s: strana, p, u, o, W }]; flip = predné stanovište */
  okna(body, flip) {
    const v = this._v || (this._v = new THREE.Vector3()), o = []; body.updateMatrixWorld(true); for (const s of [1, -1]) { v.set(s * 2.35, 0, -6.62 * flip).applyMatrix4(body.matrixWorld); const x = v.x, z = v.z; for (const p of this.world.platforms) { const q = p.rows[p.rows.length >> 1]; if (p.rows.length < 2 || Math.abs(q[0] - x) + Math.abs(q[1] - z) > this.ces.os(p).L + 80) continue; const n = this.ces.naPerone(p, x, z, 0.8); if (!n || Math.abs(this.ces.miesto(p, n[0], 0).y - body.position.y) > 1.3) continue; v.set(s * 2.35, 0, 14 * flip).applyMatrix4(body.matrixWorld); const k = this.ces.naPerone(p, v.x, v.z, 3); o.push({ s, p, u: n[0], o: n[1], W: n[2], dz: k ? Math.sign(k[0] - n[0]) || 1 : 1 }); break; } } return o;
  }
  /** strana, na ktorej sa nastupuje */
  strana(id, body, flip) { const O = this.okna(body, flip), z = this.ces.vl.get(id), D = z && z.D; if (!O.length && z) { // rušeň stojí za koncom nástupišťa: ráta sa najbližšie miesto pri vlaku
      if (D && D.length) { const v = this._v, m = (d) => { const a = this.ces.miesto(d.p, d.u, d.o, {}); return Math.hypot(a.x - body.position.x, a.z - body.position.z); }, d = D.reduce((a, b) => (m(b) < m(a) ? b : a)), a = this.ces.miesto(d.p, d.u, d.o, {}), k = this.ces.miesto(d.p, d.u + 1, d.o, {}); v.set(a.x, a.y, a.z); body.worldToLocal(v); z.nahr = { s: v.x < 0 ? -1 : 1, p: d.p, u: d.u, o: d.o, W: this.ces.os(d.p).W, dz: Math.hypot(k.x - body.position.x, k.z - body.position.z) > m(d) ? 1 : -1, dv: 1 }; } return z.nahr || null; }
    if (O.length < 2) return O[0] || null; const n = (e) => { const m = this.ces.miesto(e.p, e.u, e.o, {}); return (D && D.length ? D.filter((d) => d.p === e.p).length * 1e5 : 0) - this.ces.kBudove(e.p.st, m.x, m.z); }; return n(O[0]) >= n(O[1]) ? O[0] : O[1]; }

  /** miesto pri staničnej budove */
  doma(st) {
    const s = this.net.stations[st], P = this.world.platforms.filter((p) => p.st === st && p.rows.length > 1 && this.ces.os(p).W > 1.2); if (!P.length) return null; const B = this.world.buildings.filter((b) => b.st === st).sort((a, b) => b.r - a.r)[0], X = B ? B.c[0] : s.x, Z = B ? B.c[1] : s.z; let n = null, m = 1e9; for (const p of P) for (const r of this.ces.os(p).O) { const d = Math.hypot(r.x - X, r.z - Z); if (d < m) { m = d; n = { p, u: r.s }; } } const { L, W } = this.ces.os(n.p); n.u = Math.max(2, Math.min(L - 2, n.u)); n.o = Math.min(0.6, W * 0.2); return n;
  }
  novy(d) { const q = { p: d.p, u: d.u, o: d.o, x: 0, y: 0, z: 0, a: Math.random() * 6, v: 0, r: 1.55, w: 0, f: 0, ruka: 0 }; this.ces.miesto(d.p, d.u, d.o, q); return q; }

  /** vl = vlaky [{ id, v, body, flip, povol }], prvý je hráčov */
  update(c, vl, dt) {
    this.t += dt; if (this.gen !== this.net.gen) { this.gen = this.net.gen; this.reset(); } let st = -1, m = 700; this.net.stations.forEach((s, i) => { const d = Math.hypot(s.x - c.x, s.z - c.z); if (d < m) { m = d; st = i; } }); if (st < 0) { if (this.st >= 0) this.reset(); return; }
    if (st !== this.st) { this.reset(); this.st = st; this.halt = this.net.stations[st].halt; } if (this.halt && !this.vlak) return; if (!this.vlak && !this.q) { const d = this.doma(st); if (d) this.q = this.novy(d); }
    // vlak, ktorému sa venuje: najprv hráčov, potom najbližší stojaci
    { const W = this.T, z = W && this.ces.vl.get(W.id); if (z) { if (W.z && W.z !== z) { this.T = null; if (this.vlak) this.q = null; } else W.z = z; } } // súprava sa vymenila, služba začína znova
    const T = this.T; let t = null; for (const e of vl) if (Math.abs(e.v) < 0.12 && Math.hypot(e.body.position.x - c.x, e.body.position.z - c.z) < 500) { const s = this.strana(e.id, e.body, e.flip); if (this.vlak) { const z = this.ces.vl.get(e.id); if (!(T && T.id === e.id) && !(z && z.D && z.D.length)) continue; } if (!this.vlak && !(T && T.id === e.id) && this.ces.obsluzeny(e.id, st)) continue; if (s && this.world.platforms.includes(s.p)) { t = { e, s }; break; } }
    if (t && (!T || T.id !== t.e.id)) { this.T = { id: t.e.id, od: this.t, dal: 0, s: t.s }; const s = t.s; if (this.vlak) this.q = this.novy({ p: s.p, u: this.ku(s, 12), o: s.o * 0.7 }); else { if (!this.q || this.q.p !== s.p) this.q = this.novy({ p: s.p, u: this.ku(s, 26), o: 0.3 }); else if (Math.abs(this.q.u - this.ku(s)) > 45) { this.q.u = this.ku(s, 30); } } }
    else if (!t && T) { if (!T.odisiel) T.odisiel = this.t; if (this.t - T.odisiel > 7) { this.T = null; if (this.vlak) this.q = null; else if (this.q) { const d = this.doma(st); if (d && d.p === this.q.p) this.q.domov = d; } } }
    const q = this.q; for (const [i, g] of this.G.entries()) g.visible = !!q && i === (this.vlak ? 1 : 0); if (!q) return; const W = this.T; q.v = 0; let zdvih = 0, mava = 0, piska = 0; const po = W && W.dal ? this.t - W.dal : 0;
    if (W && W.dv && po > MAVA + PISK && (!W.odisiel || W.k)) { // zamával, zapískal, nastupuje; za ním sa zatvoria dvere
      const d = W.dv, x = q.x, y = q.z; if (!W.k) { if (this.ces.chod(q, d.u, d.o, dt)) W.k = 0.01; } else { W.k += dt * 0.62; q.v = 1; d.w.G.updateMatrixWorld(true); this.ces.prah(d, Math.min(1, W.k), q); if (Math.hypot(q.x - x, q.z - y) > 1e-4) this.ces.natoc(q, Math.atan2(-(q.x - x), -(q.z - y)), dt * 9); if (W.k >= 1) { W.hotov = this.t; this.ces.zatvor(W.id); this.povel(W.id, 'dvere', this.halt); this.q = null; for (const g of this.G) g.visible = false; return; } }
    } else if (W && this.vlak && W.dal && !W.dv && !W.odisiel && po > MAVA + PISK) { W.hotov = this.t; this.ces.zatvor(W.id); this.povel(W.id, 'dvere', this.halt); this.q = null; for (const g of this.G) g.visible = false; return; // bez dverí pri nástupišti
    } else if (W && !W.odisiel && t) {
      q.domov = null; const s = W.s, h = Math.max(0.2, s.W / 2 - 0.75); if (this.ces.chod(q, this.ku(s, this.vlak ? 12 : 6), Math.sign(s.o || 1) * h, dt)) { // stojí pri vlaku a pozerá na rušňovodiča, občas pozdĺž vlaku
        const b = this.ces.miesto(s.p, s.u, s.o), poz = !W.dal && Math.sin(this.t * 0.5) > 0.35, a = poz ? Math.atan2(q.x - b.x, q.z - b.z) : Math.atan2(-(b.x - q.x), -(b.z - q.z)); this.ces.natoc(q, a, dt * 4);
        if (this.vlak) { if (!W.dal && t.e.povol && this.t - W.od > 7 && (this.ces.hotovo(W.id) || this.t - W.od > 45)) { W.dal = this.t; const z = this.ces.vl.get(W.id), D = ((z && z.D) || []).filter((d) => d.p === q.p); W.dv = D.length ? D.reduce((a, d) => (Math.abs(d.u - q.u) < Math.abs(a.u - q.u) ? d : a)) : null; }
          if (W.dal) { const f = this.t - W.dal; if (f < MAVA) zdvih = mava = 1; else if (f < MAVA + PISK) { piska = 1; if (!W.pis) { W.pis = 1; this.povel(W.id, 'pisk', this.halt); } } } }
        else { if (!W.dal && t.e.povol && this.t - W.od > 9 && this.spr.hotovy(W.id)) { W.dal = this.t; this.povel(W.id, 'odchod', false); } if (W.dal) { zdvih = (this.t - W.dal) % 24 < 15 ? 1 : 0; mava = 1; } } }
    } else if (W && W.dal && this.t - W.odisiel < 5) { zdvih = 1; mava = 1; } else if (q.domov) { if (this.ces.chod(q, q.domov.u, q.domov.o, dt)) q.domov = null; } else if (Math.sin(this.t * 0.31) > 0.97) this.ces.natoc(q, q.a + 0.6, dt * 2);
    q.w += ((q.v > 0 ? 1 : 0) - q.w) * Math.min(1, dt * 8); q.f += dt * q.v * 4.4; q.ruka += (zdvih - q.ruka) * Math.min(1, dt * 5); const g = this.G[this.vlak ? 1 : 0]; g.position.set(q.x, q.y, q.z); g.rotation.y = q.a; g.userData.hyb(q.f, q.w, this.t, q.ruka, mava, piska);
  }
  /** nastúpil už sprievodca do vlaku? vlak bez cestujúcich naň nečaká */
  hotovy(id) { if (this.T && this.T.id === id) return !!this.T.hotov; const z = this.ces.vl.get(id); return !z || !z.D || !z.D.length; }
  /** miesto pri vlaku: pár metrov za okienkom, aby naň rušňovodič videl */
  ku(s, d = 8.5) { if (s.dv) d = Math.max(2, d - 6.5); const L = this.ces.os(s.p).L; let u = s.u + s.dz * d; if (u < 1 || u > L - 1) u = Math.max(1, Math.min(L - 1, u)); for (const [i, r] of this.ces.os(s.p).O.entries()) { const e = (r.s - s.u) * s.dz; if (i % 3 === 1 && i < this.ces.os(s.p).O.length - 1 && e > 3.6 && e < (u - s.u) * s.dz + 1.2 && d < 10) u = r.s - s.dz * 1.1; } return u; } // nie za lampou
}
