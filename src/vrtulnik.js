// Záchranársky vrtuľník: pri ohrození života priletí k vlaku, pristane na voľnej rovine, posádka prevezme pacienta zo sanitky a odletí.
// Kde sa pristáť nedá (domy, stromy, koľaje, svah), príde len sanitka ako doteraz. Naraz lieta jeden.
import * as THREE from 'three';
import { Builder } from './build.js';
import { Clen } from './clen.js';
import { efekty } from './efekty.js';
import { nah, cislo } from './plan-aut.js';
import { cezPlot } from './zasah.js';

const CERV = 0xc8261c, ZLTA = 0xf2c81e, BIELA = 0xf1f1ec, SKLO = 0x1b2a36, TMAVA = 0x24272a, PRILET = 17, KLESA = 7, STUPA = 6, ODLET = 16, VRCH = 26;
const med = (x, a, b) => Math.max(a, Math.min(b, x)), hlad = (k) => k * k * (3 - 2 * k), mat = new THREE.MeshLambertMaterial({ vertexColors: true });
const gula = (x, y, z, sx, sy, sz, c, b, n = 20) => b.geo(new THREE.SphereGeometry(1, n, Math.round(n * 0.7)), c, new THREE.Matrix4().makeScale(sx, sy, sz).setPosition(x, y, z));

