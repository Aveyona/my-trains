// Ovce a kone v ohradách, diviaky, zajace, vtáky na poliach a v staniciach, psy s chodcami a mačky pri domoch.
// Kravy a srnky má na starosti zvierata.js. Kde sú a čo robia, vychádza z miesta na mape a zo spoločného času (plan-aut.js), takže ich všetci hráči vidia rovnako a serverom sa nič neposiela.
// Miestne je len vyplašenie: zver ujde pred vlakom alebo človekom a vtáky vzlietnu.
import * as THREE from 'three';
import { Zver, CAS } from './zver-model.js';
import { nah, cislo, miesto, zRetazca } from './plan-aut.js';
import { dvor as dvorZv, stavba, hrad, krmidlo, pes as pesZaVlakom } from './domace.js';

const DLON = 0.0033, DLAT = 0.0022, VIDNO = 460, SLOT = 1200; // štvorec mapy asi 240 m; dokiaľ ich vidno; ako dlho je zver na jednom mieste (s)
const f3 = (h) => { const c = new THREE.Color(h); return [c.r, c.g, c.b]; }, F = (a) => a.map((q) => q.map(f3));
export const FARBY = {
  ovca: F([[0xe6dfcc, 0x2a2420], [0xe0d8c4, 0xd8cfba], [0xeae4d4, 0x3a312a], [0xd9d0ba, 0xcfc4ac]]), kon: F([[0x6b3a1e, 0x1a1310], [0x8a4a22, 0x8a4a22], [0x2a1f1a, 0x15110f], [0xb9b2a6, 0x8f8a82], [0xb98a52, 0xe8dcc0]]),
  diviak: F([[0x3a322b, 0x1c1714], [0x463c33, 0x221c18]]), zajac: F([[0x8a6c4a, 0x8a6c4a], [0x7a6248, 0x7a6248]]), pes: F([[0x9a6a38, 0xf0e8da], [0x1c1917, 0xe9e2d4], [0xc9a870, 0xc9a870], [0x6b5138, 0x2a211a], [0xe6ded0, 0x3a2c20]]), macka: F([[0x6a645c, 0xf0ece4], [0x1a1816, 0x1a1816], [0xb8743a, 0xf3ead8], [0xe8e2d6, 0x3c352f]]),
  holub: F([[0x8d95a0, 0x4a5a66], [0x7d8792, 0x3c4e5a], [0xb7bcc2, 0x7a8088], [0x5a6068, 0x343c44]]), havran: F([[0x17181c, 0x17181c]]), bocian: F([[0xf2efe8, 0xf2efe8]]),
  kacka: F([[0xa8a49c, 0x1f5a34], [0x8a6a4a, 0x7a5c40]]), labut: F([[0xf4f3ef, 0xf4f3ef]]), hus: F([[0xf2f0ea, 0xf2f0ea], [0xf2f0ea, 0xf2f0ea], [0xa8a096, 0x8a8278]]), sliepka: F([[0x9a4a22, 0x9a4a22], [0xeae4d6, 0xeae4d6], [0x2a2320, 0x2a2320], [0xc48a48, 0xc48a48]]), kohut: F([[0x7a2f1a, 0xc87a28], [0x3a2018, 0xb85a20]]), liska: F([[0xb0582a, 0xf0e4d4], [0x9c4c24, 0xe8dcca]]),
  volavka: F([[0x9aa4ae, 0xeef0f0], [0x8d98a4, 0xe6eaec]]), bobor: F([[0x5a3e28, 0x3a281a], [0x4a3220, 0x2e2016]]),
  jelen: F([[0x7a5232, 0xd8b88a], [0x6b4a30, 0xcfae80]]), vlk: F([[0x8d8478, 0x4a443c], [0x7f7468, 0x3a342e], [0x9a8c7a, 0x55493c]]), medved: F([[0x5a3a22, 0x3a2616], [0x4a2f1c, 0x2e1d12], [0x6e4a2c, 0x46301e]]) };
/** rýchlosť chôdze m/s, dĺžka kroku m, ako dlho sa zdrží na mieste s, mierka od–do, či líha */
const DR = { ovca: [0.5, 0.75, 32, 0.92, 1.06, 0.25], kon: [0.8, 1.7, 40, 0.92, 1.05, 0.04], diviak: [0.7, 0.75, 22, 0.75, 1.08, 0], zajac: [0.5, 0.4, 18, 0.95, 1.1, 0], pes: [0.6, 0.6, 30, 0.7, 1.05, 0.45], macka: [0.45, 0.36, 40, 0.95, 1.1, 0.5], holub: [0.28, 0.1, 5, 0.95, 1.05, 0], havran: [0.35, 0.16, 7, 0.95, 1.1, 0], bocian: [0.45, 0.6, 14, 0.96, 1.04, 0], volavka: [0.25, 0.45, 34, 0.95, 1.05, 0], bobor: [0.45, 0.35, 15, 0.9, 1.1, 0], kacka: [0.32, 0.16, 11, 0.92, 1.06, 0], labut: [0.3, 0.3, 24, 0.95, 1.06, 0], hus: [0.35, 0.3, 14, 0.94, 1.06, 0.15], sliepka: [0.32, 0.18, 6, 0.9, 1.08, 0], kohut: [0.35, 0.22, 11, 0.95, 1.08, 0], liska: [1.5, 0.75, 13, 0.92, 1.06, 0], jelen: [0.75, 1.3, 30, 0.96, 1.08, 0.12], vlk: [1.2, 0.95, 15, 0.92, 1.08, 0.12], medved: [0.8, 1.2, 22, 0.88, 1.15, 0.05] };
const VODNE = { kacka: 0.17, labut: 0.42, bobor: 0.2 }, OBZOB = { holub: 1, havran: 1, kacka: 1, hus: 1, sliepka: 1, kohut: 1 }; // vodné vtáky: výška tela modelu; ktoré vtáky ďobú
const hlad = (t) => { t = Math.max(0, Math.min(1, t)); return t * t * (3 - 2 * t); }, uhol = (a, b, k) => { let e = b - a; while (e > Math.PI) e -= 6.283185; while (e < -Math.PI) e += 6.283185; return a + e * k; };

