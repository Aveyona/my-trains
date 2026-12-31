// Revízor: keď je hráč medzi cestujúcimi, občas prejde vozňom a kontroluje lístky. Kto lístok nemá, vyhovára sa, zaplatí alebo v najbližšej stanici vystúpi.
// Je to len vo vozni, v ktorom hráč je; väčší spor s čiernym pasažierom rieši rušňovodič ako udalosť (src/udalosti.js, ciernyp).
import * as THREE from 'three';
import { Stavbar as Builder } from './build.js';
import { sprievodca } from './modely/vagony/ludia.js';
import { HM } from './modely/vagony/materialy.js';
import { F, predlz } from './modely/vagony/spolocne.js';

const R = Math.random, vyber = (L) => L[R() * L.length | 0];
const VYHOVORKY = ['Lístok mám v druhej bunde, tá ostala doma.', 'Veď ja vystupujem hneď na najbližšej.', 'Pes mi ho zjedol, naozaj!', 'Kúpil som si ho v mobile, ale vybila sa mi batéria.', 'Myslel som, že v nedeľu sa neplatí.', 'Pokladňa bola zatvorená a automat mi vrátil mince.'];
const DOBRE = ['Ďakujem, šťastnú cestu.', 'V poriadku, ďakujem.', 'Ďakujem. Prestupujete o dve stanice.', 'Lístok platí, pekný deň.'];

