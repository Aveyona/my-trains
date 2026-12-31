// Pás pri koľajach: burina, kamene, káblové žľaby, odvodňovacie žľaby, staré podvaly a koľajnice. Kreslia sa len blízko vlaku, na Mobile vôbec.
// Kde čo je, vychádza z miesta na trati, preto sa to pri každom prejazde nájde na tom istom mieste. Rovnaké veci sú v jednej sieti (jeden príkaz na kreslenie na druh).
import * as THREE from 'three';
import { Stavbar as Builder } from './build.js';
import { hash2, MEADOW } from './nature.js';
import { POC, SNEH } from './rocne.js';
import { nah } from './plan-aut.js';
import { Net } from './net.js';

const USEK = 24, BET = 0x9c988e, BET2 = 0x87837a, DREVO = 0x3b2f26, HRDZA = 0x5e3823;
/** z čoho sa skladá burina: listy a stonky ako tenké plochy; k = 1 je kvet, farbu dostane podľa rastliny */
export class Rastlina {
  constructor() { this.p = []; this.c = []; this.k = []; }
  tri(a, b, c, f, k = 0) { for (const q of [a, b, c]) { this.p.push(...q); const s = k ? 1 : 0.55 + 0.6 * Math.min(1, q[1] / 0.5); this.c.push(f[0] * s, f[1] * s, f[2] * s); this.k.push(k); } }
  /** list alebo steblo z bodu do diaľky d vo výške h, w = polovica šírky */
  list(x, z, a, d, h, w, f) { const c = Math.cos(a), s = Math.sin(a), A = [x - s * w * 0.5, 0, z + c * w * 0.5], B = [x + s * w * 0.5, 0, z - c * w * 0.5], m = 0.5, C = [x + c * d * m - s * w, h * 0.78, z + s * d * m + c * w], D = [x + c * d * m + s * w, h * 0.78, z + s * d * m - c * w], E = [x + c * d, h, z + s * d]; this.tri(A, B, C, f); this.tri(C, B, D, f); this.tri(C, D, E, f); }
  kvet(x, y, z, r) { for (const a of [0.3, 1.87]) { const c = Math.cos(a) * r, s = Math.sin(a) * r; this.tri([x - c, y, z - s], [x + c, y, z + s], [x, y + r * 0.9, z], [1, 1, 1], 1); } this.tri([x - r, y + r * 0.4, z - r * 0.6], [x + r, y + r * 0.4, z - r * 0.6], [x, y + r * 0.4, z + r], [1, 1, 1], 1); }
  build() { const g = new THREE.InstancedBufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(this.p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(this.p.map((_, i) => (i % 3 === 1 ? 1 : 0)), 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(this.c, 3)); g.setAttribute('kv', new THREE.Float32BufferAttribute(this.k, 1)); return g; }
}
const ZEL = [0.14, 0.23, 0.045], ZEL2 = [0.19, 0.27, 0.07], SUCH = [0.3, 0.25, 0.11];
/** nízka burina pri zemi */
const nizka = () => { const r = new Rastlina(); for (let i = 0; i < 16; i++) { const a = i * 2.4 + nah(i, 1) * 0.6, x = (nah(i, 2) - 0.5) * 0.36, z = (nah(i, 3) - 0.5) * 0.36; r.list(x, z, a, 0.07 + nah(i, 4) * 0.11, 0.07 + nah(i, 5) * 0.14, 0.008 + nah(i, 6) * 0.014, i % 3 ? ZEL : ZEL2); } return r; };
/** vysoké stonky s listami a suchými metlinami */
const vysoka = () => { const r = new Rastlina(); for (let i = 0; i < 6; i++) { const a = i * 1.05 + nah(i, 7) * 0.6, x = Math.cos(a) * 0.09, z = Math.sin(a) * 0.09, h = 0.5 + nah(i, 8) * 0.45, d = 0.07 + nah(i, 9) * 0.12; r.list(x, z, a, d, h, 0.011, i % 2 ? SUCH : ZEL2); r.list(x + Math.cos(a) * d * 0.2, z + Math.sin(a) * d * 0.2, a + 0.6, 0.17, h * 0.42, 0.014, ZEL); if (i % 2) r.list(x + Math.cos(a) * d * 0.6, z + Math.sin(a) * d * 0.6, a, d * 0.7, h * 1.06, 0.016, SUCH); } return r; };
/** kvitnúca burina: žltá, biela alebo modrá podľa rastliny */
const kvitnuca = () => { const r = new Rastlina(); for (let i = 0; i < 6; i++) { const a = i * 1.05 + nah(i, 17) * 0.7, d = 0.08 + nah(i, 18) * 0.12, h = 0.26 + nah(i, 19) * 0.3; r.list(0, 0, a, d, h, 0.009, ZEL2); r.list(0, 0, a + 0.5, 0.18, 0.13 + nah(i, 20) * 0.08, 0.013, ZEL); r.kvet(Math.cos(a) * d, h - 0.01, Math.sin(a) * d, 0.032 + nah(i, 21) * 0.018); } return r; };
export const tuhe = (f) => { const b = new Builder(); f(b); const q = b.build(), g = new THREE.InstancedBufferGeometry(); for (const k of ['position', 'normal', 'color']) g.setAttribute(k, q.attributes[k]); g.setAttribute('kv', new THREE.Float32BufferAttribute(new Float32Array(q.attributes.position.count), 1)); return g; };
/** hŕstka kameňov, ktoré odleteli zo štrkového lôžka */
const kamene = () => tuhe((b) => { /* normály viac nahor, aby drobné kamene neboli z tieňa čierne */ for (let i = 0; i < 6; i++) { const r = 0.02 + nah(i, 31) * 0.026, m = new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(nah(i, 32) * 3, nah(i, 33) * 6, 0)).scale(new THREE.Vector3(1.25, 0.8, 1)).setPosition((nah(i, 34) - 0.5) * 0.9, r * 0.45, (nah(i, 35) - 0.5) * 0.9); b.geo(new THREE.IcosahedronGeometry(r), [0xa39d92, 0x8d877d, 0xb5afa4][i % 3], m); } for (let i = 1; i < b.n.length; i += 3) b.n[i] += 1.2; });
/** betónový káblový žľab s vekami, 2 m pozdĺž z */
const zlab = () => tuhe((b) => { b.box(0, -0.03, 0, 0.36, 0.16, 2.02, BET2); for (const z of [-0.75, -0.25, 0.25, 0.75]) b.box(0, 0.065, z, 0.3, 0.045, 0.485, BET); });
/** plytký odvodňovací žľab z betónových tvaroviek, 2 m pozdĺž z */
const odvodnenie = () => tuhe((b) => { for (const s of [-1, 1]) { b.quad([s * 0.13, 0.012, -s * 1.01], [s * 0.34, 0.1, -s * 1.01], [s * 0.34, 0.1, s * 1.01], [s * 0.13, 0.012, s * 1.01], 0x8f8b81); b.box(s * 0.37, 0.03, 0, 0.07, 0.15, 2.02, BET); } b.box(0, 0, 0, 0.27, 0.025, 2.02, 0x4f4a40); for (const z of [-1, 0]) b.box(0, 0.012, z, 0.27, 0.012, 0.02, 0x3c3831); });
/** odložený starý podval s podkladnicami, 2,5 m pozdĺž z */
const podval = (b, x, y, z, i) => { b.box(x, y, z, 0.25, 0.15, 2.5, i % 2 ? DREVO : 0x463a30); for (const s of [-0.75, 0.75]) b.box(x, y + 0.08, z + s, 0.16, 0.02, 0.34, HRDZA); };
const jeden = () => tuhe((b) => podval(b, 0, 0.06, 0, 0));
const hromada = () => tuhe((b) => { let i = 0; for (let v = 0; v < 3; v++) for (let k = 0; k < 4 - v; k++) podval(b, (k - (3 - v) / 2) * 0.29 + nah(i, 41) * 0.03, 0.07 + v * 0.165, (nah(i, 42) - 0.5) * 0.24, i++); });
/** odložená koľajnica, 7 m pozdĺž z */
const kolajnica = () => tuhe((b) => b.box(0, 0.02, 0, 0.14, 0.03, 7, 0x4b2c1c).box(0, 0.085, 0, 0.025, 0.11, 7, HRDZA).box(0, 0.15, 0, 0.072, 0.035, 7, 0x6b4129));

