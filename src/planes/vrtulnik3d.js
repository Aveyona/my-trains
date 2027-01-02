// Model vrtuľníka podľa skutočných rozmerov (src/planes/vrtulniky.js): trup s oknami, kryt motora, chvostový nosník, kýl, stabilizátor, nosný a chvostový rotor, lyžiny alebo kolesá, vnútro kabíny. Jeden spôsob stavby pre všetky typy, tvar určujú údaje stroja.
// Počiatok je na zemi pod hlavou rotora, nos smeruje k −z, jednotky metre. Vrtulnik3D stojí v hale, VrtulnikLet je stroj hráča za letu. Detaily tvaru sú odhad podľa výkresov a fotografií; priemer rotora, dĺžka a výška sú skutočné.
import * as THREE from 'three';
import { Builder } from '../build.js';
import { Siet, krivka, profil, NU } from './vetron3d.js';
import { Doska } from './pristroje3d.js';
import { najdiVrtulnik, farbyVrtulnika } from './vrtulniky.js';

const med = (x, a, b) => Math.max(a, Math.min(b, x)), GUMA = 0x1b1c1e, KOV = 0x8d9499, TMA = 0x15181b;
function stavba(v, F) {
  const q = v.tv, S = new Siet(), G = new Siet(), b = new Builder(), n = new Builder(), P = new Builder(), z0 = -q.hl[0], Z = (z) => z + z0, f = F;
  const sir = krivka(q.tp, 1), vrch = krivka(q.tp, 2), spod = krivka(q.tp, 3), zA = q.tp[0][0], zB = q.tp[q.tp.length - 1][0], NT = 64, NO = 28, e = q.hr || 0.8;
  // trup: prierezy od nosa dozadu; sklá sú zo siete vynechané a idú do priehľadnej
  const zz = Array.from({ length: NT + 1 }, (_, i) => zA + (zB - zA) * i / NT), sn = (i) => Math.sin((i + 0.5) / NO * Math.PI * 2);
  const rad = (z, k = 1) => { const w = Math.max(0.02, sir(z)), h1 = vrch(z), h0 = spod(z), y = h0 + (h1 - h0) * 0.45, R = []; for (let i = 0; i < NO; i++) { const a = i / NO * Math.PI * 2, c = Math.cos(a), s = Math.sin(a); R.push([Math.sign(c) * Math.abs(c) ** e * w * k, y + (s > 0 ? Math.abs(s) ** e * (h1 - y) : -(Math.abs(s) ** e) * (y - h0)) * k, Z(z)]); } return R; };
  const sklo = (a, i) => { const z = (zz[a] + zz[a + 1]) / 2, s = sn(i); return q.okn.some(([o0, o1, s0, s1]) => z > o0 && z < o1 && s > s0 && (s1 >= 1 || s < s1)); };
  const RR = zz.map((z) => rad(z)), pr0 = 0.18, pr1 = 0.62;
  S.pas(RR, (a, i) => { const t = (zz[a] - zA) / (zB - zA), s = Math.sin(i / NO * Math.PI * 2); return t > pr0 && t < pr1 && s < -0.02 && s > -0.32 ? f.pruh : f.trup; }, true, sklo);
  G.pas(RR, f.kabina, true, (a, i) => !sklo(a, i));
  // kryt motora a reduktora nad kabínou, stĺp a hlava rotora
  if (q.kap) { const [k0, k1, kw, ky] = q.kap, R = []; for (let i = 0; i <= 14; i++) { const u = i / 14, k = Math.sin(Math.PI * (0.04 + 0.92 * u)) ** 0.45, z = k0 + (k1 - k0) * u, y0 = vrch(med(z, zA, zB)) - 0.12, h = (ky - y0) * k; R.push(Array.from({ length: 14 }, (_, j) => { const a = j / 14 * Math.PI * 2; return [Math.cos(a) * kw * k, y0 + Math.max(0, Math.sin(a)) * h, Z(z)]; })); } S.pas(R, f.trup, true); }
  const hy = q.hl[1], my = q.kap ? q.kap[3] - 0.1 : vrch(q.hl[0]), mr = v.roz * 0.006 + 0.015; b.rod([0, my, 0], [0, hy, 0], mr, KOV, 10);
  // chvostový nosník
  { const R = []; for (const [z, r, y] of q.ch) R.push(Array.from({ length: 14 }, (_, j) => [Math.cos(j / 14 * 6.2832) * r, y + Math.sin(j / 14 * 6.2832) * r, Z(z)])); const k = q.ch[q.ch.length - 1]; R.push(R[R.length - 1].map(() => [0, k[2], Z(k[0]) + k[1]])); S.pas(R, f.trup, true); }
  // kýl hore aj dole, stabilizátor s koncovými plochami
  { const K = q.kyl, us = []; if (K.dh > 0.05) us.push(-K.dh / K.h, -K.dh / K.h * 0.5); us.push(0, 0.5, 1); const R = us.map((u) => profil([0, K.y + u * K.h, Z(K.z) + Math.abs(u) * K.sp], K.c * (1 - Math.abs(u) * (1 - K.zu)), [1, 0, 0], 0.12)); const st = (r) => { const c = r.reduce((a, p) => [a[0] + p[0] / r.length, a[1] + p[1] / r.length, a[2] + p[2] / r.length], [0, 0, 0]); return r.map(() => c); }; S.pas([st(R[0]), ...R, st(R[R.length - 1])], (a, i) => (i > NU * 0.7 && i < NU * 2 - NU * 0.7 ? f.pruh : f.trup), true); }
  if (q.st) { const s = q.st; for (const k of [-1, 1]) { const R = [0, 0.6, 0.97, 1].map((u) => profil([k * u * s.roz / 2, s.y, Z(s.z) + u * s.c * 0.1], s.c * (1 - 0.25 * u) * (u === 1 ? 0.5 : 1), [0, 1, 0], 0.1)); S.pas(R, f.trup, true); if (s.kon) S.pas([-0.5, 0, 0.5].map((u) => profil([k * s.roz / 2, s.y + u * s.kon, Z(s.z) + Math.abs(u) * 0.15], s.c * (1 - Math.abs(u) * 0.5), [1, 0, 0], 0.1)), f.pruh, true); } }
  // podvozok: lyžiny s priečkami, alebo kolesá so vzperami
  if (q.lyz) { const l = q.lyz, r = 0.028 + v.roz * 0.0012; for (const k of [-1, 1]) { b.rod([k * l.x, r, Z(l.z0)], [k * l.x, r, Z(l.z1)], r, TMA, 8); b.rod([k * l.x, r, Z(l.z0)], [k * l.x, r + 0.16, Z(l.z0) - 0.3], r, TMA, 8); for (const z of l.pr) { b.rod([k * l.x, r, Z(z)], [k * Math.min(l.x * 0.55, sir(z) * 0.8), l.yt, Z(z)], r * 0.95, TMA, 8); } } for (const z of l.pr) b.rod([-Math.min(l.x * 0.55, sir(z) * 0.8), l.yt, Z(z)], [Math.min(l.x * 0.55, sir(z) * 0.8), l.yt, Z(z)], r * 0.95, TMA, 8); }
  for (const [x, z, r, dvoj] of q.kol || []) { const sw = r * 0.55; for (const o of dvoj ? [-sw * 0.7, sw * 0.7] : [0]) { b.rod([x + o - sw / 2, r, Z(z)], [x + o + sw / 2, r, Z(z)], r, GUMA, 20); b.rod([x + o - sw / 2 - 0.005, r, Z(z)], [x + o + sw / 2 + 0.005, r, Z(z)], r * 0.5, 0xc9ced2, 12); } if (dvoj) b.rod([-sw * 0.8, r, Z(z)], [sw * 0.8, r, Z(z)], 0.04, KOV, 8); const sx = Math.sign(x), ys = spod(z), w = sir(z); if (x) { b.rod([x - sx * sw * 0.6, r, Z(z)], [sx * w * 0.9, ys + (vrch(z) - ys) * 0.45, Z(z)], 0.06, KOV, 8); b.rod([x - sx * sw * 0.6, r, Z(z)], [sx * w * 0.6, ys + 0.1, Z(z) - 0.9], 0.045, KOV, 8); b.rod([x - sx * sw * 0.6, r, Z(z)], [sx * w * 0.6, ys + 0.1, Z(z) + 0.6], 0.045, KOV, 8); } else b.rod([0, r, Z(z)], [0, ys + 0.1, Z(z) + 0.1], 0.06, KOV, 8); }
  // vnútro: podlaha, sedadlá, prístrojová doska s krytom, páky riadenia; pilot je zvlášť a pri pohľade z očí sa skryje
  const [px, pz] = q.sed[0], pod = (z) => spod(z) + 0.1, oy = Math.min(pod(pz) + 1.12, vrch(pz) - 0.2), oci = [px, oy, Z(pz)], zd = pz - 0.78, doska = { p: [q.pw > 0.8 ? 0 : px * (q.pw > 0.5 ? 0.5 : 0), oy - 0.42, Z(zd)], w: q.pw, h: q.pw < 0.5 ? 0.34 : 0.3, sklon: 0.2 };
  { const [dx, dy, dz] = doska.p; n.box(dx, dy, dz, q.pw, doska.h, 0.03, TMA, 0, -doska.sklon); n.box(dx, dy + doska.h / 2 + 0.015, dz + 0.06, q.pw * 1.08, 0.025, 0.2, 0x0e1012); n.box(dx, (dy - doska.h / 2 + pod(zd)) / 2, dz + 0.05, Math.min(q.pw, 0.3), dy - doska.h / 2 - pod(zd), 0.16, 0x1b1e22); }
  { const za = q.sed[0][1] - 0.9, zb = q.sed[q.sed.length - 1][1] + 0.5; n.box(0, pod((za + zb) / 2) - 0.02, Z((za + zb) / 2), sir((za + zb) / 2) * 1.7, 0.04, zb - za, 0x2b2e33); n.box(0, pod(zb) + 0.6, Z(zb) + 0.05, sir(zb) * 1.75, 1.2, 0.04, 0x33373d); }
  q.sed.forEach(([x, z], i) => { const y = pod(z); n.box(x, y + 0.3, Z(z) + 0.05, 0.42, 0.1, 0.42, 0x3a3f45); n.box(x, y + 0.66, Z(z) + 0.3, 0.42, 0.68, 0.08, 0x3a3f45, 0, -0.18); if (i < 2) { const B = i ? b : P; B.geo(new THREE.SphereGeometry(0.12, 14, 10), 0xe9e6dc, new THREE.Matrix4().makeTranslation(x, oy + 0.02, Z(z) + 0.06)); B.box(x, oy - 0.1, Z(z) + 0.02, 0.1, 0.09, 0.09, 0xe2b48c); B.box(x, oy - 0.42, Z(z) + 0.1, 0.4, 0.5, 0.22, 0x2f4a6b, 0, -0.15); } });
  { const y = pod(pz); n.rod([px, y, Z(pz) - 0.38], [px, y + 0.5, Z(pz) - 0.42], 0.013, 0x2b2f34, 8); n.rod([px, y + 0.5, Z(pz) - 0.42], [px, y + 0.6, Z(pz) - 0.43], 0.02, 0x101214, 8); const xs = px - 0.26; n.rod([xs, y + 0.22, Z(pz) + 0.1], [xs, y + 0.4, Z(pz) - 0.25], 0.013, 0x2b2f34, 8); n.rod([xs, y + 0.4, Z(pz) - 0.25], [xs, y + 0.43, Z(pz) - 0.33], 0.02, 0x101214, 8); }
  return { telo: S.build(), sklo: G.build(), drobne: b.build(), vnutro: n.build(), pilot: P.build(), oci, doska, z0, hy };
}
/** jeden list rotora pozdĺž +x od koreňa po polomer R, hĺbka c */
function listGeo(R, c, kor) { const S = new Siet(), rez = [kor, kor + (R - kor) * 0.08, R * 0.985, R].map((x, i) => profil([x, 0, -c * (i === 0 ? 0.18 : 0.3)], c * (i === 0 ? 0.45 : i === 3 ? 0.6 : 1), [0, 1, 0], i === 0 ? 0.3 : 0.12).map((p) => [p[0], p[1], p[2]])); const st = (r) => { const m = r.reduce((a, p) => [a[0] + p[0] / r.length, a[1] + p[1] / r.length, a[2] + p[2] / r.length], [0, 0, 0]); return r.map(() => m); }; S.pas([st(rez[0]), ...rez, st(rez[3])], (a) => (a >= 4 ? 0xd9a520 : 0xffffff), true); return S.build(); }