export class Revizor {
  /** h = { vagon, vlak, ws() → sedadlo hráča alebo null, toast } */
  constructor(h) { this.h = h; this.t = 0; this.dal = 45 + R() * 60; this.W = null; }
  postav() { if (this.G) return; this.G = sprievodca(HM, { plet: 0xd9a57f, vlasy: 0x8a8580, hore: 0x23272e, dole: 0x2b2f38, topanky: 0x111111, ciapka: 0, uniforma: 1, prazdne: 1 }); const b = new Builder(); b.box(0, 0, 0, 0.1, 0.018, 0.17, 0x16181b).box(0, 0.0105, 0, 0.085, 0.003, 0.14, 0x9fd0e8); const m = new THREE.Mesh(b.build(), new THREE.MeshLambertMaterial({ vertexColors: true })); m.geometry.userData.hned = 1; m.position.set(-0.06, 1.17, -0.36); m.rotation.x = 0.55; this.pr = m; this.G.add(m); }
  os(m, z) { const O = m.os; let i = 1; while (i < O.length - 1 && O[i][0] < z) i++; const k = Math.max(0, Math.min(1, (z - O[i - 1][0]) / (O[i][0] - O[i - 1][0]))); return O[i - 1][1] + (O[i][1] - O[i - 1][1]) * k; }
  von() { if (!this.W) return; if (this.G.parent) this.G.parent.remove(this.G); this.W = null; this.dal = this.t + 420 + R() * 300; }
  /** zastávky pri sediacich, jeden z nich možno nemá lístok; hráčovo sedadlo je medzi nimi */
  zacni(K) {
    this.postav(); const v = K.v, m = v.t.m, L = 11.3 + predlz(v.z.len), s = (K.z > 0 ? -1 : 1), V = this.h.vagon, S = V.sediaci().map((k) => ({ k, ...V.lu.sedia[k] })).filter((q) => Math.abs(q.z) < L - 1.2).sort((a, b) => (a.z - b.z) * -s), Q = []; for (const q of S) if (!Q.length || Math.abs(q.z - Q[Q.length - 1].z) > 1.7) Q.push(q); while (Q.length > 7) Q.splice(R() * Q.length | 0, 1);
    const p = this.h.ws(); if (p) { Q.push({ hrac: 1, x: p.x, z: p.z }); Q.sort((a, b) => (a.z - b.z) * -s); } const C = Q.filter((q) => !q.hrac); if (C.length > 2 && R() < 0.6) vyber(C.slice(1)).bez = 1;
    Object.assign(this, { W: v, m, z: s * L, L, s, Q, a: s > 0 ? 0 : Math.PI, f: 0, w: 0, stav: 'ide', tc: 0, ciel: null, cak: 0 }); v.I.add(this.G);
  }
  /** pri sedadle: čo sa povie a ako dlho to trvá */
  kontrola(q) {
    const T = this.h.toast, V = this.h.vagon; if (q.hrac && this.h.cest && this.h.cest()) { T('<b>Sprievodca:</b> Dobrý deň, váš lístok, prosím.'); this.tc = 5; this.h.kontrola(); return; } if (q.hrac) { T('<b>Revízor:</b> ' + vyber(['Dobrý deň, kolega. Rušňovodiči lístok nepotrebujú, pekný deň.', 'Kontrola lístkov. Aha, vy ste od nás, v poriadku.'])); this.tc = 3.2; return; }
    if (!q.bez) { this.tc = 2.2 + R() * 1.4; if (!this.rec && Math.abs(q.z - this.K.z) < 4) { this.rec = 1; T('<b>Revízor:</b> Dobrý deň, cestovné lístky, prosím.'); } else if (R() < 0.3 && Math.abs(q.z - this.K.z) < 4) T('<b>Revízor:</b> ' + vyber(DOBRE)); return; }
    this.rec = 1; this.tc = 14; const w = this.W, stale = () => this.W === w, po = (t, f) => setTimeout(() => { if (stale()) f(); }, t * 1000); T('<b>Revízor:</b> Váš lístok, prosím. Nemáte? A prečo?'); po(3.6, () => T('<b>Cestujúci:</b> ' + vyber(VYHOVORKY)));
    if (R() < 0.55) po(8, () => T('<b>Revízor:</b> Ľutujem, bude to s prirážkou. Ďakujem, tu je doklad o zaplatení.')); else po(8, () => { T('<b>Revízor:</b> Tak si v najbližšej stanici vystúpite. Zoberte si veci.'); if (V.W === w && V.obs && V.obs.has(q.k) && !V.skr.has(q.k)) { const c = V.vstan(q.k, 'kdveram'); if (c) c.do = V.t + 900; } });
  }
  krok(dt) {
    this.t += dt; if (this.h.hracSpr()) { this.von(); this.dal = Math.max(this.dal, this.t + 60); return; } /* lístky kontroluje hráč */ const V = this.h.vagon, K = (this.K = V.K), v = K && K.v, m = v && v.t && v.t.m, ok = V.W && V.W === v && V.M && V.P && V.P.hotova && m && m.os && !m.podlaha && !m.jedia && v.I && v.I.parent; if (this.W && (!ok || v !== this.W)) return this.von(); if (!ok) return;
    if (!this.W) { if (this.t < this.dal) return; if (V.v < 3 || V.sediaci().length < 3) { this.dal = this.t + 8; return; } this.rec = 0; this.zacni(K); }
    dt = Math.min(dt, 0.1); let ide = 0, ciel = this.a; const x = this.os(this.m, this.z); if (this.stav === 'ide') {
      const q = this.Q[0], zc = q ? q.z : -this.s * this.L, dz = zc - this.z, d = Math.abs(dz), sm = Math.sign(dz), pred = Math.hypot(K.x - x, K.z - this.z) < 0.75 && (K.z - this.z) * sm > 0 && !this.h.ws(); if (pred) this.cak += dt; else this.cak = Math.max(0, this.cak - dt * 0.3); if (d < 0.05) { if (!q) return this.von(); this.Q.shift(); this.teraz = q; this.stav = 'stoji'; this.kontrola(q); } else if (!pred || this.cak > 1.6) { this.z += sm * Math.min(d, 0.85 * dt); ciel = sm > 0 ? Math.PI : 0; ide = 1; }
    } else { ciel = this.teraz.x < x ? Math.PI / 2 : -Math.PI / 2; if ((this.tc -= dt) < 0) this.stav = 'ide'; }
    let e = ciel - this.a; e = Math.atan2(Math.sin(e), Math.cos(e)); this.a += e * Math.min(1, dt * 6); this.w += (ide - this.w) * Math.min(1, dt * 7); this.f += dt * 5.2 * ide; const G = this.G, r = G.userData.ruky; G.position.set(x, F, this.z); G.rotation.set(Math.max(-0.12, Math.min(0.12, V.a * 0.07)), this.a, 0); G.userData.hyb(this.f, this.w, this.t); r[0].rotation.x = 0.95; r[1].rotation.x = ide ? 0.15 : 1.15 + Math.sin(this.t * 7) * 0.08; if (!ide) G.userData.hlava.rotation.set(Math.sin(this.t * 1.1) > 0 ? -0.35 : -0.05, 0, 0);
    if (K.V) { (K.V.ludia = K.V.ludia || []).push(this.z); K.V.ludiaCar = K.i; } // dvere sa pred ním otvoria
  }
}