export class Zverinec {
  /** h = { scene, net, world, land, plan, ces, rok(), hod() } */
  constructor(h) {
    Object.assign(this, { h, max: 90, on: true }); this.zver = new Zver(h.scene); this.reset();
    this.lano = new THREE.LineSegments(new THREE.BufferGeometry(), new THREE.LineBasicMaterial({ color: 0x2a2320 })); this.lano.geometry.setAttribute('position', new THREE.BufferAttribute(new Float32Array(24 * 6), 3)); this.lano.frustumCulled = false; this.lano.visible = false; h.scene.add(this.lano); this.drevo = new THREE.MeshLambertMaterial({ vertexColors: true });
  }
  reset() { if (this.m) for (const s of this.m.values()) for (const g of s) this.zrus(g); this.m = new Map(); this.nast = new Map(); this.tS = 0; this.L = []; this.G = []; if (this.zver) this.zver.vycisti(); if (this.lano) this.lano.visible = false; }
  zrus(g) { if (g.plot) { this.h.scene.remove(g.plot); g.plot.geometry.dispose(); g.plot = null; } }

  // ------------------------------------------------ kde môžu byť
  /** pole na mape */
  pole(x, z) { if (this.h.pole && this.h.pole(x, z)) return true; const c = this.h.land.ch.get(Math.floor(x / 200) + ',' + Math.floor(z / 200)); if (!c || !c.po) return false; for (const p of c.po) { if (x < p.x0 || x > p.x1 || z < p.z0 || z > p.z1) continue; const g = p.r; let v = false; for (let i = 0, j = g.length - 2; i < g.length; j = i, i += 2) if ((g[i + 1] > z) !== (g[j + 1] > z) && x < (g[j] - g[i]) * (z - g[i + 1]) / (g[j + 1] - g[i + 1]) + g[i]) v = !v; if (v) return true; } return false; }
  /** otvorená plocha s polomerom r bez vody, lesa, ciest, domov a koľají; null = krajina tu ešte nie je */
  volne(x, z, r, poleOk, kolaj = 12) {
    const { land, net } = this.h, a = land.at(x, z); if (!a) return null; if (net.near(x, z, r + kolaj + 2) < r + kolaj) return false; const n = r > 12 ? 12 : 6, B = [[x, z]];
    for (let i = 0; i < n; i++) { const u = i / n * 6.2832; B.push([x + Math.cos(u) * r, z + Math.sin(u) * r]); if (r > 6) B.push([x + Math.cos(u + 0.3) * r * 0.55, z + Math.sin(u + 0.3) * r * 0.55]); }
    for (const [X, Z] of B) { const q = land.at(X, Z); if (!q) return null; if (q[2] > 40 || q[3] > 60 || Math.abs(q[0] - a[0]) > r * 0.3 + 0.3) return false; if (q[1] < 110 && !(poleOk && this.pole(X, Z))) return false; if (!poleOk && this.pole(X, Z)) return false; if (land.vDome(X, Z, 4)) return false; } return true;
  }
  /** hladina s polomerom r, ďalej od koľají a mostov; null = krajina tu ešte nie je */
  voda(x, z, r) { const { land, net } = this.h, a = land.at(x, z); if (!a) return null; if (a[2] < 130 || net.near(x, z, r + 10) < r + 8) return false; for (let i = 0; i < 8; i++) { const u = i / 8 * 6.2832, q = land.at(x + Math.cos(u) * r, z + Math.sin(u) * r); if (!q) return null; if (q[2] < 130 || Math.abs(q[0] - a[0]) > 0.5) return false; } return true; }
  /** kraj vody v štvorci: { x, z = na brehu, vx, vz = vo vode r metrov široko, ux, uz = smer na súš } | false | null */
  breh(h, k, X0, Z1, W, H, r = 1.5) {
    const { land, net } = this.h; for (let i = 0; i < 24; i++) { const x = X0 + nah(h, k, i, 1) * W, z = Z1 - nah(h, k, i, 2) * H, a = land.at(x, z); if (!a) return null; if (a[2] < 130) continue; for (let j = 0; j < 12; j++) { const u = nah(h, k, i, 3) * 6.283 + j * 0.5236, ux = Math.cos(u), uz = Math.sin(u); let d = 1, q = null; for (; d < 24; d += 0.7) { q = land.at(x + ux * d, z + uz * d); if (!q) return null; if (q[2] < 45) break; } if (d >= 24) continue; const X = x + ux * (d + 0.3), Z = z + uz * (d + 0.3), vx = X - ux * (r + 1.8), vz = Z - uz * (r + 1.8), v = this.voda(vx, vz, r); if (v === null) return null; if (!v || q[0] - land.at(vx, vz)[0] > 0.8 || net.near(X, Z, 20) < 14 || land.vDome(X, Z, 5)) continue; return { x: X, z: Z, vx, vz, ux, uz }; } } return false;
  }
  /** najbližší les: [x, z] alebo null */
  les(x, z, r) { const { land } = this.h; let n = null, m = 1e9; for (let d = 12; d <= r; d += 9) for (let i = 0; i < 12; i++) { const u = i / 12 * 6.2832, X = x + Math.cos(u) * d, Z = z + Math.sin(u) * d, q = land.at(X, Z); if (q && q[3] > 110 && d < m && this.h.net.near(X, Z, 9) > 8) { m = d; n = [X + Math.cos(u) * 9, Z + Math.sin(u) * 9]; } } return n; }

