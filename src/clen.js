// Postava so zoznamom úloh: chodí po zemi aj nástupišti, nastúpi do vozňa, prejde ním, vystúpi a pracuje. Používajú ju zásahové tímy a traťoví robotníci.
import * as THREE from 'three';
import { Stavbar as Builder } from './build.js';
import { somTu } from './vyhybanie.js';
import { sprievodca } from './modely/vagony/ludia.js';

const v = new THREE.Vector3(), v2 = new THREE.Vector3();
/** pohyb rúk a tela pri práci; G má diely v poradí trup, hlava, nohy, ruky */
export const POZY = {
  mieri: (G) => ruky(G, 1.5, 1.5, 0.36, -0.1), vzdava: (G, t) => ruky(G, 2.75 + Math.sin(t * 5) * 0.03, 2.75, 0.2, -0.2), padol: (G, t, pt = 9) => { const k = Math.min(1, pt / 0.55), s = k * k; G.rotation.x = s * 1.5708; G.position.y += s * 0.14; ruky(G, 0.15, 0.3, 0.4 * s, -0.5 * s); },
  hadica: (G, t) => { ruky(G, 1.2, 0.95, 0.35, -0.3); G.rotation.x = -0.1 + Math.sin(t * 9) * 0.008; }, praca: (G, t) => { const s = Math.sin(t * 6.5) * 0.22; ruky(G, 0.6 + s, 0.62 + s); G.rotation.x = -0.34; }, stroj: (G, t) => { const s = Math.sin(t * 42) * 0.03; ruky(G, 0.42 + s, 0.42 + s, 0.12, -0.12); G.rotation.x = -0.2; },
  klaci: (G, t) => { const s = Math.sin(t * 5) * 0.25; kolena(G); ruky(G, 0.55 + s, 0.6 - s); G.position.y -= 0.42; G.rotation.x = -0.12; }, tlaci: (G) => ruky(G, 0.85, 0.85), nesie: (G) => ruky(G, 0.55, 0.55, 0.05, -0.05), puta: (G) => { ruky(G, -0.5, -0.5, 0.38, -0.38); G.children[1].rotation.x = -0.35; },
  mava: (G, t) => ruky(G, 0.1, 2.7, 0, Math.sin(t * 6) * 0.4), jasa: (G, t) => { ruky(G, 2.6 + Math.sin(t * 7) * 0.25, 2.6 + Math.cos(t * 6) * 0.25); G.position.y += Math.abs(Math.sin(t * 6)) * 0.09; }, hlada: (G, t) => { ruky(G, 0.15, 1.25 + Math.sin(t * 1.3) * 0.15, 0, Math.sin(t * 1.1) * 0.35); G.children[1].rotation.y = Math.sin(t * 1.1) * 0.6; }, foti: (G) => { ruky(G, 1.75, 1.75, 0.32, -0.32); G.children[1].rotation.x = -0.1; }, zapisuje: (G, t) => { ruky(G, 1.1, 1.05 + Math.sin(t * 9) * 0.05, 0.35, -0.25 + Math.sin(t * 7) * 0.05); G.children[1].rotation.x = Math.sin(t * 0.8) > 0.2 ? -0.42 : 0.05; }, meria: (G, t) => { ruky(G, 0.1, 0.85 + Math.sin(t * 1.7) * 0.06); G.rotation.x = -0.12; G.children[1].rotation.x = -0.35; }, straz: (G) => ruky(G, 0.55, 0.55, 0.42, -0.42), volny: () => {},
};
/** nohy v kolenách: stehno a predkolenie ľavej a pravej nohy */
export function nohy(G, a, al, b, bl) { const A = G.children[2], B = G.children[3]; A.rotation.x = a; A.children[0].rotation.x = al; B.rotation.x = b; B.children[0].rotation.x = bl; }
/** predklon v páse: trup, hlava aj ruky sa otočia okolo bokov, nohy ostanú stáť; k = uhol, dole = o koľko klesnú boky */
export function predklon(G, k, dole = 0) { const c = Math.cos(k), s = Math.sin(k), H = 0.92; G.position.y -= dole; for (let i = 0; i < 6; i++) { if (i === 2 || i === 3) continue; const o = G.children[i], y = o.position.y - H; o.position.y = H + y * c; o.position.z = -y * s; if (i < 2) o.rotation.x -= k; } }
/** okamihy úderov kladivkom v polohe tela: [sekunda od začiatku, na čo udrel] */
export const UDERY = {};
/** kľačanie na jednom kolene */
function kolena(G) { nohy(G, 1.5, -1.5, -0.05, -1.5); }
function ruky(G, a, b, za = 0, zb = 0) { G.children[4].rotation.set(a, 0, za); G.children[5].rotation.set(b, 0, zb); }

