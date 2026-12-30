// Práca na poli: v lete kosí kombajn a za ním zbiera slamu traktor s lisom, na jar traktor seje, na jeseň orie. Stroje jazdia po riadkoch tam a späť.
// Pole, stroj aj jeho poloha vychádzajú z miesta na mape a zo spoločného času (plan-aut.js), všetci hráči vidia to isté a server o tom nevie.
import { naPozemku } from './mimo-pozemkov.js';
import * as THREE from 'three';
import { Stavbar as Builder } from './build.js';
import { model } from './vozidla.js';
import { nah, cislo, miesto } from './plan-aut.js';
import { efekty } from './efekty.js';

const DOSAH = 620, SLOT = 2400, GUMA = 0x1a1b1c, KOV = 0x8d9296, SKLO = 0x2c3a44, HL = 0x2b2e31;
/** ročné obdobie: [čo jazdí, šírka záberu m, rýchlosť m/s, aká časť polí, farba prachu] */
const PRACA = { leto: ['kombajn', 6.2, 1.7, 0.34, 1], jesen: ['pluh', 3.2, 2.1, 0.26, 0], jar: ['sejba', 4.4, 2.4, 0.26, 0.4] };
const vnutri = (g, x, z) => { let v = false; for (let i = 0, j = g.length - 2; i < g.length; j = i, i += 2) if ((g[i + 1] > z) !== (g[j + 1] > z) && x < (g[j] - g[i]) * (z - g[i + 1]) / (g[j + 1] - g[i + 1]) + g[i]) v = !v; return v; };
const mat = new THREE.MeshLambertMaterial({ vertexColors: true });
const M4 = (x, y, z) => new THREE.Matrix4().setPosition(x, y, z), valec = (b, x, y, z, r, s, c, n = 18) => b.geo(new THREE.CylinderGeometry(r, r, s, n).rotateZ(Math.PI / 2), c, M4(x, y, z));
const koleso = (b, x, z, r, s, disk) => { valec(b, x, r, z, r, s, GUMA, 20); valec(b, x, r, z, r * 0.55, s + 0.03, disk, 14); for (let i = 0; i < 8; i++) b.box(x, r, z, s * 0.96, 2 * r + 0.05, 0.08, 0x141516, 0, i * Math.PI / 8); };
const sietka = (g) => { const m = new THREE.Mesh(g, mat); m.castShadow = m.receiveShadow = true; return m; };

