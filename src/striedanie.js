// Práca ľudí pri stojacich vlakoch: vo väčších staniciach sa pri automatickom vlaku vystriedajú rušňovodiči a vlaky, ktoré stoja na začiatku alebo na konci cesty
// (a vlak hráča, keď stojí dlhšie), prejdú upratovačky. Je to len pre oko, odchod vlaku nezdržia: keď sa vlak pohne, odstúpia.
import * as THREE from 'three';
import { Clen, POZY } from './clen.js';
import { nah, cislo } from './plan-aut.js';
import { OBLEK, PLET, VLASY, miestoVodica, vymenVodica } from './vodic.js';

const v = new THREE.Vector3(), DOHLAD = 330, MIN = 26000; // kde ich ešte vidno; koľko ms musí ostať do odchodu
const ruky = (G, a, b, za = 0, zb = 0) => { G.children[4].rotation.set(a, 0, za); G.children[5].rotation.set(b, 0, zb); };
Object.assign(POZY, {
  podava: (G, t) => { ruky(G, 0.05, 1.15 + Math.sin(t * 9) * 0.07); G.children[1].rotation.x = 0; G.children[1].rotation.y = 0; }, taska: (G) => { G.children[4].rotation.set(0.04, 0, 0.06); },
  zameta: (G, t) => { const s = Math.sin(t * 3.1); ruky(G, 0.75 + s * 0.12, 0.62 + s * 0.3, 0.12 + s * 0.15, -0.3 + s * 0.2); G.rotation.x = -0.16; G.children[1].rotation.x = -0.3; }, utiera: (G, t) => { ruky(G, 0.1, 1.3 + Math.sin(t * 6) * 0.12, 0, Math.sin(t * 4) * 0.35); G.rotation.x = -0.18; G.children[1].rotation.x = -0.2; },
});
const taska = (b) => { b.box(-0.27, 0.72, 0, 0.09, 0.27, 0.36, 0x2b2320); b.box(-0.27, 0.87, 0, 0.03, 0.04, 0.13, 0x16110e); };

export class Striedanie {
  /** h = { S, scene, net, ces, ai() → automatické vlaky, casy(T), strany(teleso) → nástupištia pri kabíne, center } */
  constructor(h) { this.h = h; this.T = 0; this.tH = 0; this.mat = new THREE.MeshLambertMaterial({ vertexColors: true }); this.R = new Map(); this.U = new Map(); this.L = []; this.bol = new Set(); this.gen = -1; }
  reset() { for (const c of this.L) c.zahod(); this.L = []; this.R.clear(); this.U.clear(); this.stal = 0; }
  novy(o, vyb) { const c = new Clen({ scene: this.h.scene, ces: this.h.ces }, this.mat, { ciapka: 0, uniforma: 0, ...o }, vyb); this.L.push(c); return c; }
  het(c) { const i = this.L.indexOf(c); if (i >= 0) this.L.splice(i, 1); c.zahod(); }
  /** odíde po nástupišti preč a zmizne */
  odid(c, s, o = 0.2) { const { ces } = this.h, L = ces.os(s.p).L, k = s.u > L / 2 ? -1 : 1; for (const d of [9, 20, 34]) { const a = ces.miesto(s.p, Math.max(1, Math.min(L - 1, s.u + k * d)), o, {}); c.chod(a.x, a.z, 1.35); } c.robi(() => { c.prec = 1; }); }