export class Vrtulnik3D {
  /** i = { id, d: { f: zmenené farby }, op } */
  constructor(i) {
    this.G = new THREE.Group(); this.S = new THREE.Group(); this.G.add(this.S);
    this.mT = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.34, metalness: 0.15, side: THREE.DoubleSide }); this.mS = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.08, metalness: 0.35, transparent: true, opacity: 0.72, side: THREE.DoubleSide }); this.mD = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.6, metalness: 0.2 });
    this.mL = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.55, metalness: 0.1, transparent: true }); this.mK = new THREE.MeshBasicMaterial({ color: 0x20242a, transparent: true, opacity: 0, side: THREE.DoubleSide, depthWrite: false });
    this.ot = 0; if (i) this.daj(i);
  }
  /** prerobí model, keď sa zmenil stroj alebo jeho farby */
  daj({ id, d = {}, op = [] }) {
    this.i = { id, d, op }; const v = najdiVrtulnik(id); if (!v) return; const F = farbyVrtulnika(v, d), k = id + JSON.stringify(F); if (k === this.k) return; this.k = k; this.v = v; this.zmaz(); this.zrusDosku(); const s = stavba(v, F), q = v.tv;
    const pridaj = (g, m, tien = true, kam = this.S) => { const o = new THREE.Mesh(g, m); o.castShadow = tien; o.receiveShadow = tien; kam.add(o); this.D.push(o); return o; };
    this.D = []; pridaj(s.telo, this.mT); pridaj(s.sklo, this.mS, false); pridaj(s.drobne, this.mD); pridaj(s.vnutro, this.mD, false); this.P = pridaj(s.pilot, this.mD, false); this.oci = s.oci; this.doska = s.doska; this.mT.roughness = v.zv ? 0.5 : 0.32;
    // nosný rotor: hlava a listy, ktoré v pokoji visia a pri otáčkach sa dvíhajú; kotúč naznačuje rozmazanie
    const R = v.roz / 2, far = new THREE.Color(F.list || '#3a3d42'); this.RG = new THREE.Group(); this.RG.position.set(0, s.hy, 0); this.RG.rotation.y = 0.55; this.S.add(this.RG); this.listy = [];
    { const h = new Builder(); h.rod([0, -0.1, 0], [0, 0.06, 0], R * 0.03 + 0.03, KOV, 14); h.rod([0, 0.06, 0], [0, 0.08, 0], R * 0.018 + 0.02, 0x2b2f36, 12); pridaj(h.build(), this.mD, true, this.RG); }
    const lg = listGeo(R, q.lc, R * 0.07); { const c = lg.attributes.color; for (let j = 0; j < c.count; j++) if (c.getX(j) > 0.99 && c.getY(j) > 0.99) c.setXYZ(j, far.r, far.g, far.b); }
    for (let j = 0; j < v.listy; j++) { const dr = new THREE.Group(); dr.rotation.y = j / v.listy * Math.PI * 2; const o = new THREE.Mesh(j ? lg.clone() : lg, this.mL); o.castShadow = true; dr.add(o); this.RG.add(dr); this.D.push(o); this.listy.push(o); }
    this.kotuc = new THREE.Mesh(new THREE.RingGeometry(R * 0.08, R, 48).rotateX(-Math.PI / 2), this.mK); this.kotuc.position.y = 0.02; this.RG.add(this.kotuc); this.D.push(this.kotuc);
    // chvostový rotor na boku kýla, os naprieč
    const z = q.zr; this.ZG = new THREE.Group(); this.ZG.position.set(z.x * (0.1 + z.c * 0.5), z.y, z.z + s.z0); this.S.add(this.ZG); { const h = new Builder(); h.rod([-z.x * 0.14, 0, 0], [z.x * 0.05, 0, 0], z.r * 0.07 + 0.015, KOV, 10); pridaj(h.build(), this.mD, true, this.ZG); }
    const zg = new THREE.BoxGeometry(0.018, z.r * 0.9, z.c).translate(0, z.r * 0.55, 0); zg.setAttribute('color', new THREE.Float32BufferAttribute(new Array(zg.attributes.position.count).fill(0).flatMap(() => [far.r, far.g, far.b]), 3));
    for (let j = 0; j < z.n; j++) { const o = new THREE.Mesh(j ? zg.clone() : zg, this.mL); o.rotation.x = z.uhly ? z.uhly[j] : j / z.n * Math.PI * 2; o.castShadow = true; this.ZG.add(o); this.D.push(o); }
    this.kabina(this.zvnutra); this.toc(0, this.ot);
  }
  /** otáčky rotora 0 až 1 (1 = letové); dt posunie listy */
  toc(dt, ot) { this.ot = med(ot ?? this.ot, 0, 1); if (!this.v) return; const w = this.v.ot / 60 * Math.PI * 2 * this.ot, R = this.v.roz / 2; this.RG.rotation.y += this.v.tv.sm * w * dt; this.ZG.rotation.x += w * 5.2 * dt; const vis = -(0.025 + R * 0.006) * (1 - this.ot) + 0.035 * this.ot; for (const o of this.listy) o.rotation.z = vis; this.mL.opacity = 1 - 0.8 * med((this.ot - 0.25) / 0.5, 0, 1); this.mK.opacity = 0.16 * med((this.ot - 0.2) / 0.6, 0, 1); this.kotuc.position.y = 0.02 + Math.sin(Math.max(0, vis)) * R * 0.6; }
  /** pohľad z očí pilota: skryje pilota a sklo spriehľadní; oči sú v this.oci, plocha na prístroje v this.doska = { p, w, h, sklon } (súradnice modelu) */
  kabina(b) {
    this.zvnutra = !!b; if (this.P) this.P.visible = !b; this.mS.opacity = b ? 0.1 : 0.72; if (b && !this.dos && this.v && typeof document !== 'undefined') { const v = this.v, d = this.doska, uzka = d.w < 0.5, pr = uzka ? 0.085 : 0.105;
      this.dos = new Doska({ pristroje: [['rychlost', { let: v.let, vne: v.vne }], ['horizont'], ['vyska'], ['otacky'], ['kompas'], ['vario', { max: 10 }]], stlpce: uzka ? 2 : 3, priemer: pr, roztec: pr * 1.17 }); this.dos.G.position.set(d.w > 0.8 ? this.oci[0] : d.p[0], d.p[1] - 0.02, d.p[2] + 0.024); this.dos.G.rotation.x = -d.sklon; this.S.add(this.dos.G); }
    if (this.dos) this.dos.G.visible = !!b;
  }
  /** údaje letu na prístroje (len pri pohľade z očí) */
  pristroje(T, dt) { if (this.dos && this.zvnutra) this.dos.daj(T, dt); }
  zrusDosku() { if (this.dos) { this.S.remove(this.dos.G); this.dos.uprac(); this.dos = null; } }
  zmaz() { for (const o of this.D || []) { o.parent && o.parent.remove(o); o.geometry.dispose(); } for (const g of [this.RG, this.ZG]) if (g) this.S.remove(g); this.D = []; this.listy = []; this.RG = this.ZG = null; }
  uprac() { this.zmaz(); this.zrusDosku(); this.k = ''; for (const m of [this.mT, this.mS, this.mD, this.mL, this.mK]) m.dispose(); }
}