/** kombajn: predok = −z, lišta vpredu, násypka hore, rúra na vysypanie zloženú dozadu */
function kombajn(c) {
  const G = new THREE.Group(), b = new Builder(), sv = 0xe9e6dc; for (const s of [-1, 1]) { koleso(b, s * 1.3, -0.9, 0.92, 0.68, 0xd9b13a); koleso(b, s * 1.12, 2.75, 0.58, 0.42, 0xd9b13a); }
  b.box(0, 1.0, 0.8, 1.7, 0.7, 5.2, HL).box(0, 2.05, 1.1, 2.7, 1.5, 4.6, c).box(0, 1.55, 3.75, 2.4, 0.95, 0.9, c, -0.35).box(0, 2.95, 0.6, 2.5, 0.34, 2.7, c).box(0, 3.16, 0.6, 2.7, 0.1, 2.9, HL).box(0, 3.19, 0.6, 2.4, 0.08, 2.6, 0xd8b45a); for (const s of [-1, 1]) b.box(s * 1.36, 2.1, 1.2, 0.03, 0.3, 3.9, sv).box(s * 1.36, 1.6, 2.2, 0.03, 0.5, 1.4, 0x3a3f43).rod([s * 1.2, 1.3, -1.5], [s * 1.2, 2.2, -1.9], 0.03, KOV, 6);
  b.box(0, 2.3, -1.95, 1.75, 1.45, 1.5, SKLO).box(0, 3.08, -1.9, 1.95, 0.14, 1.75, c).box(0, 1.55, -1.95, 1.8, 0.12, 1.55, HL); for (const s of [-1, 1]) b.rod([s * 0.88, 1.6, -2.68], [s * 0.88, 3.02, -2.68], 0.04, c, 5).rod([s * 0.88, 1.6, -1.22], [s * 0.88, 3.02, -1.22], 0.05, c, 5).box(s * 1.2, 2.5, -2.6, 0.22, 0.36, 0.05, HL).box(s * 0.6, 3.05, -2.79, 0.22, 0.12, 0.05, 0xf4f1da); b.box(0.75, 3.24, -1.5, 0.12, 0.16, 0.12, 0xe08a20);
  b.rod([1.42, 2.7, -0.3], [1.42, 2.85, 4.7], 0.17, c, 12).rod([1.42, 2.7, -0.3], [1.1, 1.9, -0.3], 0.17, c, 12).rod([-0.9, 3.2, 2.2], [-0.9, 3.75, 2.2], 0.06, HL, 8);
  b.box(0, 0.95, -2.9, 1.1, 0.6, 1.7, HL, 0.3); // šikmý dopravník a žacia lišta 6 m
  b.box(0, 0.62, -3.75, 6.1, 0.72, 0.06, c).box(0, 0.24, -4.15, 6.1, 0.06, 0.95, KOV).box(0, 0.98, -3.72, 6.1, 0.07, 0.12, HL); valec(b, 0, 0.46, -4.02, 0.2, 5.9, 0x9aa1a6, 12); for (const s of [-1, 1]) b.box(s * 3.05, 0.55, -4.3, 0.06, 0.62, 1.2, c).rod([s * 3.05, 0.25, -4.85], [s * 3.05, 0.4, -5.5], 0.05, c, 6).rod([s * 2.95, 0.98, -3.75], [s * 2.95, 1.02, -4.65], 0.035, HL, 6); for (let i = 0; i < 30; i++) b.box(-2.9 + i * 0.2, 0.22, -4.68, 0.04, 0.02, 0.16, 0xc9cdd0);
  G.add(sietka(b.build())); const h = new Builder(); valec(h, 0, 0, 0, 0.05, 5.8, HL, 8); for (let i = 0; i < 5; i++) { const a = i * Math.PI * 0.4, y = Math.sin(a) * 0.48, z = Math.cos(a) * 0.48; h.rod([-2.88, y, z], [2.88, y, z], 0.022, 0xc42b24, 5); for (let j = 0; j < 14; j++) h.box(-2.8 + j * 0.43, y - 0.1, z, 0.015, 0.2, 0.015, 0x55595c); for (const s of [-2.6, 0, 2.6]) h.rod([s, 0, 0], [s, y, z], 0.015, 0xc42b24, 4); } const m = sietka(h.build()); m.position.set(0, 1.02, -4.65); G.add(m); G.userData.toc = m; return G;
}
/** traktor z cestnej premávky v danej farbe */
const traktor = (c) => sietka(zafarbene(12, c));
/** vozidlo z cestnej premávky so zafarbeným lakom ako hotová sieť */
export function zafarbene(kt, c) { const z = model(kt, true), g = new THREE.BufferGeometry(), k = z.attributes.color.clone(), f = new THREE.Color(c), m = z.attributes.mt, w = m.itemSize; for (let i = 0; i < k.count; i++) if (Math.round(m.array[i * w]) === 0) k.setXYZ(i, k.getX(i) * f.r, k.getY(i) * f.g, k.getZ(i) * f.b); g.setAttribute('position', z.attributes.position); g.setAttribute('normal', z.attributes.normal); g.setAttribute('color', k); if (z.index) g.setIndex(z.index); return g; }
/** čo traktor ťahá; záves je v [0, 0.6, 0], stroj ide dozadu (+z) */
const NARADIE = {
  lis: (b) => { b.rod([0, 0.6, 0], [0, 0.6, 1.5], 0.06, HL, 6); koleso(b, -1.25, 2.9, 0.5, 0.35, KOV); koleso(b, 1.25, 2.9, 0.5, 0.35, KOV); valec(b, 0, 1.45, 3.1, 1.05, 1.9, 0x2f7a3a, 22); b.box(0, 1.1, 2.0, 1.9, 1.1, 1.3, 0x2f7a3a).box(0, 0.32, 1.6, 2.1, 0.12, 0.5, 0xd9b13a); for (const s of [-1, 1]) b.box(s * 0.97, 1.45, 3.1, 0.02, 0.5, 1.2, 0xe9e6dc); },
  pluh: (b) => { b.rod([0, 0.75, 0], [0, 0.75, 0.7], 0.07, 0x1c3f8c, 6).rod([-1.15, 0.75, 0.6], [1.2, 0.75, 4.2], 0.08, 0x1c3f8c, 8).rod([0, 1.2, 0.1], [0, 0.8, 1.6], 0.035, HL, 5); for (let i = 0; i < 5; i++) { const x = -1.0 + i * 0.5, z = 0.9 + i * 0.77; b.rod([x, 0.75, z], [x, 0.25, z + 0.15], 0.05, 0x1c3f8c, 6).box(x + 0.12, 0.2, z + 0.25, 0.42, 0.42, 0.06, KOV, -0.2, 0.6); } koleso(b, 1.45, 3.6, 0.36, 0.2, KOV); },
  sejba: (b) => { b.rod([0, 0.6, 0], [0, 0.6, 1.2], 0.06, HL, 6).box(0, 1.25, 1.9, 4.2, 0.6, 0.8, 0xc42b24).box(0, 1.58, 1.9, 4.3, 0.08, 0.9, HL).box(0, 0.72, 1.7, 4.3, 0.12, 0.12, HL); koleso(b, -2.2, 1.9, 0.52, 0.22, KOV); koleso(b, 2.2, 1.9, 0.52, 0.22, KOV); for (let i = 0; i < 20; i++) b.rod([-1.95 + i * 0.205, 0.95, 2.1], [-1.95 + i * 0.205, 0.06, 2.5], 0.018, 0x2b2e31, 4).geo(new THREE.CylinderGeometry(0.15, 0.15, 0.015, 10).rotateZ(Math.PI / 2), KOV, M4(-1.95 + i * 0.205, 0.13, 2.5)); },
};
const naradie = (k) => { const b = new Builder(); NARADIE[k](b); return sietka(b.build()); };