  // ---------------------------------------------------------------- rušňovodiči
  /** je v stanici st tohto vlaku striedanie? Pre všetkých hráčov rovnako. */
  strieda(T, st) { const q = this.h.net.stations[st]; return !!q && !q.halt && q.on.length >= 5 && nah(cislo(T.id, st), 3) < 0.55; }
  hladajR() {
    const now = Date.now(); for (const [id, g] of this.h.ai()) {
      if (this.R.has(id) || !g.ok || g.vrak || !g.T || !g.L.vodic || Math.abs(g.v || 0) > 3.6) continue; const b = g.L.body.position; if (Math.hypot(b.x - this.h.center.x, b.z - this.h.center.z) > DOHLAD) continue;
      const C = this.h.casy(g.T), i = C.findIndex((c, k) => k > 0 && k < C.length - 1 && now > c.pr - 20000 && now < c.od - MIN); if (i < 0) continue; const kl = id + ':' + i; if (this.bol.has(kl) || !this.strieda(g.T, C[i].st)) continue; const s = this.h.strany(g.L.body)[0]; if (!s || s.p.st !== C[i].st) continue; this.bol.add(kl);
      const k = (g.L.vodicK + 1 + (nah(cislo(id, i), 5) * 3 | 0)) % 4, L = this.h.ces.os(s.p).L, a = this.h.ces.miesto(s.p, Math.max(1, Math.min(L - 1, s.u - (s.dz || 1) * 11)), s.o * 0.35, {}), c = this.novy({ ...OBLEK[k], plet: PLET[k], vlasy: VLASY[k], zena: k === 3 }, { doplnky: taska }); c.vzdy = 'taska'; c.na(a.x, a.z, a.y); this.R.set(id, { g, c, k, s, i, stav: 'caka', od: this.T });
    }
  }
  /** miesto pri dverách kabíny: o metrov od boku vlaku */
  pri(R, o) { const b = R.g.L.body, p = miestoVodica(R.g.L.model.id); b.updateMatrixWorld(true); const q = b.localToWorld(v.set(R.s.s * (1.45 + o), 0, (p ? p[2] : -6.6) + 0.4)); return [q.x, q.z]; }
  krokR(id, R, dt) {
    const { g, c } = R, ide = Math.abs(g.v || 0) > 0.05, koniec = () => { this.R.delete(id); if (R.stary && !R.stary.prec) this.odid(R.stary.zrus(), R.s); }; if (!g.ok || g.vrak || !g.L.vodic || !this.h.ai().has(id)) { this.het(c); if (R.stary) this.het(R.stary); g.L.vodic && (g.L.vodic.visible = true); this.R.delete(id); return; }
    if (R.stav === 'caka') { if (!ide && (g.stal || 0) > 1.5) { const s = this.h.strany(g.L.body)[0]; if (s) R.s = s; R.stav = 'ide'; c.chod(...this.pri(R, 1.7), 1.4).robi(() => { R.stav = 'vystupuje'; R.t = 0; }); } else if (this.T - R.od > 70) { this.odid(c, R.s); this.R.delete(id); } return; }
    if (ide) { if (g.L.vodic.visible === false) g.L.vodic.visible = true; if (R.stav !== 'hotovo') { if (R.stav === 'nastupuje') this.het(c); else this.odid(c.zrus(), R.s); } return koniec(); } // vlak sa pohol skôr
    if (R.stav === 'vystupuje') { // starý rušňovodič zíde z kabíny
      if (!R.stary) { const k = g.L.vodicK; R.stary = this.novy({ ...OBLEK[k], plet: PLET[k], vlasy: VLASY[k], zena: k === 3 }, { doplnky: taska }); R.stary.vzdy = 'taska'; R.stary.g.visible = true; g.L.vodic.visible = false; } R.t += dt / 2; this.schody(R, R.stary, 1 - Math.min(1, R.t)); if (R.t >= 1) { const [x, z] = this.pri(R, 0.95), a = Math.atan2(-(c.x - x), -(c.z - z)); R.stary.strecha = false; R.stary.na(x, z, R.stary.y); R.stary.cakaj(3.4, 'podava', a).cakaj(1.6, 'volny', a); c.cakaj(3.4, 'podava', a + Math.PI).cakaj(1.6, 'volny', a + Math.PI); R.stav = 'pozdrav'; R.stary.robi(() => { const q = this.pri(R, 2.2); R.stary.chod(q[0], q[1], 1.2); this.odid(R.stary, R.s); }); c.cakaj(1.4).chod(...this.pri(R, 0.45), 1.1).robi(() => { R.stav = 'nastupuje'; R.t = 0; }); }
    } else if (R.stav === 'nastupuje') { R.t += dt / 2; this.schody(R, c, Math.min(1, R.t)); if (R.t >= 1) { this.het(c); vymenVodica(g.L, R.k); g.L.vodic.visible = true; R.stav = 'hotovo'; koniec(); if (R.stary) R.stary.mal = 1; } }
  }
  /** schodíky do kabíny: k = 0 dolu pri vlaku, 1 v kabíne */
  schody(R, c, k) { const b = R.g.L.body, p = miestoVodica(R.g.L.model.id) || [0, 3.08, -6.6], z = p[2] + 0.4, [x0, z0] = this.pri(R, 0.45), y0 = this.h.ces.zem(x0, z0, b.position.y), q = b.localToWorld(v.set(R.s.s * 0.95, 0, z)), y1 = b.position.y + p[1] - 1.62 - 0.6, x1 = q.x, z1 = q.z, e = Math.max(0, k - 0.35) / 0.65; c.strecha = true; c.U.length = 0; c.x = x0 + (x1 - x0) * e; c.z = z0 + (z1 - z0) * e; c.y = y0 + (y1 - y0) * Math.min(1, k * 1.35); c.a = Math.atan2(-(x1 - x0), -(z1 - z0)); c.kr += 0.09; c.w = 1; if (k >= 1) c.g.visible = false; }