/** model dlhý 11 m, nos k −z, lyžiny na y = 0: { g, rot, chv, svetla } */
export function model() {
  const g = new THREE.Group(), b = new Builder(), sk = new Builder();
  gula(0, 1.55, -0.55, 0.98, 0.98, 2.35, CERV, b, 26); gula(0, 1.62, 0.95, 0.86, 0.86, 1.5, CERV, b); b.box(0, 2.42, 0.45, 0.95, 0.42, 2.2, BIELA); gula(0, 2.42, -0.62, 0.475, 0.21, 0.4, BIELA, b, 14); gula(0, 2.42, 1.52, 0.475, 0.21, 0.5, BIELA, b, 14);
  gula(0, 1.62, -1.35, 0.93, 0.86, 1.64, SKLO, sk, 26); for (const s of [-1, 1]) { b.box(s * 0.05, 2.18, -2.0, 0.05, 0.06, 1.4, BIELA, 0, -0.42); sk.box(s * 0.955, 1.85, 0.05, 0.05, 0.5, 0.85, SKLO); b.box(s * 0.965, 1.22, 0.0, 0.045, 0.16, 1.9, ZLTA); b.rod([s * 0.42, 2.45, 1.4], [s * 0.5, 2.5, 1.95], 0.12, TMAVA, 10); }
  { const c = new THREE.CylinderGeometry(0.17, 0.44, 4.6, 16); b.geo(c, CERV, new THREE.Matrix4().makeRotationX(Math.PI / 2 - 0.06).setPosition(0, 1.98, 4.0)); } b.box(0, 2.0, 4.15, 0.62, 0.05, 0.62, BIELA); b.box(0, 2.0, 5.2, 2.1, 0.06, 0.5, ZLTA); for (const s of [-1, 1]) b.box(s * 1.05, 2.05, 5.25, 0.05, 0.75, 0.65, CERV);
  b.box(0, 2.75, 6.35, 0.12, 1.5, 0.7, CERV, 0, 0.42); b.box(0, 3.35, 6.62, 0.13, 0.28, 0.6, ZLTA, 0, 0.42); b.box(0, 1.6, 6.35, 0.08, 0.6, 0.4, CERV, 0, -0.4);
  for (const s of [-1, 1]) { b.rod([s * 1.05, 0.05, -1.9], [s * 1.05, 0.05, 1.5], 0.05, TMAVA, 8).rod([s * 1.05, 0.05, -1.9], [s * 1.05, 0.28, -2.3], 0.05, TMAVA, 8); for (const z of [-1.1, 0.8]) b.rod([s * 1.05, 0.05, z], [s * 0.5, 0.85, z], 0.045, TMAVA, 8); }
  b.rod([0, 2.6, 0.2], [0, 3.15, 0.2], 0.09, TMAVA, 10).rod([0, 3.08, 0.2], [0, 3.2, 0.2], 0.24, TMAVA, 14); const T = new THREE.Mesh(b.build(), mat), S = new THREE.Mesh(sk.build(), new THREE.MeshPhongMaterial({ vertexColors: true, shininess: 110, specular: 0x8899aa })); T.castShadow = true; g.add(T, S);
  const disk = (r) => { const m = new THREE.Mesh(new THREE.CircleGeometry(r, 40), new THREE.MeshBasicMaterial({ color: 0x1a1d20, transparent: true, opacity: 0.13, side: THREE.DoubleSide, depthWrite: false })); return m; };
  const rot = new THREE.Group(), rb = new Builder(); for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2; rb.box(Math.cos(a) * 2.8, 0, -Math.sin(a) * 2.8, 5.2, 0.035, 0.28, TMAVA, a).box(Math.cos(a) * 5.2, 0.002, -Math.sin(a) * 5.2, 0.4, 0.038, 0.285, ZLTA, a); } const D = disk(5.4); D.rotation.x = -Math.PI / 2; rot.add(new THREE.Mesh(rb.build(), mat), D); rot.position.set(0, 3.17, 0.2); g.add(rot);
  const chv = new THREE.Group(), cb = new Builder(); for (const a of [0, Math.PI / 2]) cb.box(0, 0, 0, 0.03, a ? 0.12 : 1.7, a ? 1.7 : 0.12, TMAVA); const D2 = disk(0.86); D2.rotation.y = Math.PI / 2; chv.add(new THREE.Mesh(cb.build(), mat), D2); chv.position.set(0.17, 2.7, 6.4); g.add(chv);
  const c = document.createElement('canvas'); c.width = 512; c.height = 64; const x = c.getContext('2d'); x.font = '900 50px Arial, sans-serif'; x.fillStyle = '#fff'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('ZÁCHRANÁRI', 256, 36); const tx = new THREE.CanvasTexture(c); tx.colorSpace = THREE.SRGBColorSpace; tx.anisotropy = 8; for (const s of [-1, 1]) { const n = new THREE.Mesh(new THREE.PlaneGeometry(2.1, 0.26), new THREE.MeshLambertMaterial({ map: tx, transparent: true })); n.position.set(s * 0.42, 2.02, 3.35); n.rotation.y = s * Math.PI / 2 - 0.05 * s; g.add(n); }
  const svetla = [[-1.08, 2.45, 5.25, 0xff2418], [1.08, 2.45, 5.25, 0x28ff50], [0, 0.72, 0.3, 0xff2a20], [0, 0.78, -2.2, 0xfff4d8]].map(([X, Y, Z, f]) => { const m = new THREE.Mesh(new THREE.SphereGeometry(0.07, 8, 6), new THREE.MeshBasicMaterial({ color: f, fog: false })); m.position.set(X, Y, Z); g.add(m); return m; });
  g.traverse((o) => { if (o.geometry) o.geometry.userData.hned = 1; }); g.rotation.order = 'YXZ'; return { g, rot, chv, svetla };
}