  /** pripraví jeden štvorec mapy; null = skúsiť neskôr */
  stvorec(I, J) {
    const { net, land } = this.h, raw = net.raw, X0 = (I * DLON - raw.lon) * raw.kx, Z1 = -(J * DLAT - raw.lat) * raw.ky, W = DLON * raw.kx, H = DLAT * raw.ky, h = cislo(I, J, 501), rok = this.h.rok(), o = [], vyska = (x, z) => { const a = land.at(x, z); return a ? a[0] + (land.t ? land.t.h0 : 0) : 0; };
    const najdi = (k, r, po, kol, f) => { for (let i = 0; i < 9; i++) { const x = X0 + nah(h, k, i, 1) * W, z = Z1 - nah(h, k, i, 2) * H, v = this.volne(x, z, r, po, kol); if (v === null) return null; if (!v) continue; if (!f) return { x, z }; const e = f(x, z); if (e) return { x, z, les: e }; } return false; };
    const daj = (k, p, co) => { if (nah(h, k) >= p) return true; const q = co(cislo(h, k)); if (q === null) return false; if (q) o.push(q); return true; }, sk = (typ, s, h, n, R, i = {}) => s && this.skupina({ typ, h, x: s.x, z: s.z, R, n, les: s.les, ...i });
    const ok = daj(1, 0.27, (q) => { const r = 15 + nah(q, 1) * 15, s = najdi(1, r + 5, false, 9); if (!s) return s; const vys = land.at(s.x, s.z)[0] + (land.t ? land.t.h0 : 0), u = nah(q, 2), hor = vys > 560, typ = u < (hor ? 0.8 : 0.5) ? 'ovca' : 'kon', n = typ === 'kon' ? 2 + nah(q, 3) * 4 | 0 : 9 + nah(q, 3) * 13 | 0; return sk(typ, s, q, n, r, { ohrada: r + 4.5 }); })
      && daj(3, 0.2, (q) => { const s = najdi(3, 5, true, 18); return s && sk('zajac', s, q, 1 + nah(q, 3) * 2.4 | 0, 9, { plach: 45, kedy: () => 0.7 }); })
      && daj(4, 0.16, (q) => { const s = najdi(4, 6, true, 30, (x, z) => this.les(x, z, 60)); return s && sk('diviak', s, q, 3 + nah(q, 3) * 6 | 0, 8, { plach: 80, kedy: (t) => (t < 5.5 || t > 19.5 ? 0.9 : 0) }); })
      && daj(5, rok === 'jar' || rok === 'leto' ? 0.16 : 0, (q) => { const s = najdi(5, 6, true, 20); return s && sk('bocian', s, q, 1 + nah(q, 3) * 1.6 | 0, 14, { kedy: (t) => (t > 5.5 && t < 20 ? 0.8 : 0) }); })
      && daj(6, rok === 'leto' ? 0.1 : 0.4, (q) => { const s = najdi(6, 8, true, 14); return s && sk('havran', s, q, 7 + nah(q, 3) * 12 | 0, 12, { let: 45, kedy: (t) => (t > 6.5 && t < 17.5 ? 0.8 : 0) }); })
      && daj(7, 0.35, (q) => { const s = najdi(7, 5, true, 20); return s && sk('liska', s, q, 1, 20, { plach: 55, kedy: (t) => (t < 6 || t > 19 ? 0.65 : 0.05) }); })
      && daj(9, 0.17, (q) => { const s = najdi(9, 8, true, 26, (x, z) => (vyska(x, z) > 330 ? this.les(x, z, 60) : null)); return s && sk('jelen', s, q, 2 + nah(q, 3) * 5 | 0, 11, { plach: 100, kedy: (t) => (t < 7.5 || t > 17 ? 0.75 : 0.12), ruja: rok === 'jesen', paroz: rok !== 'jar' }); })
      && daj(14, rok === 'zima' ? 0.2 : 0, (q) => { const s = najdi(14, 7, true, 24, (x, z) => (vyska(x, z) > 280 ? this.les(x, z, 45) : null)); return s && sk('jelen', s, q, 3 + nah(q, 3) * 4 | 0, 5.5, { plach: 90, krm: 1, kedy: (t) => (t < 9 || t > 15 ? 0.85 : 0.45), paroz: true }); }) // v zime chodia ku kŕmidlu
      && daj(10, 0.06, (q) => { const s = najdi(10, 7, true, 34, (x, z) => (vyska(x, z) > 580 ? this.les(x, z, 60) : null)); return s && sk('vlk', s, q, 3 + nah(q, 3) * 3 | 0, 12, { plach: 150, kedy: (t) => (t < 6.5 || t > 18.5 ? 0.55 : 0.06) }); })
      && daj(11, rok === 'zima' ? 0 : 0.07, (q) => { const s = najdi(11, 7, true, 30, (x, z) => (vyska(x, z) > 560 ? this.les(x, z, 60) : null)); return s && sk('medved', s, q, nah(q, 3) < 0.7 ? 1 : 2, 13, { plach: 85, kedy: (t) => (t < 8 || t > 17.5 ? 0.6 : 0.18) }); }) // v zime medvede spia
      && daj(12, 0.5, (q) => { const v = this.breh(h, 12, X0, Z1, W, H); return v && sk('volavka', v, q, 1, 0.7, { let: 34, clovek: 16, kedy: (t) => (t > 5 && t < 20 ? 0.75 : 0) }); })
      && daj(13, 0.15, (q) => { const v = this.breh(h, 13, X0, Z1, W, H, 3); return v && sk('bobor', { x: v.vx, z: v.vz }, q, 1 + nah(q, 3) * 1.8 | 0, 3.2, { hrad: [v.x, v.z, v.ux, v.uz], kedy: (t) => (t < 8.5 || t > 16.5 ? 0.8 : 0.2) }); })
      && daj(8, 1, (q) => { // kačky a labute, ak je v štvorci voda
        let v = null; for (let i = 0; i < 26 && !v; i++) { const x = X0 + nah(h, 8, i, 1) * W, z = Z1 - nah(h, 8, i, 2) * H, k = this.voda(x, z, 3.5); if (k === null) return null; if (k) v = { x, z, siroka: this.voda(x, z, 11) }; } if (!v) return false; const u = nah(q, 1); if (v.siroka && u < 0.3) return sk('labut', v, q, 1 + nah(q, 3) * 1.7 | 0, 8, { kedy: () => 0.85 }); return u < 0.85 && sk('kacka', v, q, 3 + nah(q, 3) * 7 | 0, v.siroka ? 8 : 3, { let: 0, clovek: 8, kedy: (t) => (t > 5.5 && t < 20 ? 0.85 : 0.4) }); });
    if (!ok) { for (const g of o) this.zrus(g); return null; } return o;
  }
  skupina(g) {
    const jar = this.h.rok && this.h.rok() === 'jar';
    const [, , T, m0, m1, li] = DR[g.typ], C = FARBY[g.typ], stado = nah(g.h, 9) * C.length | 0, krok = g.R * 0.9 / Math.sqrt(g.n);
    g.Z = Array.from({ length: g.n }, (_, i) => { const h = cislo(g.h, i, 77), a = i * 2.39996 + nah(g.h, 8) * 6.28, r = g.R * 0.93 * Math.sqrt((i + 0.5) / g.n) * (g.n > 1 ? 1 : 0.3), c = C[g.typ === 'ovca' && nah(h, 5) < 0.8 ? stado : nah(h, 6) * C.length | 0]; return { k: g.typ, h, X: g.x + Math.cos(a) * r, Z: g.z + Math.sin(a) * r, r: g.n > 1 ? krok : g.R * 0.7, T: T * (0.75 + nah(h, 1) * 0.5), ph: nah(h, 2) * T, li, m: m0 + nah(h, 3) * (m1 - m0), s: nah(h, 4), c1: c[0], c2: c[1], x: 0, z: 0, y: 0, a: 0, f: 0, w: 0, hl: 0, st: 0, p: 0, yx: 1e9, yz: 0 }; });
    if (g.typ === 'sliepka' && g.n > 3) { const q = g.Z[0], c = FARBY.kohut[nah(q.h, 6) * 2 | 0]; q.k = 'kohut'; q.T = 11; q.c1 = c[0]; q.c2 = c[1]; q.m = 1; } if (g.typ === 'kacka') g.Z.forEach((q, i) => { const c = C[i % 2]; q.c1 = c[0]; q.c2 = c[1]; });
    if (g.krm) g.Z.forEach((q, i) => { const u = (i + 0.5) / g.n * 6.283 + nah(g.h, 8); q.X = g.x + Math.cos(u) * 4; q.Z = g.z + Math.sin(u) * 4; q.r = 1.7; }); // okolo kŕmidla, nie cezeň
    if (g.typ === 'jelen') g.Z.forEach((q, i) => { q.par = i || nah(g.h, 31) < 0.12 || !g.paroz ? 0 : 1; if (i) q.m *= 0.84; q.ticho = !(g.ruja && q.par); }); if (g.typ === 'medved' && g.n > 1) g.Z[1].m = 0.46; // jelenice sú menšie a bez parožia, medvedica s mláďaťom
    if (g.typ === 'ovca' || g.typ === 'kon') g.Z.forEach((q, i) => { if (i > 1 && nah(q.h, 7) < (jar ? 0.42 : 0.14)) q.m *= jar ? 0.5 : 0.62; }); if (g.typ === 'diviak') g.Z.forEach((q, i) => { if (i > 1 && jar && nah(q.h, 7) < 0.6) q.m *= 0.42; }); if (g.typ === 'jelen') g.Z.forEach((q, i) => { if (i > 1 && jar && nah(q.h, 7) < 0.4) q.m *= 0.6; }); // mláďatá, na jar ich je najviac
    g.dosah = { kon: VIDNO, ovca: 400, diviak: 280, bocian: 300, havran: 260, volavka: 290, bobor: 170, kacka: 200, labut: 340, hus: 170, sliepka: 130, liska: 220, jelen: 430, vlk: 330, medved: 380, holub: 170, pes: 170, macka: 110, zajac: 130 }[g.typ]; return g;
  }
  /** elektrický ohradník: drevené koly a dve biele pásky, pri vode napájačka */
  ohradnik(g) {
    const { land } = this.h, B = [], n = 11; for (let i = 0; i < n; i++) { const u = (i + (nah(g.h, 30 + i) - 0.5) * 0.35) / n * 6.2832, r = g.ohrada * (0.93 + nah(g.h, 50 + i) * 0.1); B.push([g.x + Math.cos(u) * r, g.z + Math.sin(u) * r]); }
    const K = []; B.forEach((a, i) => { const b = B[(i + 1) % n], l = Math.hypot(b[0] - a[0], b[1] - a[1]), k = Math.max(1, Math.round(l / 4.5)); for (let j = 0; j < k; j++) { const x = a[0] + (b[0] - a[0]) * j / k, z = a[1] + (b[1] - a[1]) * j / k; K.push([x, land.y(x, z, 0), z]); } }); const y0 = land.y(g.x, g.z, 0), p = [], N = [], c = [], tr = (A, C) => { const u = new THREE.Vector3().subVectors(A[1], A[0]).cross(new THREE.Vector3().subVectors(A[2], A[0])).normalize(); for (const q of A) { p.push(q.x, q.y, q.z); N.push(u.x, u.y, u.z); c.push(...C); } }, V = (x, y, z) => new THREE.Vector3(x - g.x, y - y0, z - g.z), stv = (a, b, d, e, C) => { tr([a, b, d], C); tr([a, d, e], C); }, DV = f3(0x6f5b44), BI = f3(0xe9e9e2);
    const kvad = (x, y, z, w, h, d, C) => { const P = [[-w, -d], [w, -d], [w, d], [-w, d]].map(([a, b]) => [x + a, z + b]); P.forEach((a, i) => { const b = P[(i + 1) % 4]; stv(V(a[0], y, a[1]), V(a[0], y + h, a[1]), V(b[0], y + h, b[1]), V(b[0], y, b[1]), C); }); stv(V(P[0][0], y + h, P[0][1]), V(P[3][0], y + h, P[3][1]), V(P[2][0], y + h, P[2][1]), V(P[1][0], y + h, P[1][1]), C); };
    K.forEach((a, i) => { const b = K[(i + 1) % K.length]; kvad(a[0], a[1] - 0.2, a[2], 0.035, 1.35, 0.035, DV); for (const h of [0.62, 1.05]) for (const s of [1, -1]) { const A = s > 0 ? a : b, D = s > 0 ? b : a; stv(V(A[0], A[1] + h, A[2]), V(D[0], D[1] + h, D[2]), V(D[0], D[1] + h + 0.028, D[2]), V(A[0], A[1] + h + 0.028, A[2]), BI); } });
    { const a = K[0], x = a[0] + (g.x - a[0]) * 0.09, z = a[2] + (g.z - a[2]) * 0.09, y = land.y(x, z, 0); kvad(x, y - 0.1, z, 0.85, 0.65, 0.34, f3(0x7f8a90)); kvad(x, y + 0.551, z, 0.8, 0.004, 0.29, f3(0x2f4a58)); }
    const G = new THREE.BufferGeometry(); G.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); G.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3)); G.setAttribute('color', new THREE.Float32BufferAttribute(c, 3)); g.plot = new THREE.Mesh(G, this.drevo); g.plot.position.set(g.x, y0, g.z); g.plot.castShadow = true; g.plot.receiveShadow = true; this.h.scene.add(g.plot);
  }
  /** holuby v stanici: na nástupišti pri budove */
  holuby(c) {
    const { world, ces, net } = this.h; world.platforms.forEach((p) => { if (p.rows.length < 3 || !(p.st >= 0)) return; const q = p.rows[p.rows.length >> 1]; if (Math.hypot(q[0] - c.x, q[1] - c.z) > 260) return; const id = miesto(net, q[0], q[1]); if (this.nast.has(id) || nah(id, 1) > 0.55) return; const o = ces.os(p); if (o.L < 40) return; const s = ces.miesto(p, o.L * (0.3 + nah(id, 2) * 0.4), 0, {}); const g = this.skupina({ typ: 'holub', h: id, x: s.x, z: s.z, R: Math.max(1.1, Math.min(3.2, o.W / 2 - 0.4)), n: 5 + nah(id, 3) * 9 | 0, let: 26, clovek: 4.5, kedy: (t) => (t > 6 && t < 19 ? 0.9 : 0) }); g.y0 = s.y; this.nast.set(id, g); });
  }
  /** mačky a psy pri domoch */
  pridomu(c) {
    const { land, net } = this.h; for (const [k, ch] of land.ch) { if (!ch.hs || !ch.hs.length || Math.hypot(ch.hs[0].ax - c.x, ch.hs[0].az - c.z) > 420 || (ch._zv === ch.hs)) continue; ch._zv = ch.hs; const o = []; for (const d of ch.hs) { const id = miesto(net, d.ax, d.az), u = nah(id, 71), S = (d.x1 - d.x0) * (d.z1 - d.z0), psik = u > 0.23 && nah(id, 74) < 0.2 && net.near(d.ax, d.az, 70) < 62, /* pri trati je psov viac */ dvor = !psik && u > 0.13; if ((u > 0.23 && !psik) || S < 45 || S > (dvor ? 260 : 500) || (dvor && ch.hs.length > 38)) continue; const a = nah(id, 72) * 6.28; for (let r = 4; r < 22; r += 1) { const x = d.ax + Math.cos(a) * r, z = d.az + Math.sin(a) * r; if (land.vDome(x, z, dvor ? 2.8 : 1.7)) continue; const q = land.at(x, z); if (q && q[2] < 40 && q[1] > 60 && net.near(x, z, 9) > 8) o.push(this.skupina(dvor ? { typ: u > 0.205 ? 'hus' : 'sliepka', h: id, x, z, R: 2.7, n: 4 + nah(id, 73) * 5 | 0, kedy: (t) => (t > 6 && t < 18.5 ? 0.85 : 0) } : { typ: u < 0.075 ? 'macka' : 'pes', h: id, x, z, R: 1.3, n: 1, kedy: () => 0.75 })); break; } }
      this.m.set('d' + k, Object.assign(o, { ch: k })); return; }
  }

  // ------------------------------------------------ pohyb
  /** pasie sa: prejde kúsok, zastaví, skloní hlavu; všetko sa počíta len z času */
  pasie(g, q, t) {
    const [v, kr] = DR[q.k], e = Math.floor((t + q.ph) / q.T), tt = t + q.ph - e * q.T; if (q.e !== e) { q.e = e; const B = (i) => { const u = nah(q.h, i, 11) * 6.2832, r = q.r * Math.sqrt(nah(q.h, i, 12)); return [q.X + Math.cos(u) * r, q.Z + Math.sin(u) * r]; }; q.A = B(e - 2); q.B = B(e - 1); q.C = B(e); q.a0 = Math.atan2(-(q.B[0] - q.A[0]), -(q.B[1] - q.A[1])); q.a1 = Math.atan2(-(q.C[0] - q.B[0]), -(q.C[1] - q.B[1])); q.D = Math.hypot(q.C[0] - q.B[0], q.C[1] - q.B[1]); const L = nah(q.h, Math.floor(t / 700), 13) < q.li; if (L !== !!q.lezi && (q.prvy === undefined || q.dal > 110)) q.lezi = L; q.prvy = 0; }
    if (q.lezi) { q.x = q.B[0]; q.z = q.B[1]; if (q.lx === undefined) { q.lx = q.x; q.lz = q.z; q.la = q.a1; } q.x = q.lx; q.z = q.lz; q.a = q.la; q.st = 3; q.w = 0; q.hl = 0.12 + 0.1 * Math.sin(t * 0.3 + q.s * 20); return; }
    q.lx = undefined; q.st = 0; const T0 = 2.2, d = Math.min(1, Math.max(0, tt - T0) * v / (q.D || 1)), ide = tt > T0 - 0.6 && d < 1; q.x = q.B[0] + (q.C[0] - q.B[0]) * d; q.z = q.B[1] + (q.C[1] - q.B[1]) * d; q.a = uhol(q.a0, q.a1, hlad((tt - 0.4) / 2.2)); q.f = d * q.D / (kr * q.m) * 6.2832; q.w = ide ? Math.min(1, (tt - T0 + 0.6) * 2, (1 - d) * q.D * 3 + 0.05) : 0;
    const po = tt - T0 - q.D / v, vt = OBZOB[q.k], stoji = nah(q.h, e, 14) < (q.k === 'pes' || q.k === 'macka' ? 0.8 : 0.18); if (vt) { q.hl = po > 0 && !stoji ? Math.max(0, Math.sin(po * (q.k === 'kacka' ? 1.6 : q.k === 'hus' ? 2.6 : 5) + q.s * 9)) ** 0.7 : ide ? 0.08 + 0.08 * Math.sin(q.f * 2) : 0; return; }
    const kon = q.T - tt; q.hl = stoji ? 0.1 + 0.06 * Math.sin(t * 0.5 + q.s * 9) : Math.min(hlad(po / 1.8), hlad(kon / 1.5)) * (0.94 + 0.06 * Math.sin(t * 1.7 + q.s * 9)) + 0.05;
    if (q.k === 'zajac') q.hl *= hlad(Math.sin(t * 0.21 + q.s * 40) * 3 + 2.2); // občas zdvihne hlavu a počúva
  }
  /** úlet: kŕdeľ zakrúži a sadne si späť */
  leti(g, q, i, u) {
    const DO = 15 + q.s * 3, s = hlad(u / 2.6) * (1 - hlad((u - DO + 4.2) / 4.2)); if (u > DO) return false; const h = q.k === 'holub' ? 9 : 15, w = q.k === 'holub' ? 0.62 : 0.42, R = 13 + nah(q.h, 21) * 9 + (q.k === 'holub' ? 0 : 9), k = g.sm * (u * w + nah(q.h, 22) * 0.9) + nah(g.h, 23) * 6.28, X = g.x + Math.cos(k) * R, Z = g.z + Math.sin(k) * R, px = q.x, pz = q.z; q.x = q.B[0] + (X - q.B[0]) * s; q.z = q.B[1] + (Z - q.B[1]) * s; q.vy = s * (h + Math.sin(u * 0.9 + q.s * 20) * 2 + nah(q.h, 24) * 4); const dx = q.x - px, dz = q.z - pz; if (Math.hypot(dx, dz) > 0.01) q.a = uhol(q.a, Math.atan2(-dx, -dz), 0.25); q.st = 2; q.f = u * (q.k === 'holub' ? 34 : 24) + q.s * 9; q.w = 0.55 + 0.45 * Math.sin(u * 1.4 + q.s * 9) ** 2; q.hl = 0; return true;
  }
  vyska(q, y0) { const vo = VODNE[q.k]; if (vo) { const a = this.h.land.at(q.x, q.z); q.skry = !a || a[2] < 60; if (a) { q.y = a[0] + (0.02 - vo * 0.13) * q.m + Math.sin(CAS.value * 1.3 + q.s * 30) * 0.008; q.p = 0; } return; } if (Math.abs(q.x - q.yx) + Math.abs(q.z - q.yz) < 0.12) return; const { land } = this.h; q.yx = q.x; q.yz = q.z; if (y0 !== undefined) { q.y = y0; q.p = 0; return; } const y = land.y(q.x, q.z, null); q.skry = y === null; if (y === null) return; q.y = y; const dx = -Math.sin(q.a) * 0.6, dz = -Math.cos(q.a) * 0.6; q.p = Math.max(-0.35, Math.min(0.35, Math.atan2(land.y(q.x + dx, q.z + dz, y) - land.y(q.x - dx, q.z - dz, y), 1.2) * 0.85)); }
  /** nebezpečenstvo do r metrov: idúci vlak alebo človek pešo */
  hrozba(x, z, r, clovek) { for (const q of this.N) { const R = q.c ? clovek ?? r * 0.42 : r; if (Math.hypot(q.x - x, q.z - z) < R) return q; } return null; }

  update(c, dt, T, pesi) {
    if (!this.on) return; const { net, land, plan } = this.h; if (!land.t || !net.raw) return; const t = plan.cas(), hod = this.h.hod(); CAS.value = t % 5000;
    if ((this.tS -= dt) <= 0) {
      this.tS = 0.35; const raw = net.raw, I0 = Math.floor((raw.lon + c.x / raw.kx) / DLON), J0 = Math.floor((raw.lat - c.z / raw.ky) / DLAT); let naj = null;
      for (let i = -2; i <= 2; i++) for (let j = -2; j <= 2; j++) { const k = (I0 + i) + ',' + (J0 + j), s = this.m.get(k); if (s && !(s.cakaj && s.cakaj < t)) continue; const d = i * i + j * j; if (!naj || d < naj.d) naj = { d, k, I: I0 + i, J: J0 + j }; }
      if (naj) { const s = this.stvorec(naj.I, naj.J); this.m.set(naj.k, s || Object.assign([], { cakaj: t + 4 })); }
      for (const [k, s] of this.m) { if (s.ch !== undefined ? land.ch.has(s.ch) : Math.max(Math.abs(+k.split(',')[0] - I0), Math.abs(+k.split(',')[1] - J0)) <= 3) continue; for (const g of s) this.zrus(g); this.m.delete(k); }
      for (const [k, g] of this.nast) if (Math.hypot(g.x - c.x, g.z - c.z) > 400) this.nast.delete(k); this.holuby(c); this.pridomu(c);
      const V = [...this.m.values()].flat().concat([...this.nast.values()]); let n = 0; this.G = []; for (const g of V) g.d = Math.hypot(g.x - c.x, g.z - c.z);
      for (const g of V.sort((a, b) => a.d - b.d)) { if (g.d > g.dosah || n + g.n > this.max) { if (g.plot && g.d > g.dosah + 60) this.zrus(g); g.slot = undefined; continue; } if (g.kedy) { const sl = Math.floor(t / SLOT + nah(g.h, 90)), je = nah(g.h, sl, 91) < g.kedy(hod); if (g.slot === undefined || g.d > g.dosah * 0.6 || !g.je) { if (g.sl !== sl) g.prec = 0; g.sl = sl; if (g.slot === undefined || je !== g.je) g.je = je; } g.slot = sl; if (!g.je || g.prec) continue; } if (g.ohrada && this.h.kravy().some((q) => Math.hypot(q.x - g.x, q.z - g.z) < g.ohrada + 12)) continue; /* tu sa už pasú kravy */ if (g.ohrada && !g.plot) this.ohradnik(g); if (g.krm && !g.plot) { const [G, y] = krmidlo(g, land), m = (g.plot = new THREE.Mesh(G, this.drevo)); m.position.set(g.x, y, g.z); m.castShadow = m.receiveShadow = true; this.h.scene.add(m); } if (g.hrad && !g.plot) { const [G, y] = hrad(g, land), m = (g.plot = new THREE.Mesh(G, this.drevo)); m.position.set(g.hrad[0], y, g.hrad[1]); m.castShadow = m.receiveShadow = true; this.h.scene.add(m); } if (g.typ === 'pes' || g.typ === 'macka') { if (!g.dvor) dvorZv(g, this.h); if ((g.beh || g.murik !== undefined) && !g.plot) { const [G, y] = stavba(g, land), m = (g.plot = new THREE.Mesh(G, this.drevo)); m.position.set(g.x, y, g.z); m.castShadow = m.receiveShadow = true; this.h.scene.add(m); } } n += g.n; this.G.push(g); }
      this.N = []; for (const { v, V: W } of T || []) { if (Math.abs(v ?? W.lv ?? 0) < 2.5 || !W.H || !W.net.edges[W.H.e]) continue; const p = W.net.at(W.H.e, W.H.s, {}); this.N.push({ x: p.x, z: p.z }); } if (pesi) this.N.push({ x: pesi.x, z: pesi.z, c: 1 });
      for (const g of this.G) if (g.let && !g.up) { const vl = Math.floor(t / 240 + nah(g.h, 92)); if (this.hrozba(g.x, g.z, g.let, g.clovek) || (g.vl !== undefined && g.vl !== vl && nah(g.h, vl, 93) < 0.5)) { g.up = t; g.sm = nah(g.h, 94) < 0.5 ? 1 : -1; } g.vl = vl; } else if (g.clovek && !g.up && g.let === 0) { if (this.N.some((n) => n.c && Math.hypot(n.x - g.x, n.z - g.z) < g.clovek + g.R * 0.5)) { g.up = t; g.sm = nah(g.h, 94) < 0.5 ? 1 : -1; } } else if (g.plach && !g.ut) { const q = this.hrozba(g.x, g.z, g.plach); if (q) { const u = g.les ? Math.atan2(g.les[1] - g.z, g.les[0] - g.x) : Math.atan2(g.z - q.z, g.x - q.x); g.ut = { t, x: Math.cos(u), z: Math.sin(u), d: g.les ? Math.hypot(g.les[0] - g.x, g.les[1] - g.z) + 8 : 60 }; } }
    }
    const L = this.L; L.length = 0;
    for (const g of this.G) {
      if (g.prec) continue; let let_ = 0, bezi = 0; g.Z.forEach((q, i) => {
        q.dal = Math.hypot(q.x - c.x, q.z - c.z); q.vy = 0; const x0 = q.x, z0 = q.z, a0 = q.a, f0 = q.f; if (!g.ut) this.pasie(g, q, t); if (g.beh) pesZaVlakom(g, q, this.N, dt); else if (g.murik !== undefined) { q.x = g.x; q.z = g.z; q.a = g.murik + 1.5708; q.st = 3; q.w = 0; q.hl = 0.1 + 0.1 * Math.sin(t * 0.3 + q.s * 20); q.vy = 0.635; }
        if (g.up) { const sx = q.x, sz = q.z; q.x = x0; q.z = z0; if (this.leti(g, q, i, t - g.up - q.s * 0.7)) { if (t - g.up - q.s * 0.7 < 0) { q.x = sx; q.z = sz; q.st = 0; q.vy = 0; } let_ = 1; } else { q.x = sx; q.z = sz; } }
        if (g.ut) { const u = t - g.ut.t - q.s * 1.1, [, kr] = DR[q.k], v = { diviak: 7, medved: 7.5 }[q.k] || 9.5; q.lezi = false; if (q.U === undefined) q.U = [x0, z0, a0]; const s = u < 0 ? 0 : Math.min(g.ut.d, u < 1 ? v * u * u / 2 : v * (u - 0.5)), ko = s >= g.ut.d; q.x = q.U[0] + g.ut.x * s; q.z = q.U[1] + g.ut.z * s; q.a = uhol(q.U[2], Math.atan2(-g.ut.x, -g.ut.z), hlad(u * 2.5)); q.f = s / (kr * 3.2) * 6.2832; q.w = u < 0 || ko ? 0 : 1; q.st = q.w ? 1 : 0; q.hl = 0; if (!ko || !g.les) bezi = 1; if (ko && g.les) return; }
        this.vyska(q, g.y0); if (VODNE[q.k] && q.st !== 2) { q.st = 3; q.w = 0; if (q.k === 'labut') q.hl = q.hl > 0.5 ? (q.hl - 0.5) * 0.9 : 0; } if (q.skry && !(q.vy > 1)) return; const y = q.y; L.push(q); if (q.vy) { q.y0 = y; q.y = y + q.vy; q.yx = 1e9; }
      });
      if (g.up && !let_) g.up = 0; if (g.ut && !bezi) { g.prec = 1; g.ut = null; for (const q of g.Z) { q.U = undefined; q.yx = 1e9; } } else if (g.ut && !g.les && g.d > 150) { g.ut = null; for (const q of g.Z) q.U = undefined; }
    }
    if (this.navyse) L.push(...this.navyse); /* zver na trati, zver-trat.js */ this.psy(c, L); this.zver.kresli(L, c, this.max > 60 ? 85 : 45);
  }
  /** niektorí chodci vedú psa na vodítku */
  psy(c, L) {
    const { ces } = this.h, A = this.lano.geometry.attributes.position; let n = 0; const caka = ces.L.filter((q) => ['stoji', 'prichod', 'prichadza', 'pred', 'predide', 'prec'].includes(q.stav) && !q.sk && !q.dieta && !(q.fl & 2) && nah(q.h, 60) < 0.4); /* aj cestujúci na nástupišti */ for (const q of ces.chodci.L.concat(caka)) {
      if (q.zas || q.skry || q.typ > 1 || n >= 24 || nah(q.h, 61) > 0.16 || q.x === undefined || !Number.isFinite(q.a) || Math.hypot(q.x - c.x, q.z - c.z) > 170) continue; if ((ces.chodci.L.find((k) => k.h === q.h) || q) !== q) continue; const C = FARBY.pes, k = nah(q.h, 62) * C.length | 0, s = nah(q.h, 63) < 0.5 ? 1 : -1, fx = -Math.sin(q.a), fz = -Math.cos(q.a), x = q.x + fx * 0.65 - fz * 0.55 * s, z = q.z + fz * 0.65 + fx * 0.55 * s, m = 0.55 + nah(q.h, 64) * 0.5, p = q.pes || (q.pes = { k: 'pes', x, z, y: q.y, a: q.a, f: 0, w: 0, m, s: nah(q.h, 65), c1: C[k][0], c2: C[k][1] });
      const dx = x - p.x, dz = z - p.z, d = Math.hypot(dx, dz); if (d > 3) { p.x = x; p.z = z; } else { p.x += dx * 0.2; p.z += dz * 0.2; p.f += d * 0.2 / (0.6 * m) * 6.2832; } p.w = q.w || 0; p.a = uhol(p.a, q.a, 0.15); p.y = q.y; p.hl = p.w < 0.3 ? 0.25 : 0.12; p.st = 0; L.push(p);
      A.setXYZ(2 * n, q.x - fz * 0.24 * s + fx * 0.06 - c.x, q.y + 0.88 - c.y, q.z + fx * 0.24 * s + fz * 0.06 - c.z); A.setXYZ(2 * n + 1, p.x + -Math.sin(p.a) * 0.27 * m - c.x, p.y + 0.57 * m - c.y, p.z - Math.cos(p.a) * 0.27 * m - c.z); n++;
    }
    this.lano.visible = n > 0; if (n) { this.lano.position.set(c.x, c.y, c.z); this.lano.geometry.setDrawRange(0, n * 2); A.needsUpdate = true; }
  }
}