export class NaPoli {
  /** h = { scene, net, land, cas(), rok(), hod(), prsi(), pole(x, z), center } */
  constructor(h) { this.h = h; this.S = new Map(); this.A = null; this.tH = 0; this.stroje = {}; this.T = 0; }
  reset() { this.S.clear(); this.von(); }
  von() { if (this.A) for (const c of this.A.V) this.h.scene.remove(c.G); this.A = null; }
  /** najväčší obdĺžnik v poli, po ktorom sa dá jazdiť; null = krajina tu ešte nie je, false = malé pole */
  plocha(p, id) {
    const { land, net } = this.h, ok = (x, z) => { const a = land.at(x, z); return a ? vnutri(p.r, x, z) && a[2] < 40 && a[3] < 90 && !land.vDome(x, z, 7) && net.near(x, z, 16) > 15 && !naPozemku(net, x, z, 5) && this.h.pole(x, z) : null; }; let u = 0, m = 0; for (let i = 2; i < p.r.length; i += 2) { const dx = p.r[i] - p.r[i - 2], dz = p.r[i + 1] - p.r[i - 1], l = dx * dx + dz * dz; if (l > m) { m = l; u = Math.atan2(dz, dx); } }
    const c = Math.cos(u), s = Math.sin(u); let naj = null; for (let k = 0; k < 9; k++) { const x = p.x0 + (p.x1 - p.x0) * (0.18 + 0.64 * nah(id, 5, k)), z = p.z0 + (p.z1 - p.z0) * (0.18 + 0.64 * nah(id, 6, k)), v = ok(x, z); if (v === null) return null; if (!v) continue; for (let L = 150, W = 42; L > 34; L *= 0.78, W *= 0.84) { let d = true; for (let i = -3; i <= 3 && d; i++) for (const j of [-1, -0.5, 0, 0.5, 1]) { const q = ok(x + c * L * i / 3 - s * W * j, z + s * L * i / 3 + c * W * j); if (q === null) return null; if (!q) { d = false; break; } } if (d) { if (!naj || L * W > naj.L * naj.W) naj = { x, z, c, s, L, W }; break; } } } return naj || false;
  }
  hladaj() {
    const { land, net, center } = this.h, P = PRACA[this.h.rok()], H = this.h.hod(); if (!P || H < 7 || H > (P[0] === 'kombajn' ? 20.5 : 17.5) || this.h.prsi()) return this.von(); const sl = Math.floor(this.h.cas() / SLOT); let naj = null, nove = 2;
    for (const ch of land.ch.values()) for (const p of ch.po || []) { const x = (p.x0 + p.x1) / 2, z = (p.z0 + p.z1) / 2; if (p.x1 - p.x0 < 60 && p.z1 - p.z0 < 60) continue; const id = cislo(miesto(net, x, z), 41); let q = this.S.get(id); if (nah(id, 1, sl) > (this.cast ?? P[3])) continue; if (!q) { if (nove <= 0) continue; nove--; const o = this.plocha(p, id); if (o === null) continue; this.S.set(id, (q = { id, o })); } if (!q.o) continue; const d = Math.hypot(q.o.x - center.x, q.o.z - center.z) - (this.A && this.A.id === id ? 80 : 0); if (d < DOSAH && (!naj || d < naj.d)) naj = { d, id, o: q.o }; }
    if (this.S.size > 500) this.S.clear(); if (!naj) return this.von(); if (this.A && this.A.id === naj.id && this.A.co === P[0]) return; this.von(); this.zacni(naj, P);
  }
  stroj(k, f) { return this.stroje[k] || (this.stroje[k] = f()); }
  zacni({ id, o }, [co, sir, v, , prach]) {
    const V = []; if (co === 'kombajn') { V.push({ G: this.stroj('k', () => kombajn([0xc42b24, 0x2f7a3a, 0xd9b13a][nah(id, 7) * 3 | 0])), od: 0, prach, zad: 4.4 }); V.push({ G: this.stroj('t', () => traktor(0x2f6fb0)), od: 46, prach: 0 }); V.push({ G: this.stroj('l', () => naradie('lis')), od: 48.1, prach: 0.35, zad: 3 }); } else { V.push({ G: this.stroj('t', () => traktor(0x2f6fb0)), od: 0, prach: 0 }); V.push({ G: this.stroj(co, () => naradie(co)), od: 2.1, prach, zad: 3 }); }
    // riadky tam a späť: rovno 2 × L, na konci oblúk na ďalší riadok
    const n = Math.max(2, Math.floor(2 * o.W / sir)), R = 2 * o.L, ob = Math.PI * sir / 2, dl = n * R + (n - 1) * ob; for (const c of V) this.h.scene.add(c.G); this.A = { id, co, o, V, sir, v, n, R, ob, dl, od: nah(id, 9) * dl };
  }
  /** bod na trase vo vzdialenosti s: [pozdĺž, naprieč, smer pozdĺž, smer naprieč] */
  bod(s) { const A = this.A, k = Math.min(A.n - 1, Math.floor(s / (A.R + A.ob))), r = s - k * (A.R + A.ob), sm = k % 2 ? -1 : 1, w = -((A.n - 1) * A.sir) / 2 + k * A.sir; if (r <= A.R) return [sm * (r - A.R / 2), w, sm, 0]; const u = (r - A.R) / (A.sir / 2), p = A.sir / 2; return [sm * (A.R / 2 + Math.sin(u) * p), w + p - Math.cos(u) * p, sm * Math.cos(u), Math.sin(u)]; }
  krok(dt, cam) {
    this.T += dt; if ((this.tH -= dt) <= 0) { this.tH = 2; this.hladaj(); } const A = this.A; if (!A) return; const { land, scene } = this.h, { o } = A, T = 2 * A.dl, c0 = this.h.cas() * A.v + A.od; for (const c of A.V) {
      const u = (((c0 - c.od) % T) + T) % T, sp = u > A.dl, [a, b, da, db] = this.bod(sp ? T - u : u), f = sp ? -1 : 1, x = o.x + o.c * a - o.s * b, z = o.z + o.s * a + o.c * b, tx = (o.c * da - o.s * db) * f, tz = (o.s * da + o.c * db) * f, y = land.y(x, z, null); c.G.visible = y !== null; if (y === null) continue; let e = Math.atan2(-tx, -tz) - (c.a ?? Math.atan2(-tx, -tz)); e = Math.atan2(Math.sin(e), Math.cos(e)); c.a = (c.a ?? Math.atan2(-tx, -tz)) + e * (Math.abs(e) > 1.5 && !c.pr ? 1 : Math.min(1, dt * 2.2)); c.pr = 1;
      const yp = land.y(x + tx * 2, z + tz * 2, y), yz = land.y(x - tx * 2, z - tz * 2, y); c.G.position.set(x, (yp + yz) / 2 * 0.5 + y * 0.5 - 0.04, z); c.G.rotation.set(Math.atan2(yp - yz, 4), c.a, 0, 'YXZ'); if (c.G.userData.toc) c.G.userData.toc.rotation.x = -this.T * 3.2 % 6.2832;
      if (c.prach && cam && Math.hypot(x - cam.x, z - cam.z) < 260) { efekty(scene).daj('biely', [x - tx * c.zad, y + 0.7, z - tz * c.zad], [0, 0.5, 0], c.prach * 5 * dt, 0.9, 0.8); }
    }
  }
}
/** ukážka do administrácie a skúšok */
export const strojePole = () => ({ kombajn: kombajn(0xc42b24), traktor: traktor(0x2f6fb0), lis: naradie('lis'), pluh: naradie('pluh'), sejba: naradie('sejba') });
