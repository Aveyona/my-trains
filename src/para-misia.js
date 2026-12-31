// Posledná para: v noci v depe Prievidza hráč nájde páku regulátora, zakúri v rušni 475.1, otočí ho na točni a ujde s ním inou koľajou, než na ktorej ho čaká polícia.
// Pravidlá hliadky sú v src/straznici.js (spoločné s misiou vo Vrútkach), útek v src/para-utek.js, odmenu a pokutu určuje server (includes/para-misie.php). Osi: x na východ, z na juh, 0 je stred točne, v metroch.
import * as THREE from 'three';
import { Builder } from './build.js';
import { Baterka } from './baterka.js';
import { Straznici, OBT_HLIADKY } from './straznici.js';
import { DEPA_STAVBY } from './modely/stavby/depa.js';
import { suma } from './misie.js';
import { PARA, priloz, napajaj, tlakBar } from './kotol.js';
import { ukazNavod } from './drezina-navod.js';

export const STANICA = 'Prievidza', LON = 186153648, LAT = 487743718, HODINA = 1, RUSEN = '4751';
/** tlak v baroch, s ktorým sa dá vyraziť, a voda v kotle, ktorá na to treba */
export const TLAK = 10, VODA = 0.45;
/** stojiská v rotunde: koľaj a ako ho opísať; koľajou s = dĺžka sa končí pri jame */
export const STOJISKA = [
  { e: 9593, t: 'v prvej bráne zľava, keď stojíš na točni tvárou k rotunde' }, { e: 9594, t: 'v druhej bráne zľava, keď stojíš na točni tvárou k rotunde' }, { e: 9595, t: 'v tretej bráne zľava, keď stojíš na točni tvárou k rotunde' },
  { e: 9596, t: 'vo štvrtej bráne zľava, keď stojíš na točni tvárou k rotunde' }, { e: 9597, t: 'v piatej bráne zľava, keď stojíš na točni tvárou k rotunde' },
];
/** predmety na dvore: druh, x, z, dĺžka, šírka, výška, natočenie a opis miesta páky pri ňom; o = kde pri ňom páka leží */
export const VECI = [
  { d: 'uhlie', x: -17, z: -20, l: 7, w: 4.6, v: 1.7, t: 'pri hromade uhlia severozápadne od točne, na strane odvrátenej od koľají', o: [0, -3.1] },
  { d: 'podvaly', x: -56, z: 47, l: 3.4, w: 1.5, v: 1.7, t: 'za stohom drevených podvalov, až vzadu za rotundou na juhozápade', o: [0, 1.5] },
  { d: 'sudy', x: 17, z: -8.5, l: 2.6, w: 1.8, v: 1.0, t: 'pri sudoch od oleja hneď východne od točne', o: [0.2, 1.6] },
  { d: 'bubon', x: -52, z: -26, l: 2.0, w: 1.4, v: 1.8, t: 'za veľkým dreveným bubnom na kábel, ďaleko na severozápade dvora', o: [0, -1.5] },
  { d: 'kolesa', x: -37, z: -21, l: 4.2, w: 2.0, v: 1.0, t: 'pri starých železničných kolesách na severnom dvore', o: [0, -1.7] },
  { d: 'budka', x: -5, z: -23, l: 2.6, w: 2.6, v: 2.7, t: 'za plechovou búdkou výhybkára severne od točne', o: [0, -2.0] },
  { d: 'debny', x: -33, z: -35, l: 3.2, w: 1.4, v: 1.7, t: 'za debnami s náradím medzi budovami na severe', o: [0, -1.5] },
  { d: 'debny', x: 12.5, z: 41, l: 3.2, w: 1.4, v: 1.7, t: 'za debnami na južnom konci dvora, medzi koľajami', o: [0, 1.5] },
];
/** kade chodia strážnici: [x, z, koľko stojí, smer pohľadu dx, dz]; prvých n podľa obtiažnosti */
export const TRASY = [
  [[14, 14, 3, -1, 0.3], [18, -8, 3, -1, 0], [6, -17, 4, -1, 1]],
  [[-6, 22, 3, -1, 0], [16, 28, 4, 0.3, 1], [28, 14, 3, 0, -1]],
  [[-17, -14, 4, 0, 1], [-40, -14, 3, 0, 1], [-28, -27, 3, 1, 0]],
  [[28, -18, 3, -1, 0], [38, 0, 4, -1, 0], [30, 14, 3, -1, 0]],
  [[-11, -16, 3, 0, -1], [-30, -26, 3, -1, 0], [-48, -18, 3, 0, 1]],
  [[4, 36, 4, 0, 1], [20, 44, 3, 1, 0], [30, 30, 3, -1, -1]],
  [[-67, -8, 4, 0, 1], [-68, 20, 3, 0, 1], [-60, 44, 4, 1, 0]],
  [[40, -10, 4, -1, 0], [22, -30, 4, -1, 0]],
];
export const POCET = { lahka: 4, normalna: 6, narocna: 8 };
/** začiatok pri plote na juhovýchode za skladom, tvárou k depu */
export const ZAC = [33, 52];
const CUDZIE = ['720', '751', '770'], HLAS = { stoj: ['Stoj! Polícia!', 'Stáť! Vidím ťa!'], videli: ['Je tam niekto?', 'Hej, kto je tam?'], poculi: ['Počul si to?', 'Čo to bolo?'], stratil: ['Kam zmizol?', 'Niekde tu musí byť.'], nic: ['Asi mačka.', 'Nič tu nie je, ideme ďalej.'] };
const FARBY = [[1, 0.93, 0.7, 0.2], [1, 0.62, 0.2, 0.3], [1, 0.16, 0.1, 0.36]], UH = 9, KR = 5, nah = (l) => l[Math.random() * l.length | 0], v3 = new THREE.Vector3();
const pretina = (ax, az, bx, bz, [cx, cz, dx, dz]) => { const o = (px, pz, qx, qz, rx, rz) => (qx - px) * (rz - pz) - (qz - pz) * (rx - px); return o(ax, az, bx, bz, cx, cz) * o(ax, az, bx, bz, dx, dz) < 0 && o(cx, cz, dx, dz, ax, az) * o(cx, cz, dx, dz, bx, bz) < 0; };