/** vrtuľník hráča za letu: { G, daj(T, dt, zem), kabina(b), oci, doska, skry(), uprac() }. T = { x, y, z, a, p, r, v, let, ot (otáčky rotora 0 až 1, bez údaja 1 za letu) }; y je výška zeme pod lyžinami */
export class VrtulnikLet {
  constructor(scene, i) {
    this.scene = scene; this.R = new Vrtulnik3D(i); this.G = this.R.G; this.G.rotation.order = 'YXZ'; this.trieda = 'vrtulnik'; this.ot = 0; scene.add(this.G);
    this.tien = new THREE.Mesh(new THREE.CircleGeometry(1, 20).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0, transparent: true, opacity: 0.22, depthWrite: false })); this.tien.visible = false; scene.add(this.tien);
  }
  daj(T, dt, zem) {
    const G = this.G; G.visible = true; G.position.set(T.x, T.y, T.z); G.rotation.set(T.p || 0, T.a || 0, -(T.r || 0)); this.ot += (med(T.ot ?? (T.let ? 1 : 0), 0, 1) - this.ot) * Math.min(1, dt * 0.8); this.R.toc(dt, this.ot); this.R.pristroje(T, dt);
    const h = zem === null || zem === undefined ? 1e9 : T.y - zem, v = this.R.v; this.tien.visible = h > 0.5 && h < 200; if (this.tien.visible) { this.tien.position.set(T.x, zem + 0.12, T.z); this.tien.scale.set(v.roz * 0.12 + h * 0.01, 1, v.dlt * 0.4 + h * 0.01); }
  }
  kabina(b) { this.R.kabina(b); }
  get oci() { return this.R.oci; }
  get doska() { return this.R.doska; }
  skry() { this.G.visible = this.tien.visible = false; }
  uprac() { this.scene.remove(this.G, this.tien); this.R.uprac(); this.tien.geometry.dispose(); this.tien.material.dispose(); }
}
