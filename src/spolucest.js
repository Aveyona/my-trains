// Ľudia okolo vlakov, ktorých nestretneš každý deň: fotografi na konci nástupišťa, cestujúci na vozíku, ktorému pomôžu nastúpiť po rampe, a pes ležiaci pri svojom pánovi vo vozni.
// Školské výlety a turisti sú medzi ostatnými čakajúcimi (src/cestujuci.js, skupinka), psy na nástupišti kreslí src/zver.js.
import * as THREE from 'three';
import { Stavbar as Builder } from './build.js';
import { Clen, POZY } from './clen.js';
import { nah, cislo } from './plan-aut.js';
import { Ludia } from './modely/vagony/ludia.js';
import { HV } from './modely/vagony/materialy.js';
import { F } from './modely/vagony/spolocne.js';
import { Zver } from './zver-model.js';
import { FARBY } from './zver.js';

const v = new THREE.Vector3(), SLOT = 1800;
POZY.tlaciVozik = (G) => { G.children[4].rotation.set(0.95, 0, 0.05); G.children[5].rotation.set(0.95, 0, -0.05); G.rotation.x = -0.08; };

// ---------------------------------------------------------------- fotografi
export class Fotografi {
  /** h = { scene, net, ces, world, cas(), center, hod(), prsi(), vlaky() → [{ x, z, v }], huka() } */
  constructor(h) { this.h = h; this.L = []; this.st = -1; this.tH = 0; this.T = 0; this.gen = -1; this.mat = new THREE.MeshLambertMaterial({ vertexColors: true }); }
  reset() { for (const q of this.L) q.c.zahod(); this.L = []; this.st = -1; }
  /** foťák pred tvárou, niekto má statív */
  novy(h, k) {
    const foto = (b) => { b.box(0, -0.6, -0.04, 0.14, 0.1, 0.07, 0x17181a).rod([0, -0.62, -0.05], [0, -0.7, -0.05], 0.035, 0x26282b, 12); }, o = { hore: [0x3f5a3a, 0x9a3b2c, 0x2f4a78, 0x6a6f52][nah(h, 1) * 4 | 0], dole: [0x3a3f2f, 0x23262b, 0x4a4436][nah(h, 2) * 3 | 0], vlasy: [0x4a3020, 0x8a8580, 0x2a1c14][nah(h, 3) * 3 | 0], ciapka: nah(h, 4) < 0.45 ? [0x23262b, 0xc42b24][nah(h, 5) * 2 | 0] : 0, uniforma: 0, zena: nah(h, 6) < 0.25 };
    const c = new Clen({ scene: this.h.scene, ces: this.h.ces }, this.mat, o, { nastroj: foto, doplnky: k ? null : (b) => { b.box(-0.2, 1.0, 0.13, 0.26, 0.2, 0.14, 0x2b2a28); } }); return { c, h, k };
  }
  hladaj() {
    const { net, ces, world, center } = this.h, hod = this.h.hod(); let st = -1, m = 420; net.stations.forEach((s, i) => { const d = Math.hypot(s.x - center.x, s.z - center.z); if (d < m && world.platforms.some((p) => p.st === i && p.rows.length > 1)) { m = d; st = i; } }); if (st === this.st && this.L.length) { if (hod < 7 || hod > 19.5 || this.h.prsi()) this.reset(); return; } const s = st >= 0 && net.stations[st], sl = Math.floor(this.h.cas() / SLOT), h = s && cislo(Math.round(s.lon / 1e3), Math.round(s.lat / 1e3), sl); if (st === this.st && this.sl === sl) return; this.reset(); this.st = st; this.sl = sl; if (!s || hod < 7 || hod > 19.5 || this.h.prsi() || nah(h, 11) > (this.cast ?? (s.halt ? 0.18 : 0.38))) return;
    const P = world.platforms.filter((p) => p.st === st && p.rows.length > 1 && ces.os(p).W > 1.2 && ces.os(p).L > 50); if (!P.length) return; const p = P[nah(h, 12) * P.length | 0], { L, W } = ces.os(p), k0 = nah(h, 13) < 0.5 ? 1 : -1, n = 1 + (nah(h, 14) * 2.6 | 0); for (let k = 0; k < n; k++) { const q = this.novy(cislo(h, k), k), a = ces.miesto(p, k0 > 0 ? L - 3 - k * 1.3 : 3 + k * 1.3, Math.max(0, W / 2 - 0.9) * (k % 2 ? -0.4 : 0.6), {}); q.c.na(a.x, a.z, a.y); q.c.strecha = false; const b = ces.miesto(p, k0 > 0 ? L - 1 : 1, 0, {}), d = ces.miesto(p, k0 > 0 ? L - 12 : 12, 0, {}); q.a0 = Math.atan2(-(b.x - d.x), -(b.z - d.z)); q.c.a = q.a0; this.L.push(q); }
  }
  krok(dt) {
    this.T += dt; if (this.gen !== this.h.net.gen) { this.gen = this.h.net.gen; this.reset(); } if ((this.tH -= dt) <= 0) { this.tH = 1.5; this.hladaj(); } if (!this.L.length) return; const V = this.h.vlaky(), huk = this.h.huka(); for (const q of this.L) {
      const c = q.c; let n = null, m = 230; for (const t of V) { const d = Math.hypot(t.x - c.x, t.z - c.z) * (t.v > 0.5 ? 1 : 2.5); if (d < m) { m = d; n = t; } } if (huk && n && n.ja && m < 150) q.mava = this.T + 3.5; const a = n ? Math.atan2(-(n.x - c.x), -(n.z - c.z)) : q.a0 + Math.sin(this.T * 0.2 + q.k * 2) * 0.6, u = Math.sin(this.T * 0.45 + q.k * 1.9), poza = q.mava > this.T ? 'mava' : n && (n.v > 0.5 || u > 0.2) ? 'foti' : 'volny'; c.zrus().cakaj(1, poza, a); c.krok(dt, this.T);
    }
  }
}