export class ParaMisia {
  static VECI = VECI; static TRASY = TRASY; // pre skúšku
  /** h = rovnaké ako pri DrezinaMisia, navyše rusenG(id) = model odstaveného rušňa, tocne = obsluha točne */
  constructor(h) { this.h = h; this.on = 0; this.C = []; this.va = Math.random() * 40 | 0; }
  get cfg() { const c = this.h.cfg(); return (c && c.para) || null; }
  get cena() { const c = this.cfg, [, n] = this.h.obt(); return c ? Math.round(c.eur * n) : 0; }
  svet(x, z) { const { net } = this.h; return [net.X(LON) + x, net.Z(LAT) + z]; }
  miestne(x, z) { const { net } = this.h; return [x - net.X(LON), z - net.Z(LAT)]; }
  uhol([x, z]) { return Math.atan2(-x, -z); }
  hodina() { return this.on ? HODINA : null; }

  // ---------------------------------------------------------------- začiatok a koniec
  async start() {
    if (this.on || this.bezi) return; this.bezi = 1; const { toast, esc } = this.h; try {
      const ob = this.h.obt()[0]; await this.h.api({ akcia: 'parazac', ...(ob ? { obt: ob } : {}) }); this.va++; this.M = STOJISKA[this.va * 3 % STOJISKA.length]; this.V = VECI[this.va * 5 % VECI.length];
      await this.h.postav(() => { const E = this.h.net.edges[this.M.e]; return E && E.x ? { P: [[this.M.e, 1]], e: this.M.e, s: E.len - 19, d: 1 } : null; }, () => [...this.svet(...ZAC), this.uhol([-1, -0.7])], HODINA);
      this.priprav(); Object.assign(this, { on: 1, krk: 1, paka: 0, cas: 0, tP: 0, dym: 0, konc: 0, praca: null, ox: undefined, bol: 0, pos: null }); Object.assign(PARA, { tlak: 1.5, ohen: 0.12, voda: 0.3, uhlie: 1, nadrz: 1, prik: 0, nap: 0, rucne: 1, ticho: 1 });
      if (!(this.cfg && this.cfg.u)) this.navod();
      this.h.radio('Rušňovodič Karol', `Volám sa Karol a na Šľachtičnej som jazdil dvadsať rokov. Ráno ju odpoja a navždy z nej spravia kotol na kúrenie. Páku regulátora som im schoval ${this.V.t}. Rušeň stojí ${this.M.t}. Zachráň ju, prosím.`);
    } catch (e) { this.uprac(); toast(esc(e.message), 'bad'); this.h.koniec(); } finally { this.bezi = 0; }
  }
  zrus() { this.uprac(); this.h.koniec(); }
  async odznova() { if (this.bezi) return; if (this.on) this.zrus(); await new Promise((q) => setTimeout(q, 300)); return this.start(); }
  uprac() {
    this.nav = null; for (const c of this.C) { c.bat.zahod(); c.zahod(); } this.C = []; for (const o of this.cu || []) this.h.scene.remove(o); this.cu = [];
    if (this.g) { this.h.scene.remove(this.g); this.g.traverse((o) => { if (o.geometry) o.geometry.dispose(); if (o.material) { if (o.material.map) o.material.map.dispose(); o.material.dispose(); } }); this.g = null; } if (this.on) Object.assign(PARA, { rucne: 0, ticho: 0 }); this.on = 0; this.steny = []; if (this.h.volby.je('para')) this.h.volby.ukaz('para', null);
  }

