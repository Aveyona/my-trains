// Ľudia, ktorí dávajú odchod. Sprievodca (rola vlak) po nástupe zamáva zeleným terčíkom, zapíska a nastúpi, potom sa zatvoria dvere.
// Výpravca (rola stanica) je len v staniciach: keď ide vlak, vyjde z budovy, sleduje ho, zakýva mu a vráti sa dnu. Terčík nemá, na zastávkach nie je.
import { somTu } from './vyhybanie.js';
import * as THREE from 'three';
import { sprievodca } from './modely/vagony/ludia.js';
import { HV } from './modely/vagony/materialy.js';

const MAVA = 3.4, PISK = 1.9; // sekundy mávania a pískania pred nástupom sprievodcu
export class Vypravca {
  /** ces = cestujúci (súradnice nástupíšť a dvere vlakov), povel(id, co) = pisk | dvere, spr = sprievodca (keď je zadaný, táto postava je výpravca) */
  constructor(scene, ces, world, net, povel, spr = null) {
    Object.assign(this, { scene, ces, world, net, povel, spr, vlak: !spr, q: null, st: -1, t: 0, T: null, gen: -1 }); const m = HV;
    this.G = [sprievodca(m, { sem: 0.71, plet: 0xdca683, vlasy: 0x9a9690, ciapka: 0xc41616, hore: 0x18233d, dole: 0x141b30, prazdne: 1 }), sprievodca(m, { vypravka: 1 })]; for (const g of this.G) { g.visible = false; g.traverse((o) => { if (o.isMesh) o.castShadow = true; }); scene.add(g); }
  }
  reset() { this.q = this.mi = null; this.vonku = false; this.mavaj = 0; if (this.vd) this.vd.clear(); this.st = -1; this.T = null; for (const g of this.G) g.visible = false; }
  /** sprievodca, ktorého na nástupišti vidno */
  get vidno() { return this.T && this.T.skry ? null : this.q; }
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
    if (st !== this.st) { this.reset(); this.st = st; this.halt = this.net.stations[st].halt; } if (this.halt && !this.vlak) return; if (!this.vlak) return this.dozera(st, vl, dt);
    // vlak, ktorému sa venuje: najprv hráčov, potom najbližší stojaci
    { const W = this.T, z = W && this.ces.vl.get(W.id); if (z) { if (W.z && W.z !== z) { this.T = null; this.q = null; } else W.z = z; } } // súprava sa vymenila, služba začína znova
    const T = this.T; let t = null; for (const e of vl) if (Math.abs(e.v) < 0.12 && Math.hypot(e.body.position.x - c.x, e.body.position.z - c.z) < 500) { const s = this.strana(e.id, e.body, e.flip); const z = this.ces.vl.get(e.id); if (!(T && T.id === e.id) && !(z && z.D && z.D.length)) continue; if (s && this.world.platforms.includes(s.p)) { t = { e, s }; break; } }
    if (t && (!T || T.id !== t.e.id)) { this.T = { id: t.e.id, od: this.t, dal: 0, s: t.s }; const s = t.s; this.q = this.novy({ p: s.p, u: this.ku(s, 12), o: s.o * 0.7 }); const z = this.ces.vl.get(t.e.id), D = ((z && z.D) || []).filter((d) => d.p === s.p && d.w.G.parent); if (D.length) { const u = this.q.u, d = D.reduce((a, b) => (Math.abs(b.u - u) < Math.abs(a.u - u) ? b : a)); if (Math.abs(d.u - u) < 40) { this.T.vy = d; this.T.vk = 1; this.ces.prah(d, 1, this.q); } } }
    else if (!t && T) { if (!T.odisiel) T.odisiel = this.t; if (this.t - T.odisiel > 7) { this.T = null; this.q = null; } }
    const q = this.q; if (this.T && this.hracSpr && this.hracSpr(this.T.id)) this.T.skry = 1; /* sprievodcu robí hráč: dvere sa zatvoria ako inokedy, len postavu nevidno a nepíska */ const skry = !!(this.T && this.T.skry); for (const [i, g] of this.G.entries()) g.visible = !!q && i === 1 && !skry; if (!q) return; const W = this.T; q.v = 0; let zdvih = 0, mava = 0, piska = 0; const po = W && W.dal ? this.t - W.dal : 0;
    if (W && W.vk > 0 && !W.odisiel) { const d = W.vy, x = q.x, y = q.z; W.vk = Math.max(0, W.vk - dt * 0.7); d.w.G.updateMatrixWorld(true); this.ces.prah(d, W.vk, q); q.v = 1; if (Math.hypot(q.x - x, q.z - y) > 1e-4) this.ces.natoc(q, Math.atan2(-(q.x - x), -(q.z - y)), dt * 9); if (!W.vk) { q.u = d.u; q.o = d.o; this.ces.miesto(q.p, q.u, q.o, q); } } // vystúpi z vlaku prvý
    else if (W && W.dv && po > MAVA + PISK && (!W.odisiel || W.k)) { // zamával, zapískal, nastupuje; za ním sa zatvoria dvere
      const d = W.dv, x = q.x, y = q.z; if (!W.k) { if (this.ces.chod(q, d.u, d.o, dt)) W.k = 0.01; } else { W.k += dt * 0.62; q.v = 1; d.w.G.updateMatrixWorld(true); this.ces.prah(d, Math.min(1, W.k), q); if (Math.hypot(q.x - x, q.z - y) > 1e-4) this.ces.natoc(q, Math.atan2(-(q.x - x), -(q.z - y)), dt * 9); if (W.k >= 1) { W.hotov = this.t; this.ces.zatvor(W.id); this.povel(W.id, 'dvere', this.halt, skry); this.q = null; for (const g of this.G) g.visible = false; return; } }
    } else if (W && W.dal && !W.dv && !W.odisiel && po > MAVA + PISK) { W.hotov = this.t; this.ces.zatvor(W.id); this.povel(W.id, 'dvere', this.halt, skry); this.q = null; for (const g of this.G) g.visible = false; return; // bez dverí pri nástupišti
    } else if (W && !W.odisiel && t) {
      const s = W.s, h = Math.max(0.2, s.W / 2 - 0.75); if (this.ces.chod(q, this.ku(s, 12), Math.sign(s.o || 1) * h, dt)) { // stojí pri vlaku a pozerá na rušňovodiča, občas pozdĺž vlaku
        const b = this.ces.miesto(s.p, s.u, s.o), poz = !W.dal && Math.sin(this.t * 0.5) > 0.35, a = poz ? Math.atan2(q.x - b.x, q.z - b.z) : Math.atan2(-(b.x - q.x), -(b.z - q.z)); this.ces.natoc(q, a, dt * 4);
        if (!W.dal && t.e.povol && this.t - W.od > 7 && (this.ces.hotovo(W.id) || this.t - W.od > 45)) { W.dal = this.t; const z = this.ces.vl.get(W.id), D = ((z && z.D) || []).filter((d) => d.p === q.p); W.dv = D.length ? D.reduce((a, d) => (Math.abs(d.u - q.u) < Math.abs(a.u - q.u) ? d : a)) : null; }
          if (W.dal) { const f = this.t - W.dal; if (f < MAVA) zdvih = mava = 1; else if (f < MAVA + PISK) { piska = 1; if (!W.pis) { W.pis = 1; if (!skry) this.povel(W.id, 'pisk', this.halt); } } } }
    }
    q.w += ((q.v > 0 ? 1 : 0) - q.w) * Math.min(1, dt * 8); q.f += dt * q.v * 4.4; q.ruka += (zdvih - q.ruka) * Math.min(1, dt * 5); if (skry) return; somTu(q.x, q.y, q.z); const g = this.G[1]; g.position.set(q.x, q.y, q.z); g.rotation.y = q.a; g.userData.hyb(q.f, q.w, this.t, q.ruka, mava, piska);
  }
  /** ide tadiaľto vlak? [prichádza alebo práve prechádza, najbližší vlak, komu zakývať]; stojaci vlak výpravcu drží vonku len chvíľu */
  prechod(q, vl, dt) {
    const D = this.vd || (this.vd = new Map()), je = new Set(); let ide = false, b = null, m = 260; for (const e of vl) { const p = e.body.position, d = Math.hypot(p.x - q.x, p.z - q.z), v = Math.abs(e.v); if (d > 900) continue; je.add(e.id); let z = D.get(e.id); if (!z) D.set(e.id, (z = { d, k: 0, st: 0 })); if (Math.abs(d - z.d) > 0.02) z.bl = d < z.d; z.d = d; if (d < m) { m = d; b = p; }
      if (v > 0.5) { z.st = 0; if (d < 170 || (z.bl && d < v * 24)) ide = true; if (z.bl && d < Math.max(45, v * 3.2) && !z.k) { z.k = 1; this.mavaj = 4.2; } if (d > 320) z.k = 0; } else if (d < 170 && (z.st += dt) < 50 && this.vonku) ide = true; }
    for (const id of D.keys()) if (!je.has(id)) D.delete(id); return [ide, b];
  }
  /** výpravca: keď sa blíži vlak, vyjde z budovy, postaví sa na spevnenú plochu, vlak sleduje a zakýva mu, potom sa vráti dnu; vlaky nevypravuje */
  dozera(st, vl, dt) {
    const n = this.ces.chodci.lines.length + ':' + this.world.buildings.length + ':' + (this.world.dlazby || []).length, g = this.G[0]; this.G[1].visible = false; if (!this.mi || this.kde !== n) { this.kde = n; const d = this.priBudove(st); if (d) { this.mi = d; if (this.q && !this.q.cesta) { this.q.x = d.x; this.q.z = d.z; this.q.y = d.y; } } } const M = this.mi; if (!M) { this.q = null; g.visible = false; return; }
    let [ide, b] = this.prechod(M, vl, dt); { const p = this.hrac && this.hrac(); if (p && Math.hypot(p.x - M.x, p.z - M.z) < 25) { ide = true; if (!b && Math.hypot(p.x - M.x, p.z - M.z) < 6) b = p; } } /* k hráčovi, ktorý príde pešo, vyjde tiež */ if (ide) this.pokoj = 0; else this.pokoj = (this.pokoj || 0) + dt; const dv = M.dv, chce = !dv || ide || (this.vonku && this.pokoj < 5); let q = this.q;
    if (chce && !q) { q = this.q = { a: M.von, w: 0, f: 0, ruka: 0, r: 1.5, x: dv ? dv[0] : M.x, z: dv ? dv[1] : M.z, y: M.y }; this.mavaj = 0; } if (!q) { g.visible = false; return; } g.visible = true; this.vonku = chce;
    const [X, Z] = chce ? [M.x, M.z] : dv, dx = X - q.x, dz = Z - q.z, d = Math.hypot(dx, dz), hov = q.hov > 0; if (hov) q.hov -= dt; q.v = 0; q.cesta = d > 0.05;
    if (d > 0.05 && !hov) { const k = Math.min(1, q.r * dt / d); q.x += dx * k; q.z += dz * k; q.v = 1; this.ces.natoc(q, Math.atan2(-dx, -dz), dt * 7); q.y += (this.ces.zem(q.x, q.z, q.y) - q.y) * Math.min(1, dt * 9); if (this.mavaj > 0) this.mavaj = Math.max(this.mavaj, 3); }
    else if (!chce && !hov) { this.q = null; this.vonku = false; g.visible = false; return; }
    else if (!hov) { const a = b ? Math.atan2(-(b.x - q.x), -(b.z - q.z)) : M.von + Math.sin(this.t * 0.12) * 0.7; let r = a - M.von; while (r > Math.PI) r -= 6.283185; while (r < -Math.PI) r += 6.283185; this.ces.natoc(q, M.von + Math.max(-1.25, Math.min(1.25, r)), dt * 2.4); } // čelo vlaku, inak koľaje
    const kyva = !q.v && !hov && this.mavaj > 0; if (kyva) this.mavaj -= dt; q.ruka += ((kyva ? 1 : 0) - q.ruka) * Math.min(1, dt * 5); q.w += (q.v - q.w) * Math.min(1, dt * 8); q.f += dt * q.v * 6.6; g.position.set(q.x, q.y, q.z); g.rotation.y = q.a; g.userData.hyb(q.f, q.w, this.t);
    const R = g.userData.ruky[1].rotation; if (q.ruka > 0.02) R.x += (2.75 - R.x) * q.ruka; R.z = Math.sin(this.t * 6) * 0.38 * q.ruka;
  }
  /** miesto pri stene staničnej budovy, najradšej na dlažbe alebo nástupišti, s výhľadom na koľaje: { x, z, y, von: natočenie, dv: miesto pri stene, odkiaľ vychádza }; bez budovy na nástupišti (bez dv) */
  priBudove(st) {
    const d = this.doma(st); if (!d) return null; const { ces, net, world } = this, p = ces.miesto(d.p, d.u, 0, {}), P = world.platforms.filter((q) => q.st === st && q.rows.length > 1), D = (world.dlazby || []).map((q) => q.ob); let n = null;
    const vnutri = (x, z) => world.buildings.some((b) => { if (Math.hypot(b.c[0] - x, b.c[1] - z) > b.r + 3) return false; let v = false; const B = b.pts; for (let i = 0, j = B.length - 1; i < B.length; j = i++) if ((B[i][1] > z) !== (B[j][1] > z) && x < (B[j][0] - B[i][0]) * (z - B[i][1]) / (B[j][1] - B[i][1]) + B[i][0]) v = !v; return v; });
    const dlazba = (x, z) => D.some(([X, Z, a, b, u0, u1, v0, v1]) => { const e = x - X, f = z - Z, u = e * a + f * b, v = -e * b + f * a; return u > u0 + 0.4 && u < u1 - 0.4 && v > v0 + 0.4 && v < v1 - 0.4; }) || P.some((q) => ces.naPerone(q, x, z, -0.5));
    for (const b of world.buildings) { if (b.st !== st || b.pts.length < 3) continue; for (let i = 0; i < b.pts.length; i++) { const a = b.pts[i], c = b.pts[(i + 1) % b.pts.length], L = Math.hypot(c[0] - a[0], c[1] - a[1]); if (L < 4) continue; const ex = (c[0] - a[0]) / L, ez = (c[1] - a[1]) / L;
      for (let u = 1.5; u < L - 1; u += 2.5) for (const s of [1, -1]) for (const od of [1.8, 1.2]) { const wx = a[0] + ex * u, wz = a[1] + ez * u, nx = -ez * s, nz = ex * s, x = wx + nx * od, z = wz + nz * od, k = net.near(x, z, 26); if (k < 2.7 || k > 25) continue; const dl = dlazba(x, z), m = k - Math.min(20, b.r) * 0.6 - (dl ? 14 : 0) + Math.abs(u / L - 0.5) * 6; if (n && n.m <= m) continue; if (net.near(x + nx * 2, z + nz * 2, 30) > k - 1.5 || vnutri(x, z) || vnutri(wx + nx * 0.4, wz + nz * 0.4)) continue; const y = ces.zem(x, z, p.y); if (Math.abs(y - p.y) > 1.6 || [-1.2, 1.2].some((q) => Math.abs(ces.zem(x + ex * q, z + ez * q, y) - y) > 0.25)) continue; n = { m, x, z, y, von: Math.atan2(-nx, -nz), dv: [wx - nx * 0.5, wz - nz * 0.5], nx, nz }; } } }
    if (n) { const { x, z, nx, nz } = n; for (let e = 0.4; e < 9; e += 0.4) { const a = x + nx * e, c = z + nz * e; if (net.near(a, c, 5) < 3.1 || vnutri(a, c) || !dlazba(a, c) || Math.abs(ces.zem(a, c, n.y) - n.y) > 0.2) break; n.x = a; n.z = c; } return n; } // bližšie ku koľaji, len po dlažbe a nástupišti
    const q = ces.miesto(d.p, d.u, d.o, {}), k = ces.miesto(d.p, d.u, d.o + 1, {}); return { x: q.x, z: q.z, y: q.y, von: Math.atan2(-(k.x - q.x), -(k.z - q.z)) };
  }
  /** miesto pri vlaku: pár metrov za okienkom, aby naň rušňovodič videl */
  ku(s, d = 8.5) { if (s.dv) d = Math.max(2, d - 6.5); const L = this.ces.os(s.p).L; let u = s.u + s.dz * d; if (u < 1 || u > L - 1) u = Math.max(1, Math.min(L - 1, u)); return u; }
}