// ---------------------------------------------------------------- vozičkár
const KOV = 0x9aa1a6, CIER = 0x1b1d1f;
export function vozik(h) {
  const b = new Builder(), koleso = (x, y, z, r, t, c) => b.geo(new THREE.TorusGeometry(r, t, 6, 20).rotateY(Math.PI / 2), c, new THREE.Matrix4().setPosition(x, y, z)); for (const s of [-1, 1]) { koleso(s * 0.3, 0.3, 0.12, 0.28, 0.02, CIER); koleso(s * 0.335, 0.3, 0.12, 0.235, 0.009, KOV); for (let i = 0; i < 4; i++) { const a = i * Math.PI / 4; b.rod([s * 0.3, 0.3 + Math.sin(a) * 0.27, 0.12 + Math.cos(a) * 0.27], [s * 0.3, 0.3 - Math.sin(a) * 0.27, 0.12 - Math.cos(a) * 0.27], 0.004, KOV, 4); } koleso(s * 0.24, 0.09, -0.36, 0.075, 0.018, CIER); b.rod([s * 0.25, 0.09, -0.36], [s * 0.25, 0.44, -0.3], 0.013, KOV, 6).rod([s * 0.25, 0.44, -0.33], [s * 0.25, 0.44, 0.24], 0.014, KOV, 6).rod([s * 0.25, 0.3, 0.2], [s * 0.25, 0.98, 0.3], 0.014, KOV, 6).rod([s * 0.25, 0.98, 0.3], [s * 0.25, 0.98, 0.42], 0.016, CIER, 6).box(s * 0.27, 0.66, 0.02, 0.045, 0.025, 0.3, CIER).rod([s * 0.13, 0.12, -0.47], [s * 0.2, 0.42, -0.34], 0.011, KOV, 6).box(s * 0.11, 0.07, -0.47, 0.13, 0.015, 0.16, CIER); } b.box(0, 0.45, -0.02, 0.48, 0.035, 0.46, 0x24344a).box(0, 0.74, 0.27, 0.46, 0.44, 0.025, 0x24344a, -0.12);
  const G = new THREE.Group(), m = new THREE.MeshLambertMaterial({ vertexColors: true }), L = new Ludia(h % 9999); L.sedi(0, 0, 0.02, 0, 'nic'); const a = new THREE.Mesh(b.build(), m), c = new THREE.Mesh(L.build(), HV); for (const o of [a, c]) { o.castShadow = true; o.geometry.userData.hned = 1; G.add(o); } return G;
}
export class Vozickar {
  /** h = { S, scene, net, ces, center, stojace() → [{ id, zostava (s), stoji() }] vlaky v stanici } */
  constructor(h) { this.h = h; this.q = null; this.bol = new Set(); this.tH = 0; this.T = 0; this.gen = -1; this.mat = new THREE.MeshLambertMaterial({ vertexColors: true }); }
  reset() { const q = this.q; if (q) { this.h.scene.remove(q.G, q.R); for (const o of q.G.children) o.geometry.dispose(); q.c.zahod(); } this.q = null; }
  zacni(t, d, h) {
    const { ces, scene } = this.h, L = ces.os(d.p).L, s = d.u > L / 2 ? -1 : 1, a = ces.miesto(d.p, Math.max(1, Math.min(L - 1, d.u + s * 5)), d.o * 0.5, {}), G = vozik(h), c = new Clen({ scene, ces }, this.mat, { hore: 0xff6a12, dole: 0x2c3a52, ciapka: 0x1d2b4a, uniforma: 0 }), b = new Builder(); b.box(0, 0, 0, 0.9, 0.035, 1, 0xb9bec2).box(-0.44, 0.03, 0, 0.025, 0.05, 1, 0xe8c21c).box(0.44, 0.03, 0, 0.025, 0.05, 1, 0xe8c21c); const R = new THREE.Mesh(b.build(), this.mat); R.visible = false; scene.add(G, R); c.vzdy = 'tlaciVozik'; this.q = { t, d, G, c, R, x: a.x, y: a.y, z: a.z, a: 0, k: 0, stav: 'caka', tc: 1.5 }; const p = this.prah(0); this.q.a = Math.atan2(-(p[0] - a.x), -(p[2] - a.z)); this.zaVozik(1); this.poloz();
  }
  prah(k) { const o = {}; this.q.d.w.G.updateMatrixWorld(true); this.h.ces.prah(this.q.d, k, o); return [o.x, o.y, o.z]; }
  zaVozik(hned) { const q = this.q, x = q.x + Math.sin(q.a) * 0.86, z = q.z + Math.cos(q.a) * 0.86; if (hned) q.c.na(x, z, q.y); q.c.x = x; q.c.z = z; q.c.a = q.a; }
  poloz() { const q = this.q; q.G.position.set(q.x, q.y, q.z); q.G.rotation.set(q.p || 0, q.a, 0, 'YXZ'); }
  krok(dt) {
    this.T += dt; const { ces } = this.h; if (this.gen !== this.h.net.gen) { this.gen = this.h.net.gen; this.reset(); } const q = this.q; if (!q) {
      if ((this.tH -= dt) > 0) return; this.tH = 1.3; if (this.bol.size > 300) this.bol.clear(); for (const t of this.h.stojace()) { if (t.zostava < 32) continue; const z = ces.vl.get(t.id), D = z && z.D; if (!D || !D.length) continue; const s = this.h.net.stations[D[0].p.st], kl = t.id + ':' + D[0].p.st; if (this.bol.has(kl) || !s) continue; this.bol.add(kl); const h = cislo(Math.round(s.lon / 1e3), t.id === 'ja' ? Math.floor(this.T / 60) : t.id, 77); if (nah(h, 1) > (this.cast ?? 0.14)) continue; const E = D.filter((d) => d.w.G.parent && Math.hypot(d.w.G.position.x - this.h.center.x, d.w.G.position.z - this.h.center.z) < 260); if (!E.length) continue; return this.zacni(t, E[nah(h, 2) * E.length | 0], h); } return;
    }
    const ok = q.t.stoji(), c = q.c, ide = (X, Z, r) => { const dx = X - q.x, dz = Z - q.z, d = Math.hypot(dx, dz), s = Math.min(d, r * dt); if (d > 0.02) { q.x += dx / d * s; q.z += dz / d * s; let e = Math.atan2(-dx, -dz) - q.a; e = Math.atan2(Math.sin(e), Math.cos(e)); q.a += e * Math.min(1, dt * 3); } return d - s < 0.05; }; if (!ok && q.stav !== 'spat') return this.reset(); let v1 = 0;
    if (q.stav === 'caka') { if ((q.tc -= dt) < 0) q.stav = 'ku'; } else if (q.stav === 'ku') { const p = this.prah(0), i = this.prah(1), l = Math.hypot(i[0] - p[0], i[2] - p[2]) || 1; q.von = [(p[0] - i[0]) / l, (p[2] - i[2]) / l]; v1 = 0.8; if (ide(p[0] + q.von[0] * 0.7, p[2] + q.von[1] * 0.7, 0.8)) { q.stav = 'rampa'; q.tc = 2.4; const y0 = p[1], y1 = i[1], dl = l + 0.5; q.R.scale.z = Math.hypot(dl, y1 - y0); q.R.position.set((p[0] + q.von[0] * 0.5 + i[0]) / 2, (y0 + y1) / 2 + 0.02, (p[2] + q.von[1] * 0.5 + i[2]) / 2); q.R.rotation.set(Math.atan2(y1 - y0, dl), Math.atan2(q.von[0], q.von[1]), 0, 'YXZ'); q.y0 = y0; q.y1 = y1; q.dl = dl; q.p1 = Math.atan2(y1 - y0, dl); } }
    else if (q.stav === 'rampa') { q.R.visible = q.tc < 1.4; const e0 = Math.atan2(q.von[0], q.von[1]); let e = e0 - q.a; e = Math.atan2(Math.sin(e), Math.cos(e)); q.a += e * Math.min(1, dt * 3); if ((q.tc -= dt) < 0) { q.stav = 'hore'; q.k = 0; } }
    else if (q.stav === 'hore') { v1 = 0.6; q.k += dt * 0.55 / (q.dl + 0.7); const p = this.prah(0), i = this.prah(1), s = -0.7 + q.k * (q.dl + 0.7 + 0.2), u = Math.max(0, Math.min(1, (s + 0.5) / q.dl)); q.x = p[0] - q.von[0] * s; q.z = p[2] - q.von[1] * s; q.y = q.y0 + (q.y1 - q.y0) * u; q.p = u > 0 && u < 1 ? q.p1 : 0; void i; if (q.k >= 1) { q.G.visible = false; q.stav = 'spat'; q.tc = 1.6; c.vzdy = null; const o = this.prah(0); c.strecha = false; c.y = o[1]; c.zrus().cakaj(1, 'mava').robi(() => { q.R.visible = false; }).chod(o[0] + q.von[0] * 1.2, o[2] + q.von[1] * 1.2, 1.2); const L = ces.os(q.d.p).L, sm = q.d.u > L / 2 ? -1 : 1; for (const d of [12, 26]) { const a = ces.miesto(q.d.p, Math.max(1, Math.min(L - 1, q.d.u + sm * d)), 0, {}); c.chod(a.x, a.z, 1.35); } c.robi(() => { q.hotovo = 1; }); } }
    if (q.stav !== 'spat') { this.zaVozik(); c.zrus().cakaj(1, 'volny'); c.vzdy = q.stav === 'rampa' ? null : 'tlaciVozik'; if (q.stav === 'hore') { const u = Math.max(0, q.k * 1.25 - 0.4); c.strecha = true; c.y = q.y0 + (q.y1 - q.y0) * Math.max(0, Math.min(1, u)); } const w0 = c.w; c.krok(dt, this.T); c.w = w0 + ((v1 ? 1 : 0) - w0) * Math.min(1, dt * 8); c.kr += dt * v1 * 4.7; this.poloz(); } else { c.krok(dt, this.T); if (!ok) q.R.visible = false; if (q.hotovo) this.reset(); }
  }
}