  // ---------------------------------------------------------------- scéna
  priprav() {
    this.uprac(); const { scene, ces, net } = this.h, g = (this.g = new THREE.Group()), b = new Builder(), y0 = (this.y0 = net.yNear(...this.svet(20, 0), 60) ?? 0), zem = (x, z) => ces.zem(...this.svet(x, z), y0);
    for (const q of VECI) this.vec(b, q, zem(q.x, q.z)); const m = new THREE.Mesh(b.build(), new THREE.MeshLambertMaterial({ vertexColors: true })); m.castShadow = m.receiveShadow = true; m.frustumCulled = false; g.add(m); scene.add(g); this.stenyHal();
    // páka regulátora: oceľová tyč s červenou rukoväťou, ktorá sa v tme len slabo leskne
    { const q = this.V, [ox, oz] = q.o, x = q.x + ox, z = q.z + oz, y = zem(x, z) + 0.08, [X, Z] = this.svet(x, z), p = new Builder(); p.rod([X - 0.4, y, Z], [X + 0.25, y, Z], 0.022, 0xc4c8ca, 10).rod([X + 0.25, y, Z], [X + 0.5, y, Z], 0.035, 0xd8322a, 12).rod([X - 0.4, y - 0.04, Z], [X - 0.4, y + 0.04, Z], 0.06, 0xaeb2b4, 12); this.pk = new THREE.Mesh(p.build(), new THREE.MeshLambertMaterial({ vertexColors: true, emissive: 0x4a4038 })); this.pk.frustumCulled = false; g.add(this.pk); this.kp = [X, Z]; }
    // v ostatných stojiskách stoja odstavené naftové rušne
    this.cu = []; this.cuP = []; const I = STOJISKA.filter((q) => q !== this.M); (this.h.touch ? CUDZIE.slice(0, 1) : CUDZIE).forEach((id, i) => { const S = I[(i + this.va) % I.length], E = net.edges[S.e]; let r; try { r = this.h.rusenG(id); } catch (e) { console.warn(e); return; } const a = net.at(S.e, E.len - 20 - r.l, {}); a.y = net.y(S.e, E.len - 20 - r.l); r.O.position.set(a.x, a.y, a.z); r.O.rotation.y = Math.atan2(-a.tx, -a.tz); scene.add(r.O); this.cu.push(r.O); this.cuP.push([a.x, a.z, a.tx, a.tz, r.l]); });
    // hliadka
    const [ob] = this.h.obt(), O = { ...(OBT_HLIADKY[ob] || OBT_HLIADKY.normalna), n: POCET[ob] || POCET.normalna };
    this.S = new Straznici({ obt: O, trasy: TRASY.map((R) => R.map(([x, z, t, dx, dz]) => { const [X, Z] = this.svet(x, z); return { x: X, z: Z, t, a: this.uhol([dx, dz]) }; })), zakryte: (...a) => this.zakryte(...a), volne: (x, z) => this.volne(x, z, 0.35) });
    this.C = this.S.L.map(() => { const c = this.h.zasah.uniforma(this.h.policia, {}); this.h.zasah.L.splice(this.h.zasah.L.indexOf(c), 1); c.g.visible = true; c.y = y0; c.bat = new Baterka(scene, ces); const n = (UH + 1) * (KR + 1), G = new THREE.BufferGeometry(), J = []; for (let i = 0; i < UH; i++) for (let j = 0; j < KR; j++) { const a = i * (KR + 1) + j; J.push(a, a + KR + 1, a + 1, a + 1, a + KR + 1, a + KR + 2); } G.setIndex(J); G.setAttribute('position', new THREE.BufferAttribute(new Float32Array(n * 3), 3)); G.setAttribute('color', new THREE.BufferAttribute(new Float32Array(n * 3), 3)); c.luc = new THREE.Mesh(G, new THREE.MeshBasicMaterial({ vertexColors: true, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, fog: false, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 })); c.luc.frustumCulled = false; c.luc.renderOrder = 3; g.add(c.luc); return c; });
  }
  /** predmet na dvore */
  vec(b, q, y) {
    const [X, Z] = this.svet(q.x, q.z), box = (x, h, z, w, v, d, c) => b.box(X + x, y + h, Z + z, w, v, d, c), rnd = (i) => ((i * 7919) % 97) / 97;
    if (q.d === 'uhlie') for (let i = 0; i < 150; i++) { const a = i * 2.4, r = Math.sqrt(rnd(i + 3)), x = Math.cos(a) * r * q.l / 2, z = Math.sin(a) * r * q.w / 2, v = q.v * (1 - r * 0.9), s = 0.5 + rnd(i * 3) * 0.5; b.box(X + x, y + v / 2, Z + z, s, v + 0.2, s, [0x141416, 0x1c1c1f, 0x232326][i % 3], a); }
    else if (q.d === 'podvaly') for (let r = 0; r < 7; r++) for (let i = 0; i < 4; i++) { if (r % 2) box((i - 1.5) * q.l * 0.25, 0.12 + r * 0.24, 0, 0.25, 0.21, q.w, 0x4a3a2c); else box(0, 0.12 + r * 0.24, (i - 1.5) * q.w * 0.25, q.l, 0.21, 0.25, [0x54422f, 0x413327][i % 2]); }
    else if (q.d === 'sudy') for (const [x, z, c] of [[-0.8, -0.4, 0x2f5f8f], [0, -0.5, 0x7a2f27], [0.8, -0.35, 0x6d6f3a], [-0.4, 0.4, 0x2f5f8f], [0.45, 0.45, 0x55595c]]) { b.rod([X + x, y, Z + z], [X + x, y + 0.88, Z + z], 0.3, c, 16); for (const h of [0.3, 0.6]) b.rod([X + x, y + h - 0.015, Z + z], [X + x, y + h + 0.015, Z + z], 0.315, c, 16); }
    else if (q.d === 'bubon') { for (const s of [-0.6, 0.6]) b.rod([X + s - 0.05, y + 0.9, Z], [X + s + 0.05, y + 0.9, Z], 0.9, 0x8a6c47, 24); b.rod([X - 0.55, y + 0.9, Z], [X + 0.55, y + 0.9, Z], 0.55, 0x1f1f22, 20); }
    else if (q.d === 'kolesa') for (const o of [-1.4, 0, 1.4]) { for (const s of [-0.75, 0.75]) b.rod([X + o - 0.06, y + 0.48, Z + s], [X + o + 0.06, y + 0.48, Z + s], 0.02, 0x555, 6); for (const s of [-0.75, 0.75]) b.rod([X + o, y + 0.48, Z + s - 0.06], [X + o, y + 0.48, Z + s + 0.06], 0.48, 0x6b4a38, 22); b.rod([X + o, y + 0.48, Z - 0.9], [X + o, y + 0.48, Z + 0.9], 0.08, 0x5d5048, 10); }
    else if (q.d === 'budka') { box(0, 1.2, 0, q.l, 2.4, q.w, 0x6d7f74); box(0, 2.46, 0, q.l + 0.4, 0.12, q.w + 0.4, 0x4a4d50); box(-q.l / 2 - 0.02, 1.02, 0.3, 0.04, 1.95, 0.85, 0x4d5a52); box(0, 1.55, -q.w / 2 - 0.02, 0.9, 0.7, 0.04, 0x2a3238); }
    else { for (const s of [-1, 1]) for (let i = 0; i < 2; i++) box(s * q.l * 0.25, 0.4 + i * 0.8, 0, q.l * 0.47, 0.76, q.w * 0.92, i ? 0x8a6c47 : 0x7c603f); for (const s of [-1, 0, 1]) box(s * q.l * 0.46, q.v / 2, 0, 0.07, q.v, q.w * 0.98, 0x5d4630); }
  }
  /** steny rotundy bez brán: úseky [x0, z0, x1, z1] vo svete */
  stenyHal() {
    const { net } = this.h, S = (this.steny = []); for (const m of DEPA_STAVBY) { if (m.stanica !== STANICA || m.druh !== 'depo') continue; if (!m.geo && !m.priprav(net)) continue; const { O, G } = m.geo, [ux, uz] = m.os, X0 = net.X(m.p[0]), Z0 = net.Z(m.p[1]), W = ([u, v]) => [X0 + u * ux - v * uz, Z0 + u * uz + v * ux];
      O.forEach((a, j) => { const c = O[(j + 1) % O.length], L = Math.hypot(c[0] - a[0], c[1] - a[1]); if (L < 0.2) return; const bod = (s) => W([a[0] + (c[0] - a[0]) * s / L, a[1] + (c[1] - a[1]) * s / L]); let s = 0; for (const [k, w] of [...G[j]].sort((p, q) => p[0] - q[0]).concat([[L, 0]])) { if (k - w > s + 0.05) S.push([...bod(s), ...bod(Math.min(L, k - w))]); s = Math.max(s, k + w); } }); }
  }

