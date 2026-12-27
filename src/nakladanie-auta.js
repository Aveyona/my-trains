// Nakládka a vykládka áut: za vlakom stojí súprava autovozňov s autami, cez mostíky medzi vozňami prechádzajú autá na svoje miesto, najprv horná a potom dolná plošina.
import * as THREE from 'three';
import { Builder } from './build.js';
import { Vlak } from './vlak.js';
import { car } from './auta.js';
import { NOS } from './modely/vagony/nakladne.js';
import { MIESTA, plosina, celaVozna, lenDole } from './modely/vagony/laaers.js';
import { sprievodca } from './modely/vagony/ludia.js';
import { POZY } from './clen.js';

const RYCH = 6, PLOS = [3.055, 1.285], NM = MIESTA.length, LV = 31, med = (a, b, c) => Math.max(b, Math.min(c, a)), Q = new THREE.Quaternion(), P = new THREE.Vector3(), M4 = new THREE.Matrix4(), J = new THREE.Vector3(1, 1, 1), E = new THREE.Euler();
let G = null; const auto = () => { if (G) return G; const c = car(false), g = new THREE.BufferGeometry(); for (const a of ['position', 'normal', 'color']) g.setAttribute(a, c.attributes[a]); if (NOS(c) > 0) g.rotateY(Math.PI); return (G = [g, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.35, metalness: 0.15 })]); };

