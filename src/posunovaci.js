// Ľudia pri vozňoch: posunovač ukazuje rušňovodičovi pri dochádzaní k vozňom, zapája a rozpája medzi nárazníkmi a pri sunutí sa vezie na stupačke.
// Vozmajster obchádza stojaci nákladný vlak a poklepáva brzdy. Obaja sú len pre oko, jazdu nezdržia: keď sa vlak pohne, odstúpia.
import * as THREE from 'three';
import { Clen, POZY, UDERY, nohy, predklon } from './clen.js';
import { Baterka, baterka, pri } from './baterka.js';

const v = new THREE.Vector3(), BOK = 2.35, VEST = 0xff6a12;
const ruky = (G, a, b, za = 0, zb = 0) => { G.children[4].rotation.set(a, 0, za); G.children[5].rotation.set(b, 0, zb); };
Object.assign(POZY, {
  // znamenia posunu: priblížiť (pravá ruka hore a dolu), ešte kúsok (ruky pred sebou), stoj (obe ruky hore)
  blizko: (G, t) => ruky(G, 0.1, 1.9 + Math.sin(t * 3.2) * 0.75, 0, 0.1), kusok: (G, t) => { const s = 0.28 + Math.sin(t * 2.4) * 0.12; ruky(G, 1.45, 1.45, s, -s); }, stoj: (G, t) => ruky(G, 2.75 + Math.sin(t * 8) * 0.08, 2.75 + Math.sin(t * 8) * 0.08, -0.25, 0.25),
  zapaja: (G, t) => { const s = Math.sin(t * 4.2) * 0.2; ruky(G, 0.95 + s, 1.05 - s, 0.15, -0.15); G.rotation.x = -0.42; }, stupacka: (G) => { ruky(G, 0.15, 1.75, 0, 0.12); G.children[2].rotation.x = 0.12; },
  // vozmajster: zohne sa k brzde, dvakrát poklepe po klátiku, raz po kolese a počúva; pri odbrzdenej brzde stačí jeden ľahký úder; pri kotúčovej brzde si posvieti na ukazovateľ
  klepe: (G, t, pt = t % 2.6) => zohne(G, 0.88, pt, UDERY.klepe, 0.9), klepe1: (G, t, pt = t % 2.1) => zohne(G, 0.84, pt, UDERY.klepe1, 0.5),
  ukazovatel: (G, t, pt = 1) => { nohy(G, 0.5, -0.55, 0.05, -0.35); predklon(G, 0.5, 0.04); ruky(G, 0.75, 0.5 + 0.75 * mak(pt, 0.4, 0.8) * (1 - mak(pt, 1.3, 1.6)), 0, 0.1); G.children[1].rotation.set(-0.35 + Math.sin(Math.max(0, pt - 1.1) * 9) * 0.12 * (pt > 1.1 && pt < 1.8 ? 1 : 0), 0, 0); },
  podVozen: (G, t) => { nohy(G, 1.5, -1.5, -0.05, -1.5); predklon(G, 0.62, 0.42); ruky(G, 0.7, 0.15); G.children[1].rotation.set(-0.1, Math.sin(t * 1.9) * 0.5, 0); },
});
Object.assign(UDERY, { klepe: [[0.78, 'klatik'], [1.18, 'klatik'], [1.74, 'koleso']], klepe1: [[0.7, 'klatik'], [1.2, 'koleso']] });
function mak(t, a, b) { const k = Math.max(0, Math.min(1, (t - a) / (b - a))); return k * k * (3 - 2 * k); }
/** predklon k brzde a údery: pomalý nápriah, rýchly úder a malý odskok; po poslednom údere postava nakloní hlavu a počúva */
function zohne(G, k, pt, U, sila) {
  let a = 0.12; for (const [t] of U) { const d = pt - t; if (d > -0.3 && d <= -0.07) a = 0.12 + sila * mak(d, -0.3, -0.1); else if (d > -0.07 && d <= 0) a = -0.2 + (0.32 + sila) * (-d / 0.07); else if (d > 0 && d < 0.25) a = -0.2 + 0.3 * Math.sin(d / 0.25 * Math.PI) + 0.32 * (d / 0.25); }
  const po = pt - U[U.length - 1][0], pocuva = mak(po, 0.1, 0.3) * (1 - mak(po, 0.6, 0.85)); nohy(G, 0.62, -0.72, -0.15, -0.4); predklon(G, k, 0.07); ruky(G, 0.55, a, 0, 0.06); G.children[1].rotation.set(-0.5 + pocuva * 0.25, pocuva * 0.45, pocuva * 0.3);
}