  // ---------------------------------------------------------------- prekážky
  vKryte(x, z, r = 0) { const [a, b] = this.miestne(x, z); return VECI.some((q) => Math.abs(a - q.x) < q.l / 2 + r && Math.abs(b - q.z) < q.w / 2 + r); }
  dom(x, z, r) { const p = this.h.peso(); return this.h.land.vDome(x, z, r, (b) => p.otvorena(b)); }
  uSteny(x, z, r) { return this.steny.some(([a, b, c, d]) => { const dx = c - a, dz = d - b, t = Math.max(0, Math.min(1, ((x - a) * dx + (z - b) * dz) / (dx * dx + dz * dz || 1e-9))); return Math.hypot(a + dx * t - x, b + dz * t - z) < r; }); }
  vozidlo(x, z, r = 0) { for (const [a, b, tx, tz, l] of this.cuP || []) { const dx = x - a, dz = z - b; if (Math.abs(dx * tx + dz * tz) < l + r && Math.abs(dx * tz - dz * tx) < 1.45 + r) return true; } for (const q of this.voz || []) { const p = q.G.worldToLocal(v3.set(x, q.G.position.y, z)); if (Math.abs(p.x) < 1.5 + r && Math.abs(p.z) < q.L + r) return true; } return false; }
  volne(x, z, r) { const [a, b] = this.miestne(x, z); return Math.hypot(a, b) > 13.4 + r && !this.vKryte(x, z, r) && !this.uSteny(x, z, r) && !this.vozidlo(x, z, r) && !this.dom(x, z, r); }
  /** steny predmetov a cudzích rušňov pre chôdzu hráča */
  ploty() {
    if (!this.on) return []; if (this.P && this.Pk === this.g) return this.P; this.Pk = this.g; const R4 = (R) => R.map((p, i) => [...p, ...R[(i + 1) % 4]]);
    return (this.P = [...VECI.flatMap((q) => { const a = q.l / 2 + 0.2, b = q.w / 2 + 0.2; return R4([[-a, -b], [a, -b], [a, b], [-a, b]].map(([p, k]) => this.svet(q.x + p, q.z + k))); }), ...this.cuP.flatMap(([x, z, tx, tz, l]) => R4([[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([p, k]) => [x + tx * p * (l + 0.2) - tz * k * 1.75, z + tz * p * (l + 0.2) + tx * k * 1.75])))]);
  }
  zakryte(x0, z0, x1, z1) { if (this.steny.some((s) => pretina(x0, z0, x1, z1, s))) return true; const l = Math.hypot(x1 - x0, z1 - z0), n = Math.ceil(l / 0.6); for (let i = 1; i < n; i++) { const x = x0 + (x1 - x0) * i / n, z = z0 + (z1 - z0) * i / n; if (this.vKryte(x, z) || this.vozidlo(x, z) || this.dom(x, z, 0.02)) return true; } return false; }

  // ---------------------------------------------------------------- priebeh
  /** je rušeň celý preč z haly aj z točne? */
  get vonku() { const L = this.h.loko, [x, z] = this.miestne(L.x, L.z); return Math.hypot(x, z) > 45 && x > 0; }
  krok(dt, T) {
    if (!this.on) return; const { S } = this.h, p = this.h.peso(), L = this.h.loko; if (!S.run || S.online || S.sleduj || S.havaria) return this.zrus(); if (!(dt > 0)) return; this.cas += dt;
    if ((this.tV = (this.tV || 0) - dt) <= 0) { this.tV = 0.5; const x = p.x, z = p.z; if (!p.on) { p.x = L.x; p.z = L.z; } this.voz = p.vozidla(70); p.x = x; p.z = z; }
    if (this.konc || this.citaNavod()) return this.kresli(dt, T);
    // na rušeň sa dá vyliezť len pri ňom a s pákou
    if (p.on) { this.pos = [p.x, p.z, p.y, this.h.look.yaw]; this.bol = 1; } else if (this.bol) { this.bol = 0; if (!this.paka || !this.priRusni(this.pos[0], this.pos[1])) { p.obnov(...this.pos); p.drzY = 0; this.bol = 1; this.h.toast(this.paka ? 'Rušeň je ďaleko, musíš k nemu prísť pešo.' : 'Bez páky regulátora s rušňom nepohneš. Najprv ju nájdi.', 'bad'); } else if (this.krk < 3) { this.krk = 3; this.h.toast('Si na rušni. Vnútri ťa hliadka nevidí, ale dym áno.'); } }
    const na = !p.on; if (na && this.krk < 4) { Object.assign(S, { power: 0, tract: 0, brake: 10, v: 0 }); if (S.sit < 0) S.sit = 0; } if (this.krk >= 3 && this.krk < 5) this.kuri(dt);
    const hl = this.S.L.some((s) => s.st === 'nahana' || (s.st === 'hlada' && Math.hypot(s.x - L.x, s.z - L.z) < 26)), rych = this.ox === undefined ? 0 : Math.hypot(p.x - this.ox, p.z - this.oz) / dt; this.ox = p.x; this.oz = p.z; const kb = na ? this.budka() : null;
    const h = na ? (hl && Math.abs(S.v) < 1.5 ? { x: kb[0], z: kb[1], y: L.y, ide: false, bezi: false } : { x: 1e7, z: 1e7, y: 0, ide: false, bezi: false }) : { x: p.x, z: p.z, y: p.y, ide: rych > 0.4, bezi: rych > 2.8 }; this.vid = !na || hl;
    if (this.cas > 2 && this.S.krok(Math.min(dt, 0.1), h) === 'chyteny') return void this.chyteny(); if (this.S.nova) this.zakric(...this.S.nova);
    if (this.krk === 4 && this.vonku) this.zistili(); if (this.U && this.krk === 5) { const r = this.U.krok(dt, T); if (r === 'chyteny') return void this.chyteny(1); if (r === 'usiel') return void this.hotovo(); }
    this.kresli(dt, T); if ((this.tP -= dt) <= 0) { this.tP = 0.15; this.panel(); }
  }
  /** kde na zemi vedľa rušňa je búdka */
  budka() { const L = this.h.loko, S = this.h.S, k = -(S.flip || 1) * 2; void k; const G = this.h.telo(), q = G.localToWorld(v3.set(0, 0, 2)); return [q.x || L.x, q.z || L.z]; }
  priRusni(x, z) { const G = this.h.telo(), q = G.worldToLocal(v3.set(x, G.position.y, z)); return Math.abs(q.x) < 5 && Math.abs(q.z - 2) < 7; }
  /** oheň, voda, tlak a dym; na studenom kotle sa všetko deje rýchlejšie než v skutočnosti */
  kuri(dt) {
    const P = PARA; if (P.tlak < TLAK * 13 / 16 + 1) P.tlak += dt * Math.max(0, P.ohen - 0.2) * 0.085 * (P.voda > 0.2 ? 1 : 0.3); this.dym = Math.max(0, Math.min(1, this.dym + dt * (P.prik > 0 ? 0.1 : -0.032)));
    if (this.dym > 0.72 && !(this.tD > 0)) { const L = this.h.loko, k = this.S.L.filter((s) => s.st === 'hliadka' || s.st === 'pozor').sort((a, b) => Math.hypot(a.x - L.x, a.z - L.z) - Math.hypot(b.x - L.x, b.z - L.z))[0]; this.tD = 24; if (k) { const [a, b] = this.miestne(L.x, L.z), r = Math.hypot(a, b) || 1; [k.ex, k.ez] = this.svet(a / r * 15.5, b / r * 15.5); Object.assign(k, { st: 'hlada', t: 16, pod: 0.45, obch: 0 }); this.h.toast('<b>Policajt:</b> Odkiaľ ide ten dym? Idem sa pozrieť.', 'bad'); } } this.tD = Math.max(0, (this.tD || 0) - dt);
  }
  zakric(s, co) { const t = nah(HLAS[co]); if (co === 'stoj') { this.h.snd.beep(520, 0.12); this.h.toast(`<b>${t}</b> Utekaj z dohľadu, za roh alebo za debny.`, 'bad'); } else if (performance.now() - (this.tH || 0) > 6000) { this.tH = performance.now(); this.h.toast(`<b>Policajt:</b> ${t}`); } }
  zistili() { this.krk = 5; if (this.h.utek) this.U = this.h.utek(this); }
  panel() {
    const p = this.h.peso(), { volby, touch } = this.h, P = PARA, na = !p.on, K = [], st = this.S.stav, bar = tlakBar(), de = (x) => x.toFixed(1).replace('.', ','); let t, n = this.krk;
    if (this.krk === 1) { const pri = Math.hypot(p.x - this.kp[0], p.z - this.kp[1]) < 1.9; t = pri ? 'Páka leží pri tebe. Stlač Vziať páku.' : `Nájdi páku regulátora. Karol ju schoval ${this.V.t}. Choď krokom${touch ? '' : ' (W)'}, beh je počuť, a vyhýbaj sa svetlu bateriek.`; if (pri) K.push(['Vziať páku', () => { if (this.paka) return; this.paka = 1; this.krk = 2; this.pk.visible = false; this.h.snd.beep(990, 0.12); this.h.toast('Páku regulátora máš.'); this.tP = 0; }]); }
    else if (this.krk === 2) { const pri = this.priRusni(p.x, p.z); t = pri ? 'Toto je Šľachtičná. Stlač Vyliezť na rušeň.' : `Nájdi rušeň. Stojí ${this.M.t}. Je čierny s červenými kolesami, ostatné rušne sú naftové.`; if (pri) K.push(['Vyliezť na rušeň', () => p.spat('')]); }
    else if (this.krk === 3 && !na) { t = `Schovaj sa v tme, kým hliadka odíde, potom sa vráť na rušeň. Tlak je ${de(bar)} baru.`; if (this.priRusni(p.x, p.z)) K.push(['Vyliezť na rušeň', () => p.spat('')]); }
    else if (this.krk === 3) {
      const hot = bar >= TLAK && P.voda >= VODA; t = hot ? 'Rušeň má paru. Nasaď páku regulátora a priprav sa na odchod.' : st === 'hlada' ? 'Hliadka sa ide pozrieť na dym. Neprikladaj, zoskoč a schovaj sa ďalej od rušňa.' : P.voda < VODA ? 'V kotle je málo vody. Pusti vodu a popri tom udržuj oheň.' : P.ohen < 0.45 ? `Prilož uhlie. Treba tlak aspoň ${TLAK} barov.` : 'Oheň horí, čakaj na tlak. Kým stúpa dym, ďalšie uhlie neprikladaj.';
      if (hot) K.push(['Nasadiť páku', () => { this.krk = 4; this.h.brzdi(); this.h.snd.beep(880, 0.08); this.tP = 0; }]); K.push([P.prik > 0 ? 'Prikladáš…' : 'Priložiť uhlie', () => { const q = priloz(); if (q) this.h.toast(q); this.tP = 0; }, hot]); K.push([P.nap > 0 ? 'Zastaviť vodu' : 'Pustiť vodu', () => { const q = napajaj(); if (q) this.h.toast(q); this.tP = 0; }, 1]); K.push(['Zoskočiť', () => p.von(), 1]);
    } else if (this.krk === 4) t = !na ? 'Vráť sa na rušeň.' : this.naMoste() ? 'Stoj v strede točne. V paneli točne vyber jednu z koľají, ktoré vedú k stanici, a otoč na ňu rušeň.' : this.zaTocnou() ? 'Odíď z depa smerom k stanici.' : 'Povoľ brzdu, pridaj trochu pary a pomaly zájdi na točňu. Zastav v jej strede.';
    else if (this.krk === 5) t = this.U ? this.U.text() : 'Odíď z Prievidze.'; if (this.krk === 4 && !na && this.priRusni(p.x, p.z)) K.push(['Vyliezť na rušeň', () => p.spat('')]);
    K.push(['Návod', () => this.navod(), 1]); const pd = Math.round(this.S.podozrenie * 20) * 5, S = { pokoj: ['', 'Hliadka o tebe nevie'], pozor: ['poz', 'Hliadka spozornela'], hlada: ['poz', 'Hliadka hľadá'], nahana: ['zle', 'Hliadka ťa naháňa, utekaj!'] }[st], cara = (k, w, x) => `<span class="dr-p ${k}"><i style="width:${Math.round(w)}%"></i></span><small>${x}</small>`;
    const kot = this.krk === 3 ? cara('', Math.min(100, bar / TLAK * 100), `Tlak ${de(bar)} z ${TLAK} barov`) + cara(P.voda < VODA ? 'poz' : '', P.voda * 100, `Voda ${Math.round(P.voda * 100)} %, treba ${VODA * 100} %`) + cara(this.dym > 0.72 ? 'zle' : this.dym > 0.45 ? 'poz' : '', this.dym * 100, this.dym > 0.72 ? 'Dym je vidieť' : 'Dym') : '';
    volby.ukaz('para', { nadpis: 'Posledná para', pod: `krok ${n} z 5`, text: `<b>Teraz:</b> ${t}${kot}${this.krk < 5 ? cara(S[0], st === 'nahana' ? 100 : pd, S[1]) : ''}`, volby: K.map(([a, f, v]) => ({ t: a, main: !v, f })) });
  }
  naMoste() { const L = this.h.loko, [x, z] = this.miestne(L.x, L.z); return Math.hypot(x, z) < 6; }
  zaTocnou() { const L = this.h.loko, [x, z] = this.miestne(L.x, L.z); return x + -z > 8 && Math.hypot(x, z) >= 6; }
  navod() { const K = this.h.karta(), p = this.h.peso(), c = this.cfg; this.nav = p.on ? [p.x, p.z] : [0, 0]; ukazNavod(K, 'Ako zachrániť Šľachtičnú', this.kroky((c && c.pokuta) || 500)); this.navK = K.parentNode; }
  kroky(pokuta) {
    return [['Nájdi páku regulátora.', `Karol ju schoval ${this.V.t}. Na mape ju neuvidíš.`], ['Nájdi rušeň.', `Stojí ${this.M.t}. Vyliezť naň môžeš až s pákou.`], ['Zakúr.', `Prikladaj uhlie, doplň vodu a počkaj na ${TLAK} barov. Každé priloženie robí dym. Keď je ho veľa, hliadka sa príde pozrieť, vtedy zoskoč a schovaj sa.`],
      ['Otoč rušeň na točni.', 'Zájdi pomaly do stredu točne a otoč ju na koľaj k stanici.'], ['Ujdi.', 'Polícia zistí, že rušeň zmizol. Prehoď výhybku a ujdi iným smerom, než kde ťa čakajú.'], ['Keď ťa chytia,', `misia sa skončí a zaplatíš pokutu ${suma(pokuta)}.`]];
  }
  citaNavod() { if (!this.nav) return false; if (this.navK.hidden) { this.nav = null; return false; } const p = this.h.peso(); if (p.on) { p.x = this.nav[0]; p.z = this.nav[1]; } this.h.S.v = 0; return true; }
  /** chytený hráč: pokuta a koniec misie, bez násilia */
  async chyteny(cesta = 0) {
    this.konc = 1; this.h.snd.beep(300, 0.4); this.h.S.v = 0; let r = null; try { r = await this.h.api({ akcia: 'parachyt' }); } catch (e) { /* pokuta sa bez spojenia nestrhne */ } if (!this.on) return; if (r && r.profil) this.h.profil(r.profil); this.karta('Chytili ťa', `${cesta ? 'Polícia zastavila rušeň na trati' : 'Hliadka ťa našla v depe'} a Šľachtičná ide späť do rotundy.${r && r.eur ? ` Pokuta je <b>${suma(r.eur)}</b>.` : ''} Karol verí, že to skúsiš znova.`, '', 1);
  }
  async hotovo() {
    this.konc = 1; this.h.volby.ukaz('para', null); this.h.snd.beep(990, 0.25); let r = null, ch = ''; for (let i = 0; i < 4 && !r; i++) { if (i) await new Promise((z) => setTimeout(z, 2500)); try { r = await this.h.api({ akcia: 'parautek' }); } catch (e) { ch = e.message; } } if (!this.on) return;
    if (r) this.h.hotovo(r); this.karta('Šľachtičná je zachránená', r ? `Karol ti ďakuje. Rušeň, ktorý mal navždy len kúriť v depe, zase jazdí.${r.dar ? ' <b>475.1 je odteraz tvoja</b>, nájdeš ju v depe.' : ''}` : `Odmenu sa nepodarilo pripísať: ${this.h.esc(ch)}`, r ? `<div class="odm"><b>${r.eur ? '+' + suma(r.eur) : 'Dnes už bez odmeny'}</b>${r.xp ? `<b>+${r.xp} XP</b>` : ''}</div>` : '', 0);
  }
  karta(n, t, o, znova) { const K = this.h.karta(); K.innerHTML = `<h2>${n}</h2><p>${t}</p>${o}<div class="row">${znova ? '<button class="main" data-d="znova">Skúsiť znova</button>' : ''}<button${znova ? '' : ' class="main"'} data-d="menu">Do menu</button></div>`; K.querySelectorAll('[data-d]').forEach((b) => { b.onclick = () => { K.parentNode.hidden = true; if (b.dataset.d === 'znova') this.odznova(); else this.zrus(); }; }); }

  // ---------------------------------------------------------------- kreslenie
  kresli(dt, T) {
    const { ces } = this.h; this.S.L.forEach((s, i) => { const c = this.C[i], g = c.g; c.x = s.x; c.z = s.z; c.a = s.a; c.y += (ces.zem(s.x, s.z, c.y) - c.y) * Math.min(1, dt * 9); c.w += ((s.v ? 1 : 0) - c.w) * Math.min(1, dt * 8); c.kr += dt * s.v * 3.4; c.akt = 'volny'; s.y = c.y; g.visible = true; c.kresli(g, c.x, c.y, c.z, c.a, 'volny', T); c.bat.krok(c, null, 0, 1); });
    const n = (this.kn = ((this.kn || 0) + 1) % this.C.length); this.luc(this.S.L[n], this.C[n]);
  }
  luc(s, c) {
    const { ces } = this.h, O = this.S.k, P = c.luc.geometry.attributes.position, F = c.luc.geometry.attributes.color, f = FARBY[s.st === 'nahana' ? 2 : s.st === 'hliadka' && s.pod < 0.25 ? 0 : 1]; let k = 0;
    for (let i = 0; i <= UH; i++) { const a = s.a + (i / UH - 0.5) * 2 * O.uhol, sx = -Math.sin(a), sz = -Math.cos(a), kr = Math.abs(i / UH - 0.5) * 2; let D0 = O.vidi; for (let d = 1.5; d < O.vidi; d += 0.9) { const x = s.x + sx * d, z = s.z + sz * d; if (this.vKryte(x, z) || this.uSteny(x, z, 0.5) || this.vozidlo(x, z) || this.dom(x, z, 0.02)) { D0 = d; break; } }
      for (let j = 0; j <= KR; j++, k++) { const d = 0.6 + (D0 - 0.6) * j / KR, x = s.x + sx * d, z = s.z + sz * d, u = (1 - 0.8 * d / O.vidi) * (1 - kr * kr) * f[3]; P.setXYZ(k, x, ces.zem(x, z, c.y) + 0.09, z); F.setXYZ(k, f[0] * u, f[1] * u, f[2] * u); } }
    P.needsUpdate = F.needsUpdate = true;
  }
}