export class NakladanieAut {
  constructor(o) { this.o = o; this.h = o.h; this.W = null; this.kl = ''; this.t = 0; }
  static vhodny(vlak) { const N = vlak.nakladne; return N.length > 0 && N.every((w) => w.t.m.autovoz) && vlak.voz[vlak.voz.length - 1] === N[N.length - 1]; }
  /** bod osi koľaje D metrov za stredom rušňa, aj za koncom vlaku */
  bod(D) { const O = this.O, u = med((D - O[0].D) / 2, 0, O.length - 1.001), i = Math.floor(u), k = u - i, a = O[i], b = O[i + 1]; let r = b.ry - a.ry; if (r > Math.PI) r -= 2 * Math.PI; if (r < -Math.PI) r += 2 * Math.PI; return { x: a.x + (b.x - a.x) * k, y: a.y + (b.y - a.y) * k, z: a.z + (b.z - a.z) * k, ry: a.ry + r * k }; }
  postav() {
    this.zrus(); const { vlak, net, scene } = this.h, N = vlak.nakladne, b0 = vlak.loko.bogie, z = N[N.length - 1], kon = z.D + z.z.len / 2, O = [], a = {}, T = vlak.at(b0 + z.D + z.z.bogie), A = net.ahead(T, -1, 80), daj = (D, e, s, sg) => { net.at(e, s, a); O.push({ D, x: a.x, y: net.y(e, s), z: a.z, ry: Math.atan2(-a.tx * sg, -a.tz * sg) }); };
    this.gen = net.gen; let D = N[0].D - N[0].z.len / 2 - 2; for (; D < z.D + z.z.bogie; D += 2) { const l = vlak.at(b0 + D); daj(D, l.e, l.s, l.d); } for (; ; D += 2) { const q = D - z.D - z.z.bogie, s = A.find((x) => q >= x.d0 && q < x.d0 + x.len); if (!s || q > 78) break; daj(D, s.e, s.from + s.sign * (q - s.d0), -s.sign); }
    this.O = O; this.kon = kon; const L = LV, n = Math.min(2, Math.floor((O[O.length - 1].D - kon - 1.5) / L)); if (n < 1) return; this.n = n; this.W = N;
    const V = new Vlak(scene, net); V.set(Array(n).fill('LAA'), { len: 0, bogie: 0, mass: 0, bv: 0 }); this.V = V; V.voz.forEach((w, i) => { const m = kon + L * (i + 0.5), p = this.bod(m); w.G.position.set(p.x, p.y, p.z); w.G.rotation.y = p.ry; w.B.forEach((B, j) => { const q = this.bod(m + (j ? 1 : -1) * w.z.bogie); B.position.set(q.x, q.y, q.z); B.rotation.y = q.ry; }); Vlak.clanky(w, (z) => this.bod(m + z)); celaVozna(w, 1); }); for (const w of N) celaVozna(w, 1);
    this.zac = kon + L * n - 2.5; const [g, m] = auto(), I = this.I = new THREE.InstancedMesh(g, m, 60); I.frustumCulled = false; I.castShadow = true; I.count = 0; I.setColorAt(0, new THREE.Color(1, 1, 1)); scene.add(I);
    const b = new Builder(); for (const s of [-1, 1]) b.box(s * 0.78, 0, 0, 0.5, 0.05, 1.7, 0x8d9394); this.mg = b.build(); this.mm = this.mm || new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.6 }); const X = [...N.map((w) => w.D + w.z.len / 2), ...Array.from({ length: n - 1 }, (_, i) => kon + L * (i + 1))]; this.most = new THREE.InstancedMesh(this.mg, this.mm, X.length); this.X = X; this.most.frustumCulled = false; scene.add(this.most); this.pl = -1;
    this.mat = this.mat || new THREE.MeshLambertMaterial({ vertexColors: true }); const c = this.c = sprievodca(this.mat, { hore: 0xff6a12, dole: 0x2c3a52, ciapka: 0xf4f4ee, uniforma: 0, prazdne: 1 }), p = this.bod(kon + 0.5), st = net.near(p.x + Math.cos(p.ry) * 4.7, p.z - Math.sin(p.ry) * 4.7, 9) > net.near(p.x - Math.cos(p.ry) * 4.7, p.z + Math.sin(p.ry) * 4.7, 9) ? 1 : -1; c.position.set(p.x + Math.cos(p.ry) * 2.35 * st, p.y - 0.19, p.z - Math.sin(p.ry) * 2.35 * st); c.rotation.order = 'YXZ'; c.rotation.y = p.ry + st * Math.PI / 2; scene.add(c); this.obs = this.obsadene();
  }
  obsadene() { const { ai } = this.h, V = []; for (const g of ai.V.values()) if (g.ok) V.push(g.L.body.position, ...g.V.voz.map((w) => w.G.position)); for (const g of this.o.duchovia.values()) V.push(g.L.body.position, ...g.V.voz.map((w) => w.G.position)); if (this.o.vlastny) V.push(...this.o.vlastny()); for (const o of ai.h.odstavene ? ai.h.odstavene() : []) V.push(...o.voz.map((w) => w.G.position)); const Z = this.O.filter((q) => q.D > this.kon + 1); return V.some((p) => Z.some((q) => Math.hypot(p.x - q.x, p.z - q.z) < 9 && Math.abs(Math.sin(q.ry) * (p.z - q.z) - -Math.cos(q.ry) * (p.x - q.x)) < 2.3)); }
  /** výška plošiny D metrov za rušňom, aj na odstavenej súprave a medzi vozňami */
  vyska(D, pl) { if (!pl) return PLOS[0]; if (D > this.kon) return plosina((D - this.kon) % LV - LV / 2, 1); for (const w of this.W) if (Math.abs(D - w.D) <= w.z.len / 2) return plosina(D - w.D, 1); return PLOS[1]; }
  zrus() { const { scene } = this.h; if (this.W) for (const w of this.W) if (w.kr) celaVozna(w, 0); if (this.I) { scene.remove(this.I, this.most, this.c, ...this.V.voz.flatMap((w) => [w.G, ...w.B])); this.I.dispose(); this.most.dispose(); this.mg.dispose(); } this.I = null; this.W = null; this.kl = ''; this.kt = 0; }
  /** u = { vykl, k } alebo null, keď sa už nepracuje; celkom = koľko sekúnd práca trvá */
  krok(u, celkom, dt) {
    const { vlak, net, S, ai } = this.h; if (this.I && this.gen !== net.gen) return this.zrus(); if (u && !NakladanieAut.vhodny(vlak)) return this.I && this.zrus(); if (u) { const kl = vlak.voz.length + ':' + vlak.H.e + ':' + Math.round(vlak.H.s) + u.vykl; if (kl !== this.kl) { this.postav(); this.kl = kl; } } if (!this.I) return; const cam = ai.h.cam.position; this.t += dt; if (!u) { this.kt = (this.kt || 0) + dt; if (!S.run || (this.kt > 6 && Math.hypot(this.c.position.x - cam.x, this.c.position.z - cam.z) > 320) || (this.kt > 1 && this.obsadene())) return this.zrus(); } else { this.kt = 0; this.u = u; }
    const vid = !this.obs; for (const o of [this.I, this.most, this.c, ...this.V.voz.flatMap((w) => [w.G, ...w.B])]) o.visible = vid; if (!vid) return; const U = this.u, N = this.W, nN = N.length * NM, M = nN * 2, x = med(U.vykl ? 1 - U.k : U.k, 0, 1) * M, pl = (U.vykl ? M - 1 - Math.min(M - 1, x) : Math.min(M - 1, x)) < nN ? 0 : 1, F = N[0].nk.userData.d.farby, tM = celkom / M;
    if (pl !== this.pl) { this.pl = pl; this.X.forEach((D, i) => { const p = this.bod(D); this.most.setMatrixAt(i, M4.compose(P.set(p.x, p.y + PLOS[pl] - 0.005, p.z), Q.setFromEuler(E.set(0, p.ry, 0)), J)); }); this.most.instanceMatrix.needsUpdate = true; for (const w of this.V.voz) { lenDole(w, pl === 0); } }
    // auto číslo m (odpredu, najprv horná plošina) dorazí na miesto v čase m + 0,6; pri vykládke idú v opačnom poradí a odchádzajú v čase 0,06
    let n = 0; for (let i = 0; i < M && n < 60; i++) { const m = U.vykl ? M - 1 - i : i, w = N[Math.floor(m % nN / NM)], D1 = w.D + MIESTA[m % NM], dr = (U.vykl ? x - (i + 0.06) : i + 0.6 - x) * tM * RYCH; if (dr <= 0 || !u && dr > 0) continue; const D = D1 + dr; if (D > this.zac) { if (!U.vykl) break; continue; } const a = this.bod(D + 1.3), b = this.bod(D - 1.3), pl = m < nN ? 0 : 1, y0 = this.vyska(D - 1.3, pl), y1 = this.vyska(D + 1.3, pl), y = (y0 + y1) / 2, sk = Math.atan2(y0 - y1 + b.y - a.y, 2.6); this.I.setMatrixAt(n, M4.compose(P.set((a.x + b.x) / 2, (a.y + b.y) / 2 + y, (a.z + b.z) / 2), Q.setFromEuler(E.set(sk, b.ry, 0, 'YXZ')), J)); const f = F[(m % NM) + pl * NM]; this.I.setColorAt(n, LAK_C.setRGB(...f)); n++; }
    this.I.count = n; this.I.instanceMatrix.needsUpdate = true; this.I.instanceColor.needsUpdate = true; this.c.rotation.x = 0; this.c.userData.hyb(0, 0, this.t); (POZY[!u && this.kt < 9 ? 'mava' : n ? 'ukaz' : 'volny'] || POZY.volny)(this.c, this.t); return n;
  }
}
const LAK_C = new THREE.Color();