export class Posunovaci {
  /** h = { S, scene, net, ces, vlak, spr, loko() → teleso rušňa, posun() → prebieha úloha posunu, ai() → automatické vlaky, center, snd, toast } */
  constructor(h) { this.h = h; this.T = 0; this.p = null; this.m = null; this.tH = 0; this.mat = new THREE.MeshLambertMaterial({ vertexColors: true }); this.dal = 0; h.spr.spriahnute = (co, w, ref) => { this.spoj = { co, w, ref, t: this.T }; if (co === 'spoj' && this.spojene) this.spojene(); }; }
  reset() { for (const k of ['p', 'm']) if (this[k]) { this[k].c.bat?.zahod(); this[k].c.zahod(); this[k] = null; } this.spoj = null; }
  /** koniec vozňa w, ktorý je bližšie k bodu r: [znamienko z, polovica dĺžky] */
  koniec(w, r) { const L = w.z.len / 2; w.G.updateMatrixWorld(true); const a = w.G.localToWorld(v.set(0, 0, L)).distanceTo(r), b = w.G.localToWorld(v.set(0, 0, -L)).distanceTo(r); return [a < b ? 1 : -1, L]; }
  /** strana vlaku ďalej od ostatných koľají */
  strana(w, z) { const { net } = this.h, k = (s) => { const q = w.G.localToWorld(v.set(s * 4.2, 0, z)); return net.near(q.x, q.z, 9) - Math.min(3, Math.abs(this.h.ces.zem(q.x, q.z, w.G.position.y) - w.G.position.y + 0.6)); }; return k(1) >= k(-1) ? 1 : -1; }
  /** kde sa kontroluje brzda vozňa: vonkajší klátik pri krajných dvojkolesiach (dvojnápravový vozeň len raz), pri kotúčovej brzde ukazovateľ na boku; e = predný koniec */
  brzdy(w, e) { const m = (w.t && w.t.m) || {}, b = w.z.bogie || w.z.len * 0.3; return m.novy ? { kot: 1, z: [e * b * 0.55] } : m.naprava ? { z: [e * (b + 0.5)] } : { z: [e * (b + 1.25), -e * (b + 1.25)] }; }
  svet(w, x, z) { w.G.updateMatrixWorld(true); const q = w.G.localToWorld(v.set(x, 0, z)); return [q.x, q.z, w.G.position.y - 0.4]; }
  novy(klad) { return new Clen({ scene: this.h.scene, ces: this.h.ces }, this.mat, { hore: VEST, dole: 0x2c3a52, ciapka: klad ? 0xd23a2a : 0xf4f4ee, uniforma: 0 }, klad ? { nastroj: Object.assign((b) => b.rod([0, -0.55, 0.02], [0, -0.6, -0.62], 0.014, 0x8a6a3a, 6).box(0, -0.62, -0.62, 0.035, 0.05, 0.16, 0x55595c), { lava: baterka }) } : {}); }