/** druhy: tvar, najviac naraz, rastlina */
const DRUHY = [[nizka, 7000, 1], [vysoka, 1800, 1], [kvitnuca, 1400, 1], [kamene, 1600], [zlab, 420], [odvodnenie, 420], [jeden, 60], [hromada, 40], [kolajnica, 40]];
const NIZKA = 0, VYSOKA = 1, KVET = 2, KAMENE = 3, ZLAB = 4, ODV = 5, PODVAL = 6, HROMADA = 7, KOLAJNICA = 8;

export function material(rast) {
  const m = new THREE.MeshLambertMaterial({ vertexColors: true, side: rast ? THREE.DoubleSide : THREE.FrontSide }), u = { ...POC, uD: { value: 100 }, uT: { value: 0 } }; m.userData.u = u;
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, u);
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec4 i1,i2; attribute float kv; uniform float uD,uT; varying vec3 vPk;' + MEADOW + SNEH)
      .replace('#include <beginnormal_vertex>', `float ca=cos(i1.w),sa=sin(i1.w); vec3 objectNormal=${rast ? 'vec3(0.0,1.0,0.0)' : 'vec3(normal.x*ca+normal.z*sa,normal.y,-normal.x*sa+normal.z*ca)'};`)
      .replace('#include <begin_vertex>', `vec3 wp=(modelMatrix*vec4(i1.xyz,1.0)).xyz; float dd=distance(wp.xz,cameraPosition.xz), sc=1.0-smoothstep(uD*0.8,uD,dd), sk=sneh(wp,1.0);
        vec3 transformed=position*i2.xyx*sc; ${rast ? 'transformed.y*=1.0-0.5*uRok.x-0.35*sk; if(kv>0.5&&uRok.x+uRok.y>0.5) transformed*=0.0; float wi=sin(uT*1.9+wp.x*0.7+wp.z*0.4)*0.05+sin(uT*4.3+wp.x*2.1)*0.02; transformed.xz+=vec2(wi,wi*0.6)*position.y*position.y;' : ''} transformed.y+=i2.z*position.z*sc;
        transformed=vec3(transformed.x*ca+transformed.z*sa,transformed.y,-transformed.x*sa+transformed.z*ca)+i1.xyz;
        ${rast ? `vec3 lc=color*(0.7+0.6*i2.w); float lg=dot(lc,vec3(0.3,0.6,0.1)); lc=mix(lc,vec3(1.25,0.96,0.55)*lg,uRok.x*0.85+uRok.y*0.45); vPk=kv>0.5?(i2.w<0.4?vec3(0.72,0.5,0.03):i2.w<0.75?vec3(0.72,0.72,0.66):vec3(0.2,0.2,0.62)):lc; vPk=mix(vPk,SNF,sk*0.45);` : 'vPk=mix(color*(0.8+0.4*i2.w),SNF,sk*smoothstep(0.3,0.8,normal.y)*0.9)*(1.0-0.3*uMok);'}`);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vPk;').replace('#include <color_fragment>', 'diffuseColor.rgb=vPk;');
    if (rast) s.fragmentShader = s.fragmentShader.replace('#include <normal_fragment_begin>', THREE.ShaderChunk.normal_fragment_begin.replace('gl_FrontFacing ? 1.0 : - 1.0', '1.0'));
  };
  m.customProgramCacheKey = () => 'pri-kolaji-' + (rast ? 1 : 0); return m;
}