  // ---------------------------------------------------------------- upratovanie
  /** vlaky, ktoré práve treba poupratovať: [id, dokedy (ms)] */
  spinave() {
    const o = [], now = Date.now(), { S, center } = this.h; for (const [id, g] of this.h.ai()) { if (!g.ok || g.vrak || !g.T || (g.stal || 0) < 4) continue; const b = g.L.body.position; if (Math.hypot(b.x - center.x, b.z - center.z) > DOHLAD) continue; const C = this.h.casy(g.T), n = C.length - 1; if (now < C[0].od - 60000) o.push([id, C[0].od - 6000]); else if (now >= C[n].pr && now < C[n].pr + 30000) o.push([id, C[n].pr + 86000]); }
    if (S.run && S.stopped >= 0 && Math.abs(S.v) < 0.05 && this.stal > 75) o.push(['ja', now + 6e5]); return o;
  }
  hladajU() {
    for (const [id, kon] of this.spinave()) { if (this.U.has(id) || this.U.size > 1) continue; const z = this.h.ces.vl.get(id), D = z && z.D; if (!D || !D.length) continue; const W = [...new Set(D.map((d) => d.w))].filter((w) => D.filter((d) => d.w === w).length > 1); if (!W.length) continue; const kl = 'u' + id + ':' + D[0].p.st; if (this.bol.has(kl)) continue; this.bol.add(kl); const U = { id, kon, C: [], D };
      W.slice(0, 2).forEach((w, i) => { const d = D.filter((q) => q.w === w).sort((a, b) => a.u - b.u), A = i ? d[d.length - 1] : d[0], B = i ? d[0] : d[d.length - 1], c = this.novy({ hore: 0x3d7f9a, dole: 0x2c3f52, vlasy: [0x6b4a2c, 0x2a1c14][i], zena: true, zastera: 1 }, { nastroj: i ? (b) => { b.box(0, -0.58, -0.05, 0.16, 0.03, 0.12, 0xe8c21c); } : (b) => { b.rod([0, -0.35, 0.02], [0, -1.28, -0.3], 0.012, 0xb08a50, 6).box(0, -1.3, -0.31, 0.3, 0.05, 0.05, 0xc23a2a); }, doplnky: i ? (b) => { b.box(-0.25, 0.7, 0, 0.2, 0.2, 0.2, 0x2f6fc0); } : null }), L = this.h.ces.os(A.p).L, m = this.h.ces.miesto(A.p, Math.max(1, Math.min(L - 1, A.u + (i ? 9 : -9))), 0, {}), pr = {}; c.F = A.F; c.na(m.x, m.z, m.y); w.G.updateMatrixWorld(true); this.h.ces.prah(A, 0, pr); c.chod(pr.x, pr.z, 1.3).dvere(A, 1); const P = i ? 'utiera' : 'zameta', n = 6; for (let k = 1; k <= n; k++) c.vozen(A.z + (B.z - A.z) * (0.1 + 0.8 * k / n)).cakaj(2.6, P); c.vozen(B.z).dvere(B, -1).robi(() => { c.von = 1; this.odid(c, { p: B.p, u: B.u, o: B.o }); }); U.C.push(c); c.vlez = w; }); this.U.set(id, U); }
  }
  krokU(id, U) {
    const g = id === 'ja' ? null : this.h.ai().get(id), w = id === 'ja' ? this.h.S.run && Math.abs(this.h.S.v) < 0.05 : g && g.ok && Math.abs(g.v || 0) < 0.05; if (w && Date.now() < U.kon + 20000) { if (U.C.every((c) => c.von)) this.U.delete(id); return; }
    for (const c of U.C) if (!c.von) { if (c.voz || (c.U[0] && c.U[0].u === 'dvere')) this.het(c); else this.odid(c.zrus(), { p: U.D[0].p, u: U.D[0].u }); c.von = 1; } this.U.delete(id); // vlak odchádza: kto je dnu, vezie sa, ostatní odídu
  }

  krok(dt) {
    this.T += dt; const { S, net, center } = this.h; if (this.gen !== net.gen) { this.gen = net.gen; this.reset(); } this.stal = S.run && S.stopped >= 0 && Math.abs(S.v) < 0.05 ? (this.stal || 0) + dt : 0;
    if ((this.tH -= dt) <= 0) { this.tH = 0.6; if (this.R.size < 2) this.hladajR(); this.hladajU(); if (this.bol.size > 400) this.bol.clear(); } for (const [id, R] of this.R) this.krokR(id, R, dt); for (const [id, U] of this.U) this.krokU(id, U);
    for (const c of [...this.L]) { c.krok(dt, this.T); if (c.prec || Math.hypot(c.x - center.x, c.z - center.z) > DOHLAD + 150) { this.het(c); for (const U of this.U.values()) if (U.C.includes(c)) c.von = 1; } }
  }
}
// pre prehľad modelov v administrácii (katalog.js)
export { taska };