  // ---------------------------------------------------------------- posunovač
  krokP(dt) {
    const { S, vlak, spr, center } = this.h, rych = Math.abs(S.v); let p = this.p; const J = this.spoj;
    if (J) { // práve sa spriahlo alebo rozpojilo
      this.spoj = null; if (J.w.G.parent) { const r = J.ref.isObject3D ? J.ref : J.ref.G, [e, L] = this.koniec(J.w, r.position), s = p ? p.s : this.strana(J.w, e * L), [x, z, y] = this.svet(J.w, s * BOK, e * (L + 0.2)); if (!p) { p = this.p = { c: this.novy(), s }; p.c.na(x, z, y); } const [mx, mz] = this.svet(J.w, s * 0.42, e * (L + 0.55)), a = Math.atan2(-(J.w.G.position.x - mx), -(J.w.G.position.z - mz)); p.c.zrus(); p.jazda = null; p.c.strecha = false; if (Math.hypot(p.c.x - x, p.c.z - z) > 25) p.c.na(x, z, y);
        p.w = J.w; p.e = e; p.stav = 'medzi'; p.od = this.T; p.von = [x, z]; p.c.chod(x, z, 1.9).chod(mx, mz, 1.1).cakaj(J.co === 'odpoj' ? 4.2 : 5.4, 'zapaja', a).chod(x, z, 1.2).cakaj(2.6, J.co === 'odpoj' ? 'mava' : 'blizko').robi(() => { p.stav = 'hotovo'; p.od = this.T; }); }
    }
    if (p && p.stav === 'medzi') { if (rych > 0.15 && !p.utek) { p.utek = 1; p.c.zrus().chod(...p.von, 3.4).cakaj(1.5, 'stoj').robi(() => { p.stav = 'hotovo'; p.od = this.T; p.utek = 0; }); } }
    else if ((this.tH -= dt) <= 0) {
      this.tH = 0.35; const n = spr.M.size && rych < 9 && (!vlak.voz.length || this.h.posun() || spr.odpojene) && !vlak.car ? spr.najblizsie() : null; let ok = false;
      if (n && n.m < 75 && n.m > 0.01) { // ide k vozňom: stojí pri ich konci a ukazuje
        const V = n.o.voz, w = n.k === 'p' ? V[0] : V[V.length - 1], r = vlak.voz.length ? vlak.voz[vlak.voz.length - 1].G : this.h.loko(); if (w && w.G.parent && r) { ok = true; const [e, L] = this.koniec(w, r.position); if (!p || p.w !== w || p.stav !== 'ukazuje') { const s = this.strana(w, e * L), [x, z, y] = this.svet(w, s * (BOK + 0.35), e * (L - 0.6)); if (!p) { p = this.p = { c: this.novy(), s }; p.c.na(x, z, y); } else { p.c.zrus(); p.c.strecha = false; p.jazda = null; if (Math.hypot(p.c.x - x, p.c.z - z) > 40) p.c.na(x, z, y); else p.c.chod(x, z, 2.2); } Object.assign(p, { s, w, stav: 'ukazuje' }); }
          p.od = this.T; if (p.c.U.length < 2 && !(p.c.U[0] && p.c.U[0].u === 'chod')) { const g = r.position; p.c.zrus().cakaj(1.2, rych < 0.06 && n.m > 6 ? 'blizko' : n.m < 2.2 ? 'stoj' : n.m < 14 ? 'kusok' : 'blizko', Math.atan2(-(g.x - p.c.x), -(g.z - p.c.z))); } } }
      if (!ok && p && p.stav === 'ukazuje') { p.stav = 'hotovo'; p.od = this.T; }
      // pri sunutí vozňov v úlohe posunu sa vezie na stupačke krajného vozňa
      const K = vlak.voz[vlak.voz.length - 1], sunie = this.h.posun() && K && !K.zb && S.v * -S.flip > 0.25 && rych < 8.5; if (sunie && !ok && !(p && p.stav === 'jazda')) { if (this.T - (this.tJ || -99) > 4) { const r = vlak.voz.length > 1 ? vlak.voz[vlak.voz.length - 2].G : this.h.loko(), [e, L] = this.koniec(K, r.position), s = this.strana(K, -e * L); if (!p) p = this.p = { c: this.novy(), s }; p.c.zrus(); Object.assign(p, { s, w: K, stav: 'jazda', jazda: [s * 1.34, -e * (L + 0.12)] }); p.c.strecha = true; p.c.g.visible = true; } }
      if (p && p.stav === 'jazda' && !sunie) { if (rych < 0.1 || !this.h.posun() || rych > 8.5 || !p.w.G.parent) { const [x, z, y] = p.w.G.parent ? this.svet(p.w, p.s * BOK, p.jazda[1]) : [p.c.x, p.c.z, p.c.y]; p.jazda = null; p.c.strecha = false; p.c.x = x; p.c.z = z; p.c.y = this.h.ces.zem(x, z, y); p.stav = 'hotovo'; p.od = this.tJ = this.T; } }
    }
    if (!p) return; if (p.jazda) { const [x, z] = p.jazda, q = p.w.G.localToWorld(v.set(x, (p.w.F || 1.2) - 0.55, z)); p.c.x = q.x; p.c.y = q.y; p.c.z = q.z; p.c.a = p.w.G.rotation.y + (z < 0 ? 0 : Math.PI); p.c.zrus(); p.c.vzdy = 'stupacka'; } else p.c.vzdy = null; p.c.krok(dt, this.T);
    const D = Math.hypot(p.c.x - center.x, p.c.z - center.z); if (D > 420 || (p.stav === 'hotovo' && this.T - p.od > (this.h.posun() ? 60 : 25) && D > 45) || (p.w && !p.w.G.parent && p.stav !== 'hotovo' && !p.c.U.length)) { p.c.zahod(); this.p = null; }
  }