export class PriKolaji {
  /** zem(x, z) = výška povrchu vrátane nástupíšť, null = krajina ešte nie je hotová */
  constructor(scene, net, land, zem) { Object.assign(this, { scene, net, land, zem }); this.M = new Map(); this.t = 0; this.stare = 0; this.R = 0; this.S = null; }
  reset() { this.M.clear(); this.rob = null; this.c0 = null; if (this.S) for (const o of this.S) o.visible = false; }
  /** dokiaľ sa kreslí, podľa kvality grafiky (trees.nearR je dosah podrobných stromov); 0 = nič */
  dosah() { const n = this.land.trees ? this.land.trees.nearR : 0; return n < 60 ? 0 : Math.min(200, 45 + n * 0.45); }
  siete() {
    const M = [material(0), material(1)]; this.mat = M;
    return DRUHY.map(([f, n, r]) => {
      let g = f(); if (r) g = g.build(); for (const k of ['i1', 'i2']) { const a = new THREE.InstancedBufferAttribute(new Float32Array(n * 4), 4); a.setUsage(THREE.DynamicDrawUsage); g.setAttribute(k, a); } g.instanceCount = 0;
      const o = new THREE.Mesh(g, M[r ? 1 : 0]); o.name = 'pri-kolaji'; o.frustumCulled = false; o.receiveShadow = true; o.visible = false; o.raycast = () => {}; this.scene.add(o); return o;
    });
  }
  update(c) {
    const R = this.dosah(); if (!R) { if (this.R && this.S) { this.R = 0; this.reset(); } return; }
    if (this.gen !== this.net.gen) { this.reset(); this.gen = this.net.gen; } if (!this.S) this.S = this.siete(); if (R !== this.R) { this.R = R; this.c0 = null; }
    const n = performance.now(); for (const m of this.mat) { m.userData.u.uD.value = R; m.userData.u.uT.value = n / 1000 % 3600; }
    if (!this.c0 || Math.hypot(c.x - this.c0.x, c.z - this.c0.z) > 9 || n - this.t > 1500) { this.vyber(c); this.t = n; }
    const t0 = performance.now(); while (performance.now() - t0 < 1.2) { // najbližšie úseky najprv, po kúskoch, aby to nezdržalo obraz
      if (!this.rob) { const q = this.rad.shift(); if (!q) break; if (!this.M.has(q.k)) continue; this.rob = { q, it: this.usek(q) }; }
      const r = this.rob.it.next(); if (r.done) { if (r.value && this.M.has(this.rob.q.k)) { this.rob.q.D = r.value; this.zmena = 1; } this.rob = null; }
    }
    if (this.zmena && (!this.rad.length || n - this.stare > 250)) { this.zmena = 0; this.stare = n; this.zloz(c); }
  }
  /** ktoré úseky trate sú v dosahu */
  vyber(c) {
    this.c0 = { x: c.x, z: c.z }; const { net, M, R } = this, V = new Set(), p = {};
    for (const s of net.around(c.x, c.z, R)) { // kľúč úseku je číslo, vo veľkej stanici ich je v dosahu niekoľko tisíc
      const E = net.edges[s[0]]; if (!E || Net.segDist(s, c.x, c.z) > R + 20) continue;
      for (let i = Math.floor(E.s[s[1] - 1] / USEK), n = Math.min(Math.ceil(E.len / USEK) - 1, Math.floor(E.s[s[1]] / USEK)); i <= n; i++) {
        const k = s[0] * 8192 + i; if (V.has(k)) continue; let q = M.get(k); if (!q) { net.at(s[0], Math.min(E.len, (i + 0.5) * USEK), p); q = { k, e: s[0], i, x: p.x, z: p.z }; }
        const d = Math.hypot(q.x - c.x, q.z - c.z); if (d > R + USEK / 2) continue; V.add(k); q.d = d; M.set(k, q);
      }
    }
    for (const k of M.keys()) if (!V.has(k)) { if (M.get(k).D) this.zmena = 1; M.delete(k); }
    this.rad = [...M.values()].filter((q) => !q.D && !(this.rob && this.rob.q === q)).sort((a, b) => a.d - b.d);
  }
  /** voľná zem pri trati: výška, alebo null; nie cesta, voda, dom, nástupište, most ani tunel; undefined = krajina ešte nie je hotová */
  volne(x, z, od) { const a = this.land.at(x, z); if (!a) return undefined; if (a[2] > 40 || a[3] > 200 || [[0.9, 0], [-0.9, 0], [0, 0.9], [0, -0.9]].some(([u, v]) => { const b = this.land.at(x + u, z + v); return b && b[2] > 60; }) || this.net.near(x, z, od + 0.1) < od || this.land.vDome(x, z, 0.5)) return null; const h = this.zem(x, z); if (h === null || h === undefined) return undefined; return h - a[0] > 0.12 ? null : a[0]; }
  /** čo je v jednom úseku koľaje; po krokoch, výsledok = zoznam [druh, x, y, z, otočenie, šírka, výška, sklon, odtieň] */
  * usek({ e, i }) {
    const { net } = this, E = net.edges[e], s0 = i * USEK, s1 = Math.min(E.len, s0 + USEK), D = DRUHY.map(() => []), p = {}, daj = (d, x, y, z, a, w, h, sk, o) => D[d].push(x, y, z, a, w, h, sk, o);
    const zle = (s) => (E.br || []).some((q) => s > q[0] - 3 && s < q[1] + 3) || (E.tu || []).some((q) => s > q[0] - 4 && s < q[1] + 4); net.at(e, (s0 + s1) / 2, p); const h0 = hash2(Math.round(p.x / 7), Math.round(p.z / 7)), km = hash2(Math.floor(p.x / 420) + 5, Math.floor(p.z / 420) + 9), hl = E.main, kus = nah(km, 3);
    // súvislé žľaby pozdĺž hlavných koľají: na jednej strane káble, na druhej odvodnenie, nie všade
    if (hl) for (const [d, sd, sanca] of [[ZLAB, kus < 0.5 ? 1 : -1, nah(km, 1) < 0.62], [ODV, kus < 0.5 ? -1 : 1, nah(km, 2) < 0.34]]) if (sanca) for (let s = Math.ceil(s0 / 2) * 2; s < s1; s += 2) {
      if (s + 1 > E.len || s < 1 || zle(s)) continue; net.at(e, s, p); const of = d === ZLAB ? 4.05 : 4.2, x = p.x - p.tz * of * sd, z = p.z + p.tx * of * sd, y = this.volne(x, z, of - 0.12); if (y === undefined) return null; if (y === null) continue;
      const a = this.land.zem(x - p.tx, z - p.tz), b = this.land.zem(x + p.tx, z + p.tz), sk = a === null || b === null ? 0 : (b - a) / 2; if (Math.abs(sk) > 0.12) continue; daj(d, x, y, z, Math.atan2(p.tx, p.tz), 1, 1, sk, nah(h0, s, 4)); yield;
    }
    // burina v trsoch, hustejšia pri kraji trávy, a kamene pri lôžku
    const n = Math.round((s1 - s0) * 11 * (this.podiel ?? 1)), par = (x, z) => 0.5 + 0.28 * Math.sin(x * 0.13 + Math.sin(z * 0.09) * 2) + 0.28 * Math.sin(z * 0.17 + Math.cos(x * 0.07) * 2.4);
    for (let j = 0; j < n; j++) {
      const s = s0 + nah(h0, j, 11) * (s1 - s0), sd = nah(h0, j, 12) < 0.5 ? 1 : -1, kam = j % 12 === 0, u = nah(h0, j, 13), of = kam ? 3.05 + u * u * 1.6 : 3.0 + u * 5; if (!(j & 7)) yield; if (zle(s)) continue; net.at(e, s, p); const x = p.x - p.tz * of * sd, z = p.z + p.tx * of * sd, hu = par(x, z); if (!kam && nah(h0, j, 14) > 0.12 + hu * 0.9) continue;
      const y = this.volne(x, z, 2.95); if (y === undefined) return null; if (y === null) continue; const q = nah(h0, j, 15), a = nah(h0, j, 16) * 6.283, o = nah(h0, j, 17), m = 0.7 + nah(h0, j, 18) * 0.8;
      if (kam) { daj(KAMENE, x, y, z, a, m, m, 0, o); continue; } if (this.land.at(x, z)[1] > 150 && q > 0.35) continue; // v tráve len miestami
      const v = q < 0.7 || hu < 0.45 ? NIZKA : q < 0.86 ? VYSOKA : KVET, blizko = of < 3.7 ? 0.7 : 1; daj(v, x, y - 0.02, z, a, m * 1.15, m * blizko, 0, v === KVET ? nah(km, 6, Math.floor(s / 60)) : o);
    }
    // odložené podvaly a koľajnice, len zriedka
    const w = nah(h0, 21); if (w < 0.075 && s1 - s0 > 12) { const d = w < 0.03 ? PODVAL : w < 0.05 ? HROMADA : KOLAJNICA, s = (s0 + s1) / 2, sd = kus < 0.5 ? -1 : 1, of = d === HROMADA ? 5.3 : 5; if (!zle(s)) { net.at(e, s, p); const x = p.x - p.tz * of * sd, z = p.z + p.tx * of * sd, L = d === KOLAJNICA ? 3.4 : 1.2, V = [-1, 0, 1].map((q) => this.volne(x + p.tx * L * q, z + p.tz * L * q, of - 0.6)); if (V.includes(undefined)) return null; if (!V.includes(null) && Math.abs(V[0] + V[2] - 2 * V[1]) < 0.12) daj(d, x, V[1], z, Math.atan2(p.tx, p.tz) + (d === PODVAL ? (nah(h0, 22) - 0.5) * 0.5 : 0), 1, 1, (V[2] - V[0]) / (2 * L), nah(h0, 23)); } }
    return D;
  }
  /** hotové úseky do sietí, najbližšie prvé */
  zloz(c) {
    const X = Math.round(c.x / 50) * 50, Z = Math.round(c.z / 50) * 50, L = [...this.M.values()].filter((q) => q.D).sort((a, b) => a.d - b.d);
    this.S.forEach((o, d) => {
      const g = o.geometry, A = g.attributes.i1, B = g.attributes.i2, a = A.array, b = B.array, max = a.length; let k = 0;
      for (const q of L) { const D = q.D[d]; for (let j = 0; j < D.length && k < max; j += 8, k += 4) { a[k] = D[j] - X; a[k + 1] = D[j + 1]; a[k + 2] = D[j + 2] - Z; a[k + 3] = D[j + 3]; b[k] = D[j + 4]; b[k + 1] = D[j + 5]; b[k + 2] = D[j + 6]; b[k + 3] = D[j + 7]; } }
      for (const q of [A, B]) { q.clearUpdateRanges(); q.addUpdateRange(0, Math.max(4, k)); q.needsUpdate = true; } o.position.set(X, 0, Z); g.instanceCount = k / 4; o.visible = k > 0;
    });
  }
}