/** druhy pre zoznam modelov v administrácii: názov, rozostup kusov v m, koľko farieb ukázať */
export const DRUHY_ZVERI = { ovca: ['Ovca', 0.9, 3], kon: ['Kôň', 1.5, 3], diviak: ['Diviak', 0.9, 2], zajac: ['Zajac', 0.45, 2], pes: ['Pes', 0.7, 3], macka: ['Mačka', 0.45, 3], holub: ['Holub', 0.3, 3], havran: ['Havran', 0.5, 1], bocian: ['Bocian', 0.8, 1], volavka: ['Volavka', 0.8, 2], bobor: ['Bobor', 0.8, 2], kacka: ['Kačica divá', 0.5, 2], labut: ['Labuť', 0.9, 1], hus: ['Hus', 0.6, 3], sliepka: ['Sliepka', 0.45, 4], kohut: ['Kohút', 0.5, 2], liska: ['Líška', 0.8, 2], jelen: ['Jeleň', 1.7, 2], vlk: ['Vlk', 0.9, 3], medved: ['Medveď', 1.6, 3] };
/** ukážka do administrácie: kusy rôznych farieb vedľa seba */
export function ukazka(k) {
  const G = new THREE.Group(), z = new Zver(G), [, s, n] = DRUHY_ZVERI[k], C = FARBY[k], L = []; for (let i = 0; i < n; i++) L.push({ k, par: k === 'jelen' && !i ? 1 : 0, x: (i - (n - 1) / 2) * s, y: 0, z: 0, a: 0, f: 0.6 + i, w: 0.2, hl: 0, m: 1, s: 0.2 + i * 0.27, st: 0, c1: C[i % C.length][0], c2: C[i % C.length][1] });
  z.kresli(L, { x: 0, z: 0 }); for (const o of G.children) { const g = o.geometry; g.computeBoundingBox(); g.boundingBox.min.x -= (n - 1) / 2 * s; g.boundingBox.max.x += (n - 1) / 2 * s; } return G;
}