/** Postavy, ktorým sa model ešte len vyrobí. Jedna trvá niekoľko milisekúnd, preto sa celá čata nerobí v jednej snímke. */
const RADA = []; let posl = 0;
/** vyrobí najviac jednu čakajúcu postavu na snímku */
export function dorobPostavy() { if (!RADA.length) return; const t = performance.now(); if (t - posl < 5) return; while (RADA.length && RADA[0].prec) RADA.shift(); const c = RADA.shift(); if (c) c.dorob(); posl = performance.now(); }

export class Clen {
  /** h = { scene, ces }, mat = materiál, o = oblečenie, doplnky(b) = výbava na trupe, nastroj(b) = vec v pravej ruke, m = veľkosť; neskor = model sa vyrobí až v niektorej z ďalších snímok (dorobPostavy) */
  constructor(h, mat, o, { doplnky, nastroj, m = 1, neskor } = {}) {
    this.h = h; if (doplnky && doplnky.o) o = { ...o, ...doplnky.o }; // výbava môže so sebou niesť aj oblečenie (odev.js)
    const novy = () => { const g = sprievodca(mat, { ...o, prazdne: 1 }); for (const [f, k] of [[doplnky, g], [nastroj, g.children[5]], [nastroj && nastroj.lava, g.children[4]]]) if (f) { const b = new Builder(); f(b); if (!b.empty) k.add(new THREE.Mesh(b.build(), mat)); } g.traverse((q) => { if (q.isMesh) q.castShadow = true; }); g.rotation.order = 'YXZ'; g.scale.setScalar(m); return g; };
    this.novy = novy; this.g = neskor ? new THREE.Group() : novy(); if (neskor) RADA.push(this); this.g.visible = false; h.scene.add(this.g); this.U = []; this.x = this.y = this.z = 0; this.a = 0; this.f = Math.random() * 6; this.w = 0; this.kr = Math.random() * 9; this.poza = 'volny'; this.voz = null; this.lx = this.lz = 0; this.hotovy = false; this.r = 1.5; this.pt = 0;
  }
  dorob() { const p = this.g, g = (this.g = this.novy()); g.visible = p.visible; g.position.copy(p.position); g.rotation.y = this.a; if (p.parent) p.parent.add(g); p.removeFromParent(); }
  na(x, z, y) { this.x = x; this.z = z; this.y = this.h.ces.zem(x, z, y ?? this.y); this.voz = null; this.g.visible = true; return this; }
  // --- úlohy
  cakaj(t, poza = 'volny', a) { this.U.push({ u: 'cakaj', t, poza, a }); return this; }
  chod(x, z, r) { this.U.push({ u: 'chod', x, z, r }); return this; }
  /** dverami d dnu (1) alebo von (−1) */
  dvere(d, s) { this.U.push({ u: 'dvere', d, s, k: 0 }); return this; }
  vozen(z) { this.U.push({ u: 'vozen', z }); return this; }
  robi(f) { this.U.push({ u: 'f', f }); return this; }
  /** zostup zo strechy vozňa */
  zlez(w, od, x, z) { this.U.push({ u: 'zlez', w, od, x, z, k: 0 }); return this; }
  zmiz() { return this.robi(() => { this.g.visible = false; this.hotovy = true; }); }
  zrus() { this.U = []; return this; }
  get volny() { return !this.U.length; }
  natoc(a, k) { let d = a - this.a; while (d > Math.PI) d -= 6.283185; while (d < -Math.PI) d += 6.283185; this.a += d * Math.min(1, k); }
  /** cesta vozňom; poschodovým sa ide dolu */
  ulicka(w, z) { const O = w.t && (w.t.m.osD || w.t.m.os); if (!O) return 0; let i = 1; while (i < O.length - 1 && O[i][0] < z) i++; const k = Math.max(0, Math.min(1, (z - O[i - 1][0]) / (O[i][0] - O[i - 1][0]))); return O[i - 1][1] + (O[i][1] - O[i - 1][1]) * k; }
  svet(w, x, y, z) { return w.G.localToWorld(v.set(x, y, z)); }
  krok(dt, T) {
    const q = this.U[0], g = this.g, ox = this.x, oz = this.z; let ide = 0, poza = q && q.poza ? q.poza : 'volny'; if (q) {
      if (q.u === 'f') { this.U.shift(); q.f(); return this.krok(0, T); } if (q.u === 'cakaj') { q.t -= dt; if (q.a !== undefined) this.natoc(q.a, dt * 6); if (q.t <= 0) this.U.shift(); }
      else if (q.u === 'chod') { const dx = q.x - this.x, dz = q.z - this.z, d = Math.hypot(dx, dz), s = Math.min(d, (q.r || this.r) * dt); if (d > 0.02) { this.x += dx / d * s; this.z += dz / d * s; this.natoc(Math.atan2(-dx, -dz), dt * 8); ide = q.r || this.r; } if (d - s < 0.06) this.U.shift(); }
      else if (q.u === 'dvere') { const { d, s } = q, w = d.w; q.k = Math.min(1, q.k + dt / 1.7); const k = s > 0 ? q.k : 1 - q.k, vo = this.svet(w, d.s * (d.sch + 0.85), 0, d.z), X = vo.x, Z = vo.z, yz = this.h.ces.zem(X, Z, vo.y), vn = v2.copy(this.svet(w, d.s * 0.45, d.F, d.z)); this.voz = null; const px = this.x, pz = this.z; this.x = X + (vn.x - X) * k; this.z = Z + (vn.z - Z) * k; this.y = yz + (vn.y - yz) * Math.min(1, k * 1.5); if (Math.hypot(this.x - px, this.z - pz) > 1e-4) this.natoc(Math.atan2(-(vn.x - X) * s, -(vn.z - Z) * s), dt * 9); ide = 1; if (q.k >= 1) { this.U.shift(); if (s > 0) { this.voz = w; this.lx = d.s * 0.45; this.lz = d.z; } } }
      else if (q.u === 'vozen') { const w = this.voz; if (!w) this.U.shift(); else { const oD = w.t && w.t.m.osD, cz = oD ? Math.max(oD[0][0], Math.min(oD[1][0], q.z)) : q.z, dz = cz - this.lz, s = Math.min(Math.abs(dz), 0.95 * dt); this.lz += Math.sign(dz) * s; this.lx += (this.ulicka(w, this.lz) - this.lx) * Math.min(1, dt * 4); this.la = dz > 0 ? Math.PI : 0; ide = 0.95; if (Math.abs(dz) - s < 0.03) this.U.shift(); } }
      else if (q.u === 'zlez') { q.k = Math.min(1, q.k + dt / 3.6); const a = v2.copy(this.svet(q.w, ...q.od)), k = Math.min(1, q.k * 2.5), l = Math.max(0, (q.k - 0.35) / 0.65), yz = this.h.ces.zem(q.x, q.z, a.y - 3); this.x = a.x + (q.x - a.x) * k; this.z = a.z + (q.z - a.z) * k; this.y = a.y + (yz - a.y) * l; ide = 0.7; this.voz = null; if (q.k >= 1) this.U.shift(); }
    }
    if (g.visible && !this.voz) somTu(this.x, this.y, this.z); /* ľudia okolo ho obídu */ this.w += ((ide ? 1 : 0) - this.w) * Math.min(1, dt * 8); this.kr += dt * ide * 4.7; const vnutri = this.voz && !(q && (q.u === 'dvere' || q.u === 'zlez'));
    if (vnutri) { const w = this.voz, P = this.svet(w, this.lx, w.F || this.F || 1.2, this.lz); this.x = P.x; this.y = P.y; this.z = P.z; let e = (q && q.la !== undefined ? q.la : this.la || 0) - (this.li ?? 0); while (e > Math.PI) e -= 6.283185; while (e < -Math.PI) e += 6.283185; this.li = (this.li ?? 0) + e * Math.min(1, dt * 7); this.a = this.li + w.G.rotation.y; }
    else if (!q || q.u === 'chod' || q.u === 'cakaj') { if (!this.strecha) this.y += (this.h.ces.zem(this.x, this.z, this.y) - this.y) * Math.min(1, dt * 9); }
    this.v = dt > 0 ? Math.hypot(this.x - ox, this.z - oz) / dt : 0; if (poza !== this.akt) this.pt = 0; else { const o = this.pt, U = UDERY[poza]; this.pt += dt; if (U && this.uder) for (const [t, d] of U) if (t > o && t <= this.pt) this.uder(d); } this.akt = poza; this.kresli(g, this.x, this.y, this.z, this.a, poza, T); const w = this.voz; if (vnutri && w.I && w.t && w.t.m.os) { if (!this.g2) this.g2 = this.novy(); if (this.g2.parent !== w.I) w.I.add(this.g2); this.kresli(this.g2, this.lx, w.F || this.F || 1.2, this.lz, this.li, poza, T); g.visible = g.visible && true; } else if (this.g2 && this.g2.parent) this.g2.parent.remove(this.g2);
  }
  kresli(g, x, y, z, a, poza, T) {
    if (!g.children.length) return void g.position.set(x, y, z); const D = g.children, Z = (g.userData.zaklad ||= D.slice(0, 6).map((o) => o.position.clone())); for (let i = 0; i < 6; i++) { D[i].position.copy(Z[i]); D[i].rotation.set(0, 0, 0); }
    g.position.set(x, y, z); g.rotation.set(0, a, 0); g.userData.hyb(this.kr, this.w, T + this.f); const p = this.vzdy && (poza === 'volny' || !POZY[poza]) ? this.vzdy : poza; (POZY[p] || POZY.volny)(g, T + this.f, this.pt);
    // plynulý prechod medzi polohami tela: krátko sa mieša posledný stav predošlej polohy s novou
    const q = (g.userData.prechod ||= { p, od: -9, K: [], S: [] }), K = [g, D[0], D[1], D[2], D[3], D[4], D[5], D[2].children[0], D[3].children[0]]; if (q.p !== p) { q.p = p; q.od = T; q.S = q.K; q.K = []; }
    const k = Math.min(1, (T - q.od) / 0.3), h = k * k * (3 - 2 * k); K.forEach((o, i) => { const s = q.S[i], r = o.rotation, m = o.position, vy = i ? m.y : m.y - y; if (k < 1 && s) { r.x = s[0] + (r.x - s[0]) * h; if (i) { r.y = s[1] + (r.y - s[1]) * h; m.z = s[4] + (m.z - s[4]) * h; } r.z = s[2] + (r.z - s[2]) * h; m.y = (i ? 0 : y) + s[3] + (vy - s[3]) * h; } const c = (q.K[i] ||= []); c[0] = r.x; c[1] = r.y; c[2] = r.z; c[3] = i ? m.y : m.y - y; c[4] = i ? m.z : 0; });
  }
  /** bod v ruke vo svete */
  ruka(o = v2) { return (this.g.children[5] || this.g).localToWorld(o.set(0.02, -0.58, -0.3)); }
  zahod() { this.prec = 1; this.h.scene.remove(this.g); for (const g of [this.g, this.g2]) if (g) { if (g.parent) g.parent.remove(g); g.traverse((o) => { if (o.geometry) o.geometry.dispose(); if (o.material && o.material.map) { o.material.map.dispose(); o.material.dispose(); } }); } }
}