// ---------------------------------------------------------------- pes vo vozni
export class PesVoVozni {
  /** h = { vagon } */
  constructor(h) { this.h = h; this.W = null; this.G = new THREE.Group(); this.z = new Zver(this.G); this.t = 0; }
  krok(dt) {
    this.t += dt; const V = this.h.vagon, K = V.K, vz = K && K.v, m = vz && vz.t && vz.t.m, ok = V.W && V.W === vz && V.P && V.P.hotova && m && m.os && !m.podlaha && !m.jedia && m.obsad >= 0.5 && vz.I.parent; if (this.W && (!ok || this.W !== vz)) { this.G.removeFromParent(); this.W = this.q = null; } if (!ok) return;
    if (this.W !== vz) { // pri kom leží: sediaci pri uličke, v tom istom vozni vždy ten istý
      this.W = vz; const h = cislo(Math.round(vz.D * 10), V.lu.sedia.length, 31), S = V.sediaci().map((k) => ({ k, ...V.lu.sedia[k] })).filter((s) => Math.abs(s.x) < 0.75 && Math.abs(s.z) < 8.5); if (nah(h, 1) > (this.cast ?? 0.4) || !S.length) return; const s = S[nah(h, 2) * S.length | 0], C = FARBY.pes[nah(h, 3) * FARBY.pes.length | 0], p = Math.cos(s.ry) > 0 ? -1 : 1; this.k = s.k; this.q = { k: 'pes', x: Math.sign(s.x) * 0.27, y: vz.F || F, z: s.z + p * 0.62, a: (nah(h, 4) < 0.5 ? 0 : Math.PI) + 0.2, f: 0, w: 0, hl: 0.15, m: 0.6 + nah(h, 5) * 0.3, s: nah(h, 6), st: 3, p: 0, c1: C[0], c2: C[1] }; vz.I.add(this.G);
    }
    const q = this.q; if (!q) return; this.G.visible = V.obs ? V.obs.has(this.k) && !V.skr.has(this.k) : true; if (!this.G.visible) return; q.hl = 0.14 + 0.1 * Math.sin(this.t * 0.5 + q.s * 9) + (Math.hypot(K.x - q.x, K.z - q.z) < 1.6 ? -0.12 : 0); this.z.kresli([q], { x: q.x, z: q.z });
  }
}