  // ---------------------------------------------------------------- vozmajster
  /** stojaci nákladný vlak, ktorý treba prezrieť: najprv hráčov, potom najbližší automatický */
  vlakNaPrehliadku() {
    const { S, vlak, center } = this.h, nakl = (V) => V.voz.length > 2 && V.voz.every((w) => w.G.parent && (w.zb !== undefined || (w.t && w.t.m && w.t.m.nakl))); if (Math.abs(S.v) < 0.05 && !this.h.posun() && nakl(vlak)) return { V: vlak, L: this.h.loko(), v: () => Math.abs(S.v) };
    let b = null, m = 260; for (const g of this.h.ai()) { if (Math.abs(g.v || 0) > 0.05 || !g.V || !g.V.voz.length || !nakl(g.V)) continue; const p = g.L.body.position, d = Math.hypot(p.x - center.x, p.z - center.z); if (d < m) { m = d; b = { V: g.V, L: g.L.body, v: () => Math.abs(g.v || 0) }; } } return b;
  }
  krokM(dt) {
    const { center } = this.h; let m = this.m; if (!m) { if ((this.dal -= dt) > 0) return; this.dal = 3; const q = this.vlakNaPrehliadku(); if (!q || q.V.prezrety === q.V.voz || (q.V === this.h.vlak && this.skusa && this.skusa())) { this.kand = null; return; } if (this.kand !== q.V.voz) { this.kand = q.V.voz; return; } // stojí aspoň pár sekúnd
      const w = q.V.voz[0], [e, L] = this.koniec(w, q.L.position), s = this.strana(w, 0), [x, z, y] = this.svet(w, s * BOK, e * (L + 0.4)); if (Math.hypot(x - center.x, z - center.z) > 260) return; m = this.m = { ...q, voz: q.V.voz, c: this.novy(1), s, i: 0 }; q.V.prezrety = q.V.voz; m.c.na(x, z, y); m.c.r = 1.7; m.c.uder = (d) => { if (this.h.tuk && Math.hypot(m.c.x - center.x, m.c.z - center.z) < 70) this.h.tuk(m.c, d, true); }; this.plan(m); }
    if (m.stav !== 'von' && (m.v() > 0.12 || m.V.voz !== m.voz)) { m.stav = 'von'; const c = m.c, w = m.voz[Math.min(m.i, m.voz.length - 1)]; c.zrus(); if (w.G.parent) { const q = w.G.worldToLocal(v.set(c.x, c.y, c.z)), z = q.z, [x, zz] = this.svet(w, m.s * (BOK + 1.0), z); if (this.h.net.near(x, zz, 3) > 1.9) c.chod(x, zz, 2); } c.cakaj(14, 'volny').zmiz(); }
    m.c.krok(dt, this.T); if (this.h.noc) (m.c.bat ||= new Baterka(this.h.scene, this.h.ces)).krok(m.c, ...pri(m.c, m.voz.map((w) => [w.G, w.z.len / 2])), this.h.noc()); if (m.c.hotovy || Math.hypot(m.c.x - center.x, m.c.z - center.z) > 420) { m.c.bat?.zahod(); m.c.zahod(); this.m = null; this.dal = 6; }
  }
  /** cesta popri vlaku: pri každom vozni poklepe jeden podvozok, pri každom treťom sa pozrie aj pod vozeň */
  plan(m) {
    const { voz, s, c } = m; voz.forEach((w, i) => c.robi(() => { m.i = i; if (!w.G.parent) return; const r = i ? voz[i - 1].G.position : m.L.position, [e, L] = this.koniec(w, r), B = this.brzdy(w, e), b = (w.z.bogie || L * 0.6), U = c.U, dal = U.slice(); c.U = []; const j = B.z.length > 1 && i % 2 ? 1 : 0, zb = B.z[j], [x1, z1] = this.svet(w, s * BOK, e * b), [x2, z2] = this.svet(w, s * BOK, -e * b), [x3, z3] = this.svet(w, s * 1.95, zb), a = (x, z, k) => { const [p, q] = this.svet(w, 0, k); return Math.atan2(-(p - x), -(q - z)); }; if (j) c.chod(x1, z1).chod(x2, z2); c.chod(x3, z3).cakaj(B.kot ? 1.9 : 2.6, B.kot ? 'ukazovatel' : 'klepe', a(x3, z3, zb)); if (i % 3 === 1) c.cakaj(2.4, 'podVozen', a(x3, z3, zb)); c.chod(x2, z2); c.U.push(...dal); }));
    c.robi(() => { const w = voz[voz.length - 1]; if (!w.G.parent) return; const p = m.L.position, dal = c.U.slice(); c.U = []; c.cakaj(4, 'mava', Math.atan2(-(p.x - c.x), -(p.z - c.z))).cakaj(8).zmiz(); c.U.push(...dal); m.stav = 'von'; });
  }
  krok(dt) { this.T += dt; if (!this.h.S.run || this.h.S.sleduj || this.h.S.havaria) { if (this.p || this.m) this.reset(); this.spoj = null; return; } this.krokP(dt); this.krokM(dt); }
}
// pre prehľad modelov v administrácii (katalog.js)
export { VEST };