export class Vrtulnik {
  /** h = { scene, ces, net, land, world, cars, snd, ruch, zasahy() = všetky zásahy v okolí, pocasie() = { dazd, sneh, vietor }, center, dnu() } */
  constructor(h) { this.h = h; this.A = null; this.bol = new WeakSet(); this.t0 = 0; this.t = 0; this.m = null; }
  /** voľná rovina na pristátie 24 až 62 m od pacienta, od ktorej sa dá prejsť bez križovania koľají */
  miesto(x, z, y0) {
    const { net, land, world, ces, cars } = this.h, bl = world.blocked(x, z, 85), pl = this.h.ploty(), cisto = (X, Z, r) => { const q = land.at(X, Z); return !!q && q[2] < 60 && q[3] < 110 && !land.vDome(X, Z, r) && !(bl && bl(X, Z, 2.5)); };
    for (const r of [24, 30, 37, 45, 53, 62]) for (let i = 0; i < 20; i++) {
      const a = i / 20 * 6.2832, X = x + Math.cos(a) * r, Z = z + Math.sin(a) * r; if (net.near(X, Z, 17) < 16 || world.buildings.some((b) => Math.hypot(b.c[0] - X, b.c[1] - Z) < b.r + 11) || cars.priCeste(X, Z, 9)) continue; const y = ces.zem(X, Z, y0); if (Math.abs(y - y0) > 6 || !cisto(X, Z, 9)) continue; let ok = true;
      for (let k = 0; k < 8 && ok; k++) { const b = k * 0.7854, u = X + Math.cos(b) * 7, w = Z + Math.sin(b) * 7; if (!cisto(u, w, 3) || Math.abs(ces.zem(u, w, y) - y) > 1.1) ok = false; } if (!ok) continue;
      for (const c of land.ch.values()) if (c.trees && Math.abs((c.cx + 0.5) * 200 - X) < 112 && Math.abs((c.cz + 0.5) * 200 - Z) < 112 && c.trees.some((t) => Math.abs(t[0] - X) < 9 && Math.abs(t[2] - Z) < 9)) { ok = false; break; } if (!ok) continue;
      for (let k = 1; k < 14 && ok; k++) { const u = x + (X - x) * k / 14, w = z + (Z - z) * k / 14; if (net.near(u, w, 3) < 1.9 || (bl && bl(u, w, 0.6)) || land.vDome(u, w, 0.8)) ok = false; } if (ok && !cezPlot(pl, x, z, X, Z)) return { x: X, y, z: Z };
    } return null;
  }
  hladaj() {
    const p = this.h.pocasie(); if (p.dazd > 0.55 || p.sneh > 0.7 || p.vietor > 17) return; /* v búrke a chumelici nelieta */ for (const Z of this.h.zasahy()) {
      if (!Z.G || this.bol.has(Z.G) || Z.tim !== 'zachranka' || !['infarkt', 'porod'].includes(Z.scenar) || Z.faza === 'odchod' || Z.t < 1.5) continue; this.bol.add(Z.G); const [x, z] = Z.d.von; if (nah(cislo(Math.round(x), Math.round(z)), 77) > (this.cast ?? 0.7)) continue; const o = this.miesto(x, z, Z.d.w.G.position.y - 0.8); if (o) return this.zacni(Z, o);
    }
  }
  zacni(Z, o) {
    const id = cislo(Math.round(o.x), Math.round(o.z)), { scene, ces } = this.h; if (!this.m) this.m = model(); const M = this.m; scene.add(M.g); // prilieta ponad voľnú krajinu, nie ponad vlak
    const od = Math.atan2(o.z - Z.d.von[1], o.x - Z.d.von[0]) + (nah(id, 3) - 0.5) * 1.4, C = [0, 1].map((i) => new Clen({ scene, ces }, mat, { hore: 0xc8261c, dole: 0xb82218, ciapka: 0, uniforma: 0, vlasy: i ? 0x3a2618 : 0x7a5a34 }, { doplnky: (b) => { b.geo(new THREE.SphereGeometry(0.133, 14, 9, 0, 6.3, 0, 1.8), BIELA, new THREE.Matrix4().setPosition(0, 1.665, 0.005)).box(0, 1.66, -0.115, 0.18, 0.08, 0.03, SKLO); for (const y of [1.05, 1.28]) b.box(0, y, 0, 0.36, 0.045, 0.27, 0xe9ee5a); }, nastroj: i ? null : (b) => b.box(0.02, -0.72, -0.04, 0.16, 0.28, 0.42, 0xd8301c).box(0.02, -0.56, -0.04, 0.03, 0.04, 0.14, 0x1a1c1e) }));
    this.A = { Z, zG: Z.G, o, id, od, f: 'prilet', t: 0, C, ot: 1, h: Math.atan2(Math.cos(od), Math.sin(od)), kon: od + 2.2 + nah(id, 4) * 0.8 }; this.stav(0);
  }
  /** dvere na strane bližšie k pacientovi */
  dvere() { const A = this.A, g = this.m.g, [x, z] = A.Z.d ? A.Z.d.von : [A.o.x, A.o.z], v = [1, -1].map((s) => g.localToWorld(new THREE.Vector3(s * 1.9, 0, 0.1))); return v.sort((a, b) => Math.hypot(a.x - x, a.z - z) - Math.hypot(b.x - x, b.z - z)).map((q) => [q.x, q.z])[0]; }
  /** poloha a náklon podľa fázy letu */
  stav(dt) {
    const A = this.A, { g } = this.m, { land } = this.h, o = A.o, let0 = (k, a) => { const r = 620 * k * k, x = o.x + Math.cos(a) * r, z = o.z + Math.sin(a) * r, y = Math.max(o.y + VRCH + 75 * Math.min(1, k * 1.6), (land.y(x, z, null) ?? o.y) + VRCH + 6); g.position.set(x, k < 0.05 ? o.y + VRCH + (y - o.y - VRCH) * k / 0.05 : y, z); }; let ci = A.h, nk = 0, bok = 0;
    if (A.f === 'prilet') { const k = 1 - A.t / PRILET; let0(Math.max(0, k), A.od); nk = k > 0.4 ? -0.1 : k > 0 ? 0.13 * Math.sin(k / 0.4 * Math.PI) : 0; }
    else if (A.f === 'klesa') { const k = hlad(med(A.t / KLESA, 0, 1)); g.position.set(o.x, o.y + VRCH * (1 - k), o.z); bok = Math.sin(A.t * 1.3) * 0.025 * (1 - k); }
    else if (A.f === 'stoji') g.position.set(o.x, o.y, o.z);
    else if (A.f === 'stupa') { const k = hlad(med(A.t / STUPA, 0, 1)); g.position.set(o.x, o.y + VRCH * k, o.z); ci = A.h + this.uhol(this.smerOd() - A.h) * k; bok = Math.sin(A.t * 1.3) * 0.02; }
    else { const k = med(A.t / ODLET, 0, 1); let0(k, A.kon); ci = this.smerOd(); nk = -0.16 * Math.min(1, k * 5); }
    A.nk = (A.nk ?? nk) + (nk - (A.nk ?? nk)) * Math.min(1, dt * 1.6); g.rotation.set(A.nk, ci, bok);
  }
  smerOd() { return Math.atan2(-Math.cos(this.A.kon), -Math.sin(this.A.kon)); }
  uhol(d) { return Math.atan2(Math.sin(d), Math.cos(d)); }
  faza(f) { this.A.f = f; this.A.t = 0; }
  pristal() { const A = this.A, [x, z] = this.dvere(), Z = A.Z; A.dv = [x, z]; if (Z.G !== A.zG || Z.faza === 'odchod') return; Z.vrt = A.dv; const [px, pz] = Z.d.von, dx = px - x, dz = pz - z, l = Math.hypot(dx, dz) || 1; A.C.forEach((c, i) => { const r = i ? 2.6 : 2.0, s = i ? 1.6 : -1.6, X = px - dx / l * r - dz / l * s, W = pz - dz / l * r + dx / l * s; c.na(x, z, A.o.y); c.cakaj(1.2 + i * 1.1).chod(X, W, 2).cakaj(9999, i ? 'praca' : 'klaci', Math.atan2(-(px - X), -(pz - W))); }); }
  krok(dt) {
    this.t += dt; if (!this.A) { if ((this.t0 -= dt) <= 0) { this.t0 = 1; this.hladaj(); } if (!this.A) return this.zvuk(0); } const A = this.A, { Z } = A, M = this.m, ta = Z.G === A.zG, od = !ta || Z.faza === 'odchod'; A.t += dt;
    if (A.f === 'prilet') { if (od && A.t < PRILET - 3) { /* pacienta už odviezla sanitka */ return this.reset(); } if (A.t >= PRILET) this.faza('klesa'); }
    else if (A.f === 'klesa') { if (A.t >= KLESA) { this.faza('stoji'); this.stav(dt); M.g.updateMatrixWorld(true); this.pristal(); } }
    else if (A.f === 'stoji') {
      const nal = !ta || (od && Z.N && !Z.N.visible) || (od && !Z.vrt); if (nal && !A.spat) { A.spat = this.t; for (const c of A.C) if (c.g.visible) c.zrus().chod(...A.dv, 2.2).zmiz(); } else if (od && !A.sprev && Z.vrt) { A.sprev = 1; A.C.forEach((c, i) => c.zrus().cakaj(7 + i).chod(A.dv[0] + i * 0.8, A.dv[1] + i * 0.8, 1.35).cakaj(9999)); }
      if ((A.spat && this.t - A.spat > 3 && A.C.every((c) => c.hotovy || !c.g.visible)) || A.t > 260) { for (const c of A.C) c.zahod(); A.C = []; if (ta) Z.vrt = null; this.faza('stupa'); }
    } else if (A.f === 'stupa') { if (A.t >= STUPA) this.faza('odlet'); } else if (A.t >= ODLET) return this.reset();
    this.stav(dt); for (const c of A.C) if (c.g.visible && !c.hotovy) c.krok(dt, this.t); const ot = A.f === 'stoji' ? 0.45 : 1; A.ot += (ot - A.ot) * Math.min(1, dt * 0.7); M.rot.rotation.y += dt * 27 * A.ot; M.chv.rotation.x += dt * 41 * A.ot;
    M.svetla[2].visible = this.t % 1.1 < 0.14; const vys = M.g.position.y - A.o.y; if (vys < 11 && A.f !== 'stoji') efekty(this.h.scene).daj('prach', [A.o.x, A.o.y + 0.15, A.o.z], [0, 0.4, 0], 26 * (1 - vys / 11) * dt, 9, 4); this.zvuk(1);
  }
  /** tichý zvuk: tepanie listov a vzdialený hukot, doznie do ~700 m */
  zvuk(on) {
    const { snd, ruch } = this.h, c = snd.c; let n = this.n; if (!c || !snd.buf || (!on && !n)) return; if (!on) { if (n.on) { n.on = 0; n.g.gain.setTargetAtTime(0, c.currentTime, 0.3); } return; }
    if (!n) { const g = c.createGain(), p = c.createStereoPanner(), s = c.createBufferSource(), f = c.createBiquadFilter(), am = c.createGain(), l = c.createOscillator(), lg = c.createGain(), t = c.createOscillator(), tg = c.createGain(); g.gain.value = 0; s.buffer = snd.buf; s.loop = true; f.type = 'lowpass'; f.frequency.value = 300; am.gain.value = 0.5; l.frequency.value = 17; lg.gain.value = 0.5; t.type = 'sine'; t.frequency.value = 410; tg.gain.value = 0.02; s.connect(f); f.connect(am); l.connect(lg); lg.connect(am.gain); am.connect(g); t.connect(tg); tg.connect(g); g.connect(p); p.connect(snd.g.okolie || snd.g.lok); s.start(); l.start(); t.start(); n = this.n = { g, p, f, l, t, on: 0 }; }
    n.on = 1; const [s, d] = ruch.smer(this.m.g.position), T = c.currentTime, A = this.A, v = 0.3 / (1 + (d / 55) ** 1.35) * Math.max(0, 1 - d / 760) * (this.h.dnu() ? 0.45 : 1) * (0.6 + 0.4 * A.ot); n.g.gain.setTargetAtTime(v, T, 0.15); n.p.pan.setTargetAtTime(s * 0.8, T, 0.15); n.f.frequency.setTargetAtTime(170 + 700 / (1 + d / 60), T, 0.2); n.l.frequency.setTargetAtTime(17 * A.ot, T, 0.2); n.t.frequency.setTargetAtTime(410 * A.ot, T, 0.2);
  }
  reset() { const A = this.A; this.zvuk(0); if (!A) return; for (const c of A.C) c.zahod(); if (A.Z.G === A.zG) A.Z.vrt = null; this.h.scene.remove(this.m.g); this.A = null; }
}
