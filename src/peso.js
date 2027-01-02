// Rušňovodič pešo: vystúpi z vlaku, chodí voľne po mape, vezie sa v cudzom vlaku a prestúpi do prázdneho rušňa.
// Kým je vonku, jeho vlak stojí zabrzdený a stredom sveta (h.center) je on. Vlastný vlak má ďalej svoje S, vlak a loco v main.js.
import { misiaPlna, PLNA } from './spolocne.js';
import { Ulicka } from './ulicka.js';
import { posadDnu } from './vodic.js';
import { cezPlot } from './zasah.js';
import { odBudovy } from './world.js';
import * as THREE from 'three';
import { PODLAHA, Vlak } from './vlak.js';
import { HM, HV, U } from './modely/vagony/materialy.js';
import { prejdi, stredne } from './dvojica.js';
import { Dvere } from './dvere.js';
import { civil, vUniforme, policajt, postava } from './spoluhraci.js';
import { doska, HORE } from './modely/vagony/plosina.js';
import { lezi, LEZAT } from './pad.js';

const OKO = 1.66, KROK = 0.8, VYLEZ = 1.05 /* na nástupište sa dá zo zeme vyliezť */, SCHOD = 0.42, PAD = 1.2 /* nižšie sa z okraja nevykročí */, C = 200, DOSAH = 2.4, NECINNY = 180, ODPOVED = 30 /* s, ako dlho sa čaká na odpoveď iného hráča, rovnako dlho vidí otázku on (main.js) */;
const v = new THREE.Vector3(), eu = new THREE.Euler(), obrat = (l) => ({ e: l.e, s: l.s, d: -l.d });
/** pohľad smerom [dx, dz] */
const kam = (dx, dz) => Math.atan2(-dx, -dz);

/** oči ležiaceho: hlava je na opačnom konci lôžka, než kam sa pozerá */
export const hlavaLezi = (l) => [l.x + Math.sin(l.uh) * 0.6, l.y + 0.22, l.z + Math.cos(l.uh) * 0.6];
/** prienik trojuholníka s vodorovnou rovinou vo výške h: [x0, z0, x1, z1] alebo null */
const rez = (t, h) => { let a = null; for (let e = 0; e < 9; e += 3) { const c = (e + 3) % 9, p = t[e + 1], q = t[c + 1]; if ((p > h) === (q > h)) continue; const f = (h - p) / (q - p), x = t[e] + (t[c] - t[e]) * f, z = t[e + 2] + (t[c + 2] - t[e + 2]) * f; if (a) return [a[0], a[1], x, z]; a = [x, z]; } return null; };
/** rozsah každých 96 trojuholníkov siete vo svete [x0, x1, y0, y1, z0, z1], zistí sa raz: hľadanie pri chôdzi potom celé siete neprechádza */
const BL = 96, bloky = new WeakMap(), rozsah = (o) => {
  const g = o.geometry, P = g.attributes.position, I = g.index, m = I ? I.count : P.count; const e = o.matrixWorld.elements, kl = e[12] + e[14] * 1.7 + e[13] * 3 + e[0] * 7 + e[2] * 11; let q = bloky.get(g); if (q && q.m === m && q.P === P && q.kl === kl) return q.R;
  const n = Math.ceil(m / 3 / BL), R = new Float32Array(n * 6); for (let i = 0; i < n; i++) { let a = 1e9, b = -1e9, c = 1e9, d = -1e9, f = 1e9, h = -1e9; for (let k = i * BL * 3, K = Math.min(m, k + BL * 3); k < K; k++) { const j = I ? I.getX(k) : k, X = P.getX(j), Y = P.getY(j), Z = P.getZ(j), x = e[0] * X + e[4] * Y + e[8] * Z + e[12], y = e[1] * X + e[5] * Y + e[9] * Z + e[13], z = e[2] * X + e[6] * Y + e[10] * Z + e[14]; if (x < a) a = x; if (x > b) b = x; if (y < c) c = y; if (y > d) d = y; if (z < f) f = z; if (z > h) h = z; } R.set([a, b, c, d, f, h], i * 6); }
  bloky.set(g, { m, P, kl, R }); return R;
};
const odUsecky = (s, x, z) => { const dx = s[2] - s[0], dz = s[3] - s[1], k = Math.max(0, Math.min(1, ((x - s[0]) * dx + (z - s[1]) * dz) / (dx * dx + dz * dz || 1e-9))); return Math.hypot(s[0] + dx * k - x, s[1] + dz * k - z); };
const odRezu = (t, x, z, h, m = 0) => { const s = rez(t, h); return s && (!m || Math.hypot(s[2] - s[0], s[3] - s[1]) > m) ? odUsecky(s, x, z) : 9; }; // m = najmenšia dĺžka steny
const NAJ = 24; // koľko vozidiel aj s rušňom uloží server (MYTN_MAX_VOZNOV)
/** je tam, kde hráč chodí, miesto na postavu aj kameru? vozeň a priestor pre cestujúcich áno, stanovište a strojovňa rušňa nie */
const priestor = (w) => !!(w.car || (w.cab && w.cab.salon));
export class Peso {
  /** h = rozhranie hry z main.js */
  constructor(h) { Object.assign(this, { h, on: false, x: 0, y: 0, z: 0, vy: 0, sk: 0 /* výška skoku nad zemou, len na pohľad: kolízie rátajú so zemou */, skv: 0, skN: 0, bob: 0, krm: 0, vo: null, L: [], tL: 0, tN: 0, tri: null, caka: 0, way: null, kabiny: new Map(), dl: 3.6, dk: 3.6, tretia: h.store.get('pesoPohlad', 1), dnuT: h.store.get('vlakPohlad', 1) /* vo vlaku spoza chrbta (1) alebo z vlastných očí (0) */, mw: { dk: 0 }, vid: new WeakMap(), pa: 0, pw: 0, pf: 0, pt: 0, fig: null }); }

  /** hrá hráč ako cestujúci (src/cestujuci-online.js)? Vtedy nemá vlastný vlak ani uniformu a vlaky nepreberá */
  cest() { return !!(this.h.cest && this.h.cest()); }
  /** čo má hráč oblečené: 0 uniforma rušňovodiča, 1 vlastné oblečenie, 2 policajt v službe, 3 oblečenie, ktoré mu dala misia (odevM = { ma(), o, pridaj(G, mat) }) */
  odev() { return this.odevM && this.odevM.ma() ? 3 : !this.cest() ? 0 : this.h.sluzba && this.h.sluzba() ? 2 : 1; }

  podoba(ci) { const o = [vUniforme, civil, policajt, civil][ci](this.h.ja()); return ci === 3 ? { ...o, ...this.odevM.o } : o; }

  // ---------------------------------------------------------------- vozidlá v okolí
  /** všetky vozidlá do r metrov: { G, L = polovica dĺžky, typ, id, V, cislo, v, a pri rušni lok, sek, spec, pri vozni car } */
  vozidla(r = 45) {
    const { ai, spr, S } = this.h, o = [], on = this.h.online(), c = { x: this.x, z: this.z };
    const daj = (q) => { if (Math.hypot(q.G.position.x - c.x, q.G.position.z - c.z) < r + q.L) o.push(q); };
    const vlak = (z, V, L, spec) => { if (L) [L, L.par, ...stredne(L)].forEach((D, sek) => { if (D && D.body) daj({ ...z, V, Lo: L, G: D.body, L: spec.len / 2, lok: 1, sek, spec }); }); V.voz.forEach((w, i) => daj({ ...z, V, Lo: L, G: w.G, L: w.z.len / 2, car: i + 1, w })); };
    if (!this.cest()) vlak({ typ: 'moj', v: S.v, flip: S.flip }, this.h.vlak, this.h.loco(), this.h.spec());
    for (const [id, g] of ai.V) if (g.ok && !g.vrak) vlak({ typ: 'ai', id, g, v: g.v || 0, cislo: (g.T && g.T.cislo) || 'vlak', flip: 1, rus: g.L.model && g.L.model.id }, g.V, g.L, g.V.loko);
    if (on) for (const [id, g] of on.duchovia) { const q = on.hraci.find((x) => x.id === id); if (q && g.V.H) vlak({ typ: 'hrac', id, g, q, v: q.d.v || 0, cislo: q.meno, flip: q.d.f || 1, rus: q.d.rus || '350' }, g.V, g.L, g.V.loko); }
    if (this.h.misia) for (const q of this.h.misia()) vlak({ typ: 'misia', id: q.id, v: q.v, cislo: 'vlak', flip: 1 }, q.V, q.L, q.V.loko); // vlaky nočnej misie, nenastupuje sa do nich
    for (const V of spr.vsetky) V.voz.forEach((w, i) => daj({ typ: 'odst', id: V.id, V, v: 0, G: w.G, L: w.z.len / 2, w, car: i + 1, rusen: Vlak.jeRusen(w.t.m.id) ? w.t.m.id : '' }));
    return o;
  }
  miestne(q, x = this.x, z = this.z) { return q.G.worldToLocal(v.set(x, q.G.position.y, z)); }
  /** vozidlo, do ktorého sa dá z tohto miesta nastúpiť */
  pri() { let n = null; for (const q of this.L) { if (q.typ === 'misia' || Math.abs(q.G.position.y - this.y) > 2.8) continue; const m = this.miestne(q), b = Math.max(0, Math.abs(m.x) - 1.45), k = Math.max(0, Math.abs(m.z) - q.L); if (b > DOSAH || k > 1.2) continue; const d = b + k * 2; if (!n || d < n.d) n = { q, d, x: m.x, z: m.z }; } return n; }
  osobny(q) { return q.car ? !q.w.t.m.nakl && q.car <= q.V.osob : !!(q.lok && q.spec.osob); }

  // ---------------------------------------------------------------- zem pod nohami
  /** takmer vodorovné plochy staničných modelov okolo hráča: schody, rampy, podlahy */
  plochy() {
    const { world } = this.h, t = this.tri, n = world.loaded.size; if (t && t.n === n && Math.hypot(t.x - this.x, t.z - this.z) < 3 && Math.abs(t.y - this.y) < 2) return t.T;
    this.tri = { x: this.x, y: this.y, z: this.z, n, ...this.plochyPri(this.x, this.z, 5, this.y - 4, this.y + 4) }; return this.tri.T;
  }
  /** T = plochy, na ktorých sa dá stáť, S = steny, do r metrov od bodu medzi výškami Y0 a Y1 */
  plochyPri(x0, z0, r, Y0, Y1) {
    const { world } = this.h, T = [], S = [], X0 = x0 - r, X1 = x0 + r, Z0 = z0 - r, Z1 = z0 + r, bb = new THREE.Box3(), p = [0, 1, 2].map(() => new THREE.Vector3());
    for (let i = Math.floor(X0 / C) - 1; i <= Math.floor(X1 / C) + 1; i++) for (let j = Math.floor(Z0 / C) - 1; j <= Math.floor(Z1 / C) + 1; j++) {
      const G = world.loaded.get(i + ',' + j); if (!G) continue; G.updateWorldMatrix(true, true); /* práve pridaný model ešte nemusí mať miesto */ G.traverse((o) => {
        if (!o.isMesh || o.isInstancedMesh || !o.geometry.attributes.position || o.parent.userData.lampy /* svetlo lampy na zemi nie je podlaha */) return; const g = o.geometry, P = g.attributes.position, I = g.index; if (!g.boundingBox) g.computeBoundingBox(); bb.copy(g.boundingBox).applyMatrix4(o.matrixWorld); if (bb.max.x < X0 || bb.min.x > X1 || bb.max.z < Z0 || bb.min.z > Z1 || bb.min.y > Y1 || bb.max.y < Y0) return;
        const m = I ? I.count : P.count; const R = rozsah(o); for (let k = 0; k + 2 < m; k += 3) { if (k % (BL * 3) === 0) { const w = k / BL * 2; if (R[w] > X1 || R[w + 1] < X0 || R[w + 2] > Y1 || R[w + 3] < Y0 || R[w + 4] > Z1 || R[w + 5] < Z0) { k += BL * 3 - 3; continue; } }
          for (let q = 0; q < 3; q++) p[q].fromBufferAttribute(P, I ? I.getX(k + q) : k + q).applyMatrix4(o.matrixWorld); const [a, b, c] = p; if (Math.min(a.x, b.x, c.x) > X1 || Math.max(a.x, b.x, c.x) < X0 || Math.min(a.z, b.z, c.z) > Z1 || Math.max(a.z, b.z, c.z) < Z0) continue;
          const D = (b.z - c.z) * (a.x - c.x) + (c.x - b.x) * (a.z - c.z); const nx = (b.y - a.y) * (c.z - a.z) - (b.z - a.z) * (c.y - a.y), nz = (b.x - a.x) * (c.y - a.y) - (b.y - a.y) * (c.x - a.x), nl = Math.hypot(nx, D, nz); if (nl > 0.1 && Math.abs(D) < 0.3 * nl) { S.push([a.x, a.y, a.z, b.x, b.y, b.z, c.x, c.y, c.z]); continue; } if (Math.abs(D) < 1e-6 || Math.abs(D) < 0.7 * nl) continue; T.push([a.x, a.y, a.z, b.x, b.y, b.z, c.x, c.y, c.z, D]); }
      });
    }
    return { T, S };
  }
  /** vzdialenosť bodu od steny staničného modelu (najviac 1 m); stena = zvislá plocha vo výške pása aj hrude, stĺpik a zábradlie ňou nie je */
  odSteny(x, z, y = this.y) {
    this.plochy(); let a = 1, b = 1, c = 1, d = 1; const n = !(this.h.vylez && this.h.vylez()); for (const t of this.tri.S) { if (Math.min(t[0], t[3], t[6]) > x + 1 || Math.max(t[0], t[3], t[6]) < x - 1 || Math.min(t[2], t[5], t[8]) > z + 1 || Math.max(t[2], t[5], t[8]) < z - 1) continue; a = Math.min(a, odRezu(t, x, z, y + 0.9)); b = Math.min(b, odRezu(t, x, z, y + 1.3)); if (n) { c = Math.min(c, odRezu(t, x, z, y + 0.6, 0.25)); d = Math.min(d, odRezu(t, x, z, y + 1.1, 0.25)); } } return Math.min(Math.max(a, b), Math.max(c, d)); // druhá dvojica: nízky múrik po pás, vyšší než nástupište
  }
  /** bráni ceste z [x, z] do [X, Z] stena modelu? Kto pri nej už stojí, môže od nej odísť. */
  cezStenu(x, z, X, Z, y = this.y) { const d = this.odSteny(X, Z, y); return d < 0.28 && d < this.odSteny(x, z, y) - 1e-4; }
  /** z výšky y na h by hráč spadol (estakáda, oporný múr, strmý násyp): z okraja nevykročí. Kto už padá, toho nedrží. */
  hrana(h, y = this.y) { if (h > y - PAD) return false; const m = Math.max(PAD, (this.h.vylez && this.h.vylez() || 0) + 0.15); if (h > y - m) return false; if (!(this.vy > 0)) return true; const g = this.podlaha(this.x, this.z, y); return g !== null && h < g - m; }
  /** staničná budova bez stien aspoň z jednej strany: prístrešok, podjazd, kryté nástupište. Pod strechu sa dá vojsť, steny strážia trojuholníky modelu. */
  otvorena(b) {
    if (!b.pts) return false; if (b.otv !== undefined) return b.otv; const { world } = this.h, B = world.buildings.filter((q) => q.st === b.st && q.pts && Math.hypot(q.c[0] - b.c[0], q.c[1] - b.c[1]) < q.r + b.r + 60), X = B.flatMap((q) => [q.c[0] - q.r - 1, q.c[0] + q.r + 1]), Z = B.flatMap((q) => [q.c[1] - q.r - 1, q.c[1] + q.r + 1]), X0 = Math.min(...X), X1 = Math.max(...X), Z0 = Math.min(...Z), Z1 = Math.max(...Z), y = b.y + 1.9, U = [], bb = new THREE.Box3(), p = [0, 1, 2].map(() => new THREE.Vector3());
    for (const G of world.loaded.values()) { G.updateWorldMatrix(true, true); G.traverse((o) => {
      if (!o.isMesh || o.isInstancedMesh || !o.geometry.attributes.position) return; const g = o.geometry, P = g.attributes.position, I = g.index; if (!g.boundingBox) g.computeBoundingBox(); bb.copy(g.boundingBox).applyMatrix4(o.matrixWorld); if (bb.max.x < X0 || bb.min.x > X1 || bb.max.z < Z0 || bb.min.z > Z1 || bb.min.y > y || bb.max.y < y) return;
      const m = I ? I.count : P.count; const R = rozsah(o); for (let k = 0; k + 2 < m; k += 3) { if (k % (BL * 3) === 0) { const w = k / BL * 2; if (R[w] > X1 || R[w + 1] < X0 || R[w + 2] > y || R[w + 3] < y || R[w + 4] > Z1 || R[w + 5] < Z0) { k += BL * 3 - 3; continue; } } for (let q = 0; q < 3; q++) p[q].fromBufferAttribute(P, I ? I.getX(k + q) : k + q).applyMatrix4(o.matrixWorld); const s = rez([p[0].x, p[0].y, p[0].z, p[1].x, p[1].y, p[1].z, p[2].x, p[2].y, p[2].z], y); if (s) U.push(s); }
    }); }
    if (!U.length) return false; // model ešte nie je dokreslený
    for (const q of B) { const V = U.filter((s) => Math.min(s[0], s[2]) < q.c[0] + q.r + 1 && Math.max(s[0], s[2]) > q.c[0] - q.r - 1 && Math.min(s[1], s[3]) < q.c[1] + q.r + 1 && Math.max(s[1], s[3]) > q.c[1] - q.r - 1); q.otv = false; if (!V.length) continue; for (let i = 0, j = q.pts.length - 1; i < q.pts.length; j = i++) { const A = q.pts[j], C = q.pts[i], l = Math.hypot(C[0] - A[0], C[1] - A[1]); let n = 0, st = 0; for (let d = 0.25; d < l; d += 0.5) { const x = A[0] + (C[0] - A[0]) * d / l, z = A[1] + (C[1] - A[1]) * d / l; if (B.some((w) => w !== q && odBudovy(w, x, z) < 0.6)) continue; n++; if (V.some((s) => odUsecky(s, x, z) < 0.6)) st++; } if (n > 3 && st < n * 0.25) q.otv = true; } }
    return b.otv;
  }
  /** najvyššia plocha, na ktorú sa z výšky y dá stúpiť; null = stena alebo priveľký schod */
  podlaha(x, z, y, model = true) {
    const { world, land, net, ces } = this.h, a = land.t && land.at(x, z), N = []; let np = null, t = a ? a[0] + 0.03 : null; const d = net.near(x, z, 3.1);
    if (d < 3.1) { const r = net.yNear(x, z, 4); if (r !== null && Math.abs(r - y) < 2.6) { const p = world.crossings.some((c) => Math.abs(c.x - x) < 6 && Math.abs(c.z - z) < 6) ? r + 0.02 : r - 0.17 - Math.max(0, d - 1.95) * 0.39; if (t !== null && t > r + 2.2) return d < 2.5 ? p : null; /* tunel */ if (t !== null && d <= 1.95 && t < r + 0.5) t = Math.min(t, p); N.push(p); } }
    const VY = this.h.vylez && this.h.vylez() || VYLEZ;
    for (const p of world.platforms) { const q = p.rows[p.rows.length >> 1]; if (p.rows.length < 2 || Math.abs(q[0] - x) + Math.abs(q[1] - z) > ces.os(p).L + 40) continue; const n = ces.naPerone(p, x, z, 0.1); if (!n) continue; const h = ces.miesto(p, n[0], 0, this._m || (this._m = {})).y; if (h > y + VY && h < y + 1.9) return null; /* bok vysokého nástupišťa je stena, dovnútra sa nevojde */ if (h > y + KROK && h <= y + VY) np = h; else N.push(h); }
    for (const { ob: [X, Z, ux, uz, a0, b0, c0, d0], y: h } of world.dlazby || []) { const dx = x - X, dz = z - Z, u = dx * ux + dz * uz, w = -dx * uz + dz * ux; if (u >= a0 && u <= b0 && w >= c0 && w <= d0) N.push(h); }
    if (land.t) for (const M of land.mosty.pri(x, z)) { if (!M.V || !(M.Yk || M.Y)) continue; const e = land.mosty.bod(M, x, z), r = (M.rampa || 0) + 0.5; if (e[0] < M.w / 2 + 0.3 && e[2] > -r && e[2] < M.L + r) N.push(e[1] + 0.05); }
    { const P = this.plocha(x, z); if (P) N.push(P.y); }
    let n = null; for (const h of N) if (h <= y + KROK && (n === null || h > n)) n = h; if (t !== null && t <= y + KROK && (n === null || t > n)) n = t;
    if (np !== null && (n === null || np > n)) n = np;
    if (model) for (const q of this.plochy()) { const [ax, ay, az, bx, by, bz, cx, cy, cz, D] = q, u = ((bz - cz) * (x - cx) + (cx - bx) * (z - cz)) / D, w = ((cz - az) * (x - cx) + (ax - cx) * (z - cz)) / D; if (u < -1e-4 || w < -1e-4 || u + w > 1.0001) continue; const h = u * ay + w * by + (1 - u - w) * cy; if (h <= y + SCHOD && h > y - 3 && (n === null || h > n)) n = h; }
    if (n === null) return t === null ? y : null; return t !== null && t > y + KROK && n < t - KROK && !N.length ? null : n;
  }
  /** doska plošiny pod bodom X, Z: { w, i, p = poloha, y = výška vo svete, z } alebo null; m = o koľko od kraja */
  plocha(X, Z, m = 0) {
    for (const q of this.L) { const d = q.w && q.w.vd; if (!d || !d.pl) continue; for (let i = 0; i < d.pl.length; i++) { if (d.pl[i] < 0.42) continue; const e = q.w.t.dvv[i], D = doska(d.pl[i], d.py[i]), l = this.miestne(q, X, Z), x = l.x * e.s; if (x < D.x0 + (m ? 0.1 : 0) || x > D.x1 - m || Math.abs(l.z - e.z - D.z) > D.sz - m) continue; return { w: q.w, i, p: d.pl[i], y: q.G.localToWorld(v.set(l.x, D.y, l.z)).y }; } } return null;
  }
  /** plošina, na ktorej hráč práve stojí */
  naPlosine() { const P = this.on && !this.vo && this.plocha(this.x, this.z); return P && Math.abs(P.y - this.y) < 0.4 ? P : null; }
  /** nestojí tu dom ani vozidlo? */
  volne(x, z) { if (this.h.land.t && !this.h.podStrieskou(x, z) && this.h.land.vDome(x, z, 0.35, (b) => this.otvorena(b))) return false; for (const q of this.L) { if (Math.abs(q.G.position.y - this.y) > 3.2) continue; const m = this.miestne(q, x, z); if (Math.abs(m.x) < 1.78 && Math.abs(m.z) < q.L + 0.25) return false; } for (const c of this.A || []) { if (Math.abs(c.y - this.y) > 2.2) continue; const dx = x - c.x, dz = z - c.z, s = Math.sin(c.a), k = Math.cos(c.a); if (Math.abs(dx * s + dz * k) < this.h.polAuta(c.k) + 0.3 && Math.abs(dx * k - dz * s) < 1.2) return false; } return true; }

  // ---------------------------------------------------------------- von a dnu
  /** čo má urobiť jeden kláves na všetko: true = nastúpiť, vystúpiť alebo vojsť do budovy, false = dvere, sedadlo, rozhovor */
  ponuka() { if (!this.vo) this.L = this.vozidla(); const [, b, rec] = this.popis(); return !!b && !rec; }
  /** v cudzom vlaku stojí pri voľnom sedadle a nie pri dverách */
  priSedadle() { const w = this.vo; if (!w || w.ws || w.von) return false; const o = w.car ? w.V.voz[w.car - 1] : w.V.loko.osob ? this.G() : null; if (!o || Dvere.vnutri(o, w.x, w.z, w.car ? w.V.vys : w.cab.vys)) return false; return !!(w.car ? w.V.volne(w.x, w.z) : w.cab.volne && w.cab.volne(w.x, w.z)); }
  /** kláves O: podľa miesta vystúpi alebo nastúpi */
  von() {
    const { S, toast, vlak, cab, spec } = this.h; if (!S.run || S.sleduj || S.havaria || this.caka) return; if (this.ziada) { this.ziada = null; return toast('Žiadosť je zrušená.'); } if (this.auto) return this.auto.von(); if (this.on && !this.vo) { const a = this.h.auto(this.x, this.z, this.y); if (a) return a.vojdi(); const b = this.h.budova(this.x, this.z); if (b) return b.vojdi(); } if (this.on) return this.vo ? this.vystup() : this.nastup();
    const on = this.h.online(); if (S.online && on && on.cp && on.cp.zav) return toast('Počas pretekov z vlaku nevystúpiš.'); if (Math.abs(S.v) > 0.05) return toast('Vystúpiť môžeš, až keď vlak stojí.'); if (this.h.drzi()) return toast('Počkaj, kým sa skončí zásah.');
    const G = vlak.car ? vlak.voz[vlak.car - 1].G : this.h.diel(), K = cab(), sp = spec(), z = vlak.car ? S.wz : S.sit >= 0 ? K.seats[S.sit].z : S.wz, D = vlak.car ? vlak.dvereZ(vlak.car) : sp.osob && S.sit < 0 ? sp.osob.dvere.concat(sp.osob.dvere.map((q) => -q)) : [z];
    const vz = vlak.car ? vlak.voz[vlak.car - 1] : sp.osob && S.sit < 0 ? { G } : null; if (vlak.car) vlak.vstup(0); S.power = 0; S.tract = 0; S.emerg = false; S.brake = 10; S.ws = null; S.sit = S.flip > 0 ? 0 : 1; this.on = true; this.vo = null; this.vonku(); this.poloz(G, this.strana ? [z] : D, z); this.zaSebou(vz);
    toast(this.h.touch ? 'Si vonku, vlak stojí zabrzdený. Kruhom vľavo dole chodíš, potiahnutím za jeho okraj bežíš.' : `Si vonku, vlak stojí zabrzdený: W A S D = chôdza, Shift = beh, <b>${this.h.klaves()}</b> = otvoriť dvere, nastúpiť, vojsť do budovy, K = späť do svojho rušňa, C = pohľad.`);
  }
  vonku() { const { S, app } = this.h; S.view = 4; app.dataset.view = 4; app.classList.add('mt-walk', 'mt-peso'); this.tL = 0; this.tN = 0; this.tri = null; this.way = null; this.h.zmena(); }
  /** postaví hráča vedľa vozidla G k dverám najbližším k miestu z, radšej na nástupište */
  poloz(G, D, z) {
    if (this.strana) { this.L = this.vozidla(); const q = this.L.find((k) => k.G === G && k.w), k = q && Dvere.kde(q.w, this.strana, z), d = k && q.w.vd; /* vykročil na plošinu vysunutú vo výške podlahy */ if (d && k.w.t.dvv[k.i].pl && d.pl[k.i] > 0.44 && d.pl[k.i] < 0.6) { const e = k.w.t.dvv[k.i], O = doska(d.pl[k.i], d.py[k.i]), p = G.localToWorld(v.set(e.s * O.x, O.y, e.z + O.z)); this.kde = null; Object.assign(this, { x: p.x, y: p.y, z: p.z, oko: p.y, vy: 0, dk: 0.8, tri: null, px: p.x, pz: p.z }); const a = G.localToWorld(v.set(0, 0, e.z + O.z)); this.pa = this.h.look.yaw = kam(this.x - a.x, this.z - a.z); this.h.toast('Stojíš na zdvíhacej plošine. ' + (this.h.touch ? 'Tlačidlom' : 'Klávesom ' + this.h.klaves()) + ' ju spustíš na zem a znova zdvihneš.'); return; } }
    G.updateMatrixWorld(true); const zd = D.reduce((a, b) => (Math.abs(b - z) < Math.abs(a - z) ? b : a)), y = G.position.y; let n = null; this.x = G.position.x; this.y = y + 0.5; this.z = G.position.z; this.L = this.vozidla();
    for (const s of this.strana ? [this.strana] : [1, -1]) for (const o of [2.25, 2.7, 3.1, 3.5, 3.8]) { const p = G.localToWorld(v.set(s * o, 0, zd)), X = p.x, Z = p.z, h = this.podlaha(X, Z, y + 0.6), N = h > y - 0.6 && this.naPerone(X, Z, 0), k = (h === null ? -40 : 0) + (this.volne(X, Z) ? 0 : -20) + (h > y + 0.15 ? 10 : N ? 5 : 0) + (h !== null && h < y - 2.5 ? -8 : 0) + (this.h.net.near(X, Z, 9) < 1.9 ? -5 : 0); if (o > 2.25 && !N) continue; /* širšia medzera k nástupišťu */ if (!n || k > n.k) n = { k, X, Z, h, s }; }
    this.kde = { s: n.s, z: zd }; this.x = n.X; this.z = n.Z; this.y = n.h === null ? y : n.h; this.vy = 0; this.h.look.yaw = kam(this.x - G.position.x, this.z - G.position.z); { const a = G.localToWorld(v.set(0, 0, zd)); this.h.look.yaw = kam(this.x - a.x, this.z - a.z); } this.h.look.pitch = this.tretia ? -0.08 : 0; this.pa = this.h.look.yaw; this.px = this.x; this.pz = this.z; this.dk = 0.8; this.tri = null;
  }
  /** dvere vozňa, ktorými hráč prešiel, sa otvoria a po chvíli zatvoria; ktoré otvoril sám, ostanú */
  zaSebou(w) { const k = this.kde, d = w && k && Dvere.kde(w, k.s, k.z, 1.2), D = this.h.dvere; if (d && !D.otvorene(d.w, d.i)) D.prepni(d.w, d.i, true, 3.5); }
  /** vykročil otvorenými dverami na stranu s */
  vykroc(s) { this.strana = s; this.von(); this.strana = 0; }
  /** dvere, pred ktorými stojí na zemi: { w, i, m } */
  priDverach(p = this.pri()) { if (!p || !this.osobny(p.q) || Math.abs(p.q.v) > 0.05) return null; const k = Dvere.kde(p.q.car ? p.q.w : p.q, p.x < 0 ? -1 : 1, p.z, 1.1); return k && { ...k, p, dz: Math.max(0, Math.abs(p.z - k.z) - ((k.w.t.dvv[k.i].hw || 0.55) - 0.55)) }; }
  /** stojí tesne pred zatvorenými dverami? Vtedy majú prednosť pred ľuďmi naokolo */
  preDvere(p) { const d = this.priDverach(p); return d && d.dz < 0.8 && p.d < 1.2 && !this.h.dvere.otvorene(d.w, d.i) ? d : null; }
  /** čo sa dá spraviť na tomto mieste, pre lištu dole */
  popis() {
    if (this.auto) return this.auto.znutra && this.auto.let ? ['', ''] /* v lete by názov zakrýval prístroj */ : this.auto.popis(); if (this.ziada) return [`Čakám, či ťa ${this.ziada.meno} pustí, ešte ${Math.max(1, Math.ceil(this.ziada.s))} s`, 'Zrušiť žiadosť']; if (this.caka) return [this.potom ? 'Klopeš na dvere rušňa…' : 'Presadáš, chvíľu počkaj…', '']; if (this.vo) { const w = this.vo, st = Math.abs(this.rych()) < 0.05; if (w.von) return ['Vlak ' + w.cislo + ' zvonku' + (st ? ', stojí' : ', ' + Math.round(Math.abs(this.rych()) * 3.6) + ' km/h'), 'Dovnútra', 1]; if (w.lezi) return ['Ležíš, vlak ' + w.cislo + (st ? ' stojí' : ' ide ' + Math.round(Math.abs(this.rych()) * 3.6) + ' km/h'), 'Vstať', 1]; if (w.ws && w.car && w.V.lozko(w.ws.x, w.ws.z)) return ['Sedíš na lôžku', 'Ľahnúť si', 1]; if (!this.h.touch && this.priSedadle()) return ['Vlak ' + w.cislo + (st ? ', stojí' : ', ' + Math.round(Math.abs(this.rych()) * 3.6) + ' km/h'), 'Sadnúť si', 1]; return [(w.car || this.cest() ? 'Vlak ' : 'V rušni vlaku ') + w.cislo + (st ? ', stojí' : ', ' + Math.round(Math.abs(this.rych()) * 3.6) + ' km/h'), st ? 'Vystúpiť' : '']; }
    { const P = this.naPlosine(); if (P) return ['Zdvíhacia plošina', P.w.vd.ur[P.i] === 1 ? 'Hore' : 'Dole', 1]; } { const b = this.h.budova(this.x, this.z); if (b) return [b.meno, 'Vojsť dnu']; } { const a = this.h.auto(this.x, this.z, this.y); if (a) return [a.meno, a.co]; } const p = this.pri(), o = this.zivot && this.zivot.kto, dp = this.preDvere(p); if (dp) return ['Dvere vozňa' + (p.q.typ === 'moj' || !p.q.cislo ? '' : ', vlak ' + p.q.cislo), 'Otvoriť', 1]; if (o && (!p || o.d < p.d)) return [o.meno, 'Osloviť', 1]; if (!p && (this.cest() || this.h.tajne())) return ['', '']; if (!p) return ['Tvoj vlak: ' + this.h.dist(Math.hypot(this.h.loko.x - this.x, this.h.loko.z - this.z)), '']; const q = p.q, m = q.typ === 'moj';
    if (Math.abs(q.v) > 0.05) return ['Vlak ' + (q.cislo || '') + ' ide, počkaj, kým zastaví', '']; if (q.typ === 'odst' && !this.priDverach(p)) return q.rusen && this.cest() ? ['Odstavený rušeň', ''] : q.rusen ? ['Prázdny rušeň ' + q.rusen.slice(1), 'Presadnúť'] : this.osobny(q) ? ['Odstavený vozeň', 'Nastúpiť'] : ['Odstavené vozne', ''];
    { const d = this.priDverach(p); if (d && !this.h.dvere.otvorene(d.w, d.i)) return ['Dvere vozňa' + (m || !q.cislo ? '' : ', vlak ' + q.cislo), 'Otvoriť', 1]; }
    if (this.osobny(q)) return [m ? 'Tvoj vlak' : 'Vlak ' + q.cislo + this.kamIde(q), 'Nastúpiť']; if (q.lok) return m ? ['Tvoj rušeň', 'Nastúpiť'] : this.prazdny(q) ? ['Opustený vlak, hráč ' + q.cislo, 'Presadnúť'] : ['Rušeň vlaku ' + q.cislo + this.kamIde(q), 'Požiadať rušňovodiča']; return [m ? 'Tvoj vlak, nákladný vozeň' : 'Nákladný vozeň', ''];
  }
  kamIde(q) { const T = q.g && q.g.T, Z = T && T.Z && T.Z[T.Z.length - 1], s = Z && this.h.net.stations[Z.st]; return s ? ', smer ' + s.name : ''; }
  prazdny(q) { return q.typ === 'hrac' && q.q.rezim === 'online' && !q.q.d.rob && !q.q.d.zav && (q.q.d.nec || 0) >= NECINNY; }
  /** hrajú misiu v tomto vlaku už dvaja a ja medzi nich nepatrím? */
  plna(id) { const on = this.h.online(), x = on && on.hraci.find((h) => h.id === id); return !!x && misiaPlna(x, on.cfg.id); }
  nastup() {
    this.L = this.vozidla(); const { toast, esc, S, vlak, look, app } = this.h, p = this.pri(); if (!p) return toast('Tu nie je vlak, do ktorého by sa dalo nastúpiť. Príď k nemu bližšie.'); const q = p.q; if (q.typ === 'hrac' && this.plna(q.id)) return toast(PLNA); if (Math.abs(q.v) > 0.05) return toast('Vlak ešte ide. Nastúpiš, až keď zastaví.');
    if (this.cest() && !this.osobny(q) && q.typ !== 'hrac') return toast(q.lok ? 'Do rušňa cestujúci nesmú. Nastúp do vozňa.' : 'Do tohto vozňa sa nastúpiť nedá.'); if (!this.cest() && q.typ === 'odst' && q.rusen) return this.presadni(q); if (!this.cest() && this.prazdny(q) && q.lok) return this.presadni(q);
    if (q.typ === 'moj') {
      if (q.lok && !q.spec.osob) return this.spat('Si späť na stanovišti rušňovodiča.'); if (!this.osobny(q)) return toast('Do nákladného vozňa sa nastúpiť nedá. Rušeň je na čele vlaku.');
      this.dnu(() => { S.sit = -1; app.classList.add('mt-walk'); if (q.car) { vlak.vstup(q.car); const n = this.nastupDv(q, p); S.wx = n.x; S.wz = n.z; look.yaw = n.yaw; } else { const K = this.h.cab(), sek = q.sek > 1 ? q.sek : (S.flip > 0 ? q.sek : 1 - q.sek); if (K.dvojity) K.nastavSek(sek); const n = this.nastupDv(q, p, K); S.wx = n.x; S.wz = n.z; look.yaw = n.yaw; } look.pitch = 0; }); this.h.snd.dvere(1, 1); return toast('Nastúpil si do svojho vlaku. Klávesom K si sadneš na stanovište.'); }
    if (this.osobny(q)) return this.vojdi(q, p.z, p); if (!q.lok) return toast('Do tohto vozňa sa nastúpiť nedá.');
    // rušeň s rušňovodičom: treba sa opýtať
    if (q.typ === 'hrac') { this.ziada = { id: q.id, s: ODPOVED, meno: q.cislo }; this.h.online().posli({ typ: 'nastup', komu: q.id, text: '' }); return toast('Pýtaš sa rušňovodiča <b>' + esc(q.cislo) + '</b>, či ťa pustí do rušňa…'); }
    this.caka = 1.6; toast('Klopeš na dvere rušňa…'); this.potom = () => { const g = this.h.ai.V.get(q.id), T = q.g.T, C = T && this.h.casy(T), i = C && C.find((c) => c.od > Date.now()), n = i ? i.od - Date.now() : 1e9; if (g !== q.g || !g.ok || Math.abs(g.v || 0) > 0.05) return toast('Vlak sa už pohol, nestihol si nastúpiť.'); if (n < 12000) return toast('<b>Rušňovodič:</b> Prepáč, kolega, práve odchádzame.'); const zvez = () => { if (!this.on || this.vo || this.h.ai.V.get(q.id) !== q.g || Math.abs(q.g.v || 0) > 0.05) return toast('Vlak sa už pohol, nestihol si nastúpiť.'); this.vojdi(q, 0); toast('<b>Rušňovodič:</b> Zveziem ťa, kolega. Ničoho sa nedotýkaj.'); }; if (n < 40000) return zvez(); const on = this.h.online(), cp = this.h.S.online && on && on.cp && !on.cp.hotovo ? on.cp : null; this.h.pytaj('Rušňovodič vlaku ' + q.cislo, 'Nastúp, kolega. Chceš ho viesť ty, alebo sa len zvezieš?' + (cp ? ` Ak ho prevezmeš, tvoja jazda ${cp.cislo} sa skončí bez odmeny.` : ''), () => { if (this.on && !this.vo) this.presadni(q, 1); }, zvez, ['Prevziať vlak', 'Len sa zviezť', 'Preberám vlak, kolega.', 'Len sa zveziem.']); };
  }
  odpoved(m, ano) { const z = this.ziada; if (!z || m.od !== z.id) return; this.ziada = null; const { toast, esc } = this.h; if (!ano) return toast('Rušňovodič <b>' + esc(m.meno) + '</b> ťa do rušňa nepustil.', 'bad'); if (!this.on || this.vo) return; this.L = this.vozidla(); const p = this.pri(); if (!p || p.q.typ !== 'hrac' || p.q.id !== m.od || Math.abs(p.q.v) > 0.05) return toast('Rušňovodič ťa pustil, ale nestojíš pri jeho vlaku.'); this.vojdi({ ...p.q, car: 0, lok: 1, sek: 0, spec: p.q.V.loko }, 0); toast('Rušňovodič <b>' + esc(m.meno) + '</b> ťa pustil do rušňa.', 'ok'); }
  /** vnútro cudzieho rušňa alebo motorovej jednotky */
  kabina(rus) { if (!this.kabiny.has(rus)) { const r = this.h.najdi(rus); if (!r) return null; this.kabiny.clear(); this.kabiny.set(rus, r.interier()); } return this.kabiny.get(rus); }
  /** miesto vo vozni hneď za dverami, ktorými nastúpil */
  nastupDv(q, p, K) { const s = p.x < 0 ? -1 : 1, k = p.x === undefined ? null : Dvere.kde(q.car ? q.w : q, s, p.z, 99); if (K) { const c = K.salon, x = k && [0.95, 0.8, 0.65, 0.5].find((a) => K.can(s * a, k.z)); if (!x) return { x: c.x, z: c.z, yaw: Math.PI }; this.kde = { s, z: k.z }; this.zaSebou(q); return { x: s * x, z: k.z, yaw: s * Math.PI / 2 }; } if (!k) { const z = q.V.pred(q.car); return { x: 0, z: p.z < 0 ? -z : z, yaw: p.z < 0 ? Math.PI : 0 }; } { const h = k.w.t.dvv[k.i].hw; this.kde = { s, z: h ? Math.max(k.z - h + 0.4, Math.min(k.z + h - 0.4, p.z)) : k.z }; } this.zaSebou(q.w); return { x: s * 0.95, z: this.kde.z, yaw: s * Math.PI / 2 }; }
  vojdi(q, z, p) {
    const { look, toast, snd } = this.h, o = { typ: q.typ, id: q.id, g: q.g, V: q.V, L: q.Lo, car: 0, cab: null, flip: q.flip || 1, cislo: q.cislo || 'odstavené vozne', x: 0, z: 0, ws: null, rv: q.v, oci: this.dnuT ? 0 : 1 }; look.pitch = 0;
    if (q.car) { o.car = q.car; q.V.vstup(q.car); q.V.zvuk = this.h.vlak.zvuk; const n = this.nastupDv(q, p || { z }); o.x = n.x; o.z = n.z; look.yaw = n.yaw; }
    else { const K = o.cab = this.kabina(q.rus); if (!K) return toast('Do tohto rušňa sa nastúpiť nedá.'); if (q.spec.osob) { if (K.dvojity) K.nastavSek(q.sek > 1 ? q.sek : o.flip > 0 ? q.sek : 1 - q.sek); const n = this.nastupDv(q, p || {}, K); o.x = n.x; o.z = n.z; look.yaw = n.yaw; } else { const i = o.flip > 0 ? 0 : 1, s = K.standAt[i]; if (K.dvojity) K.nastavSek(i); o.x = s.x; o.z = s.z; look.yaw = i ? Math.PI : 0; } posadDnu(K, q.typ === 'odst' ? null : q.Lo, o.flip > 0 ? 0 : 1); }
    this.vo = o; this.tP = 0; snd.dvere(1, 1); this.h.zmena(); if (this.osobny(q)) toast('Si vo vlaku <b>' + this.h.esc(o.cislo) + '</b>' + this.h.esc(this.kamIde(q)) + '. ' + (this.cest() ? (this.h.touch ? 'Sadnúť si môžeš na každé voľné miesto.' : `<b>${this.h.klaves()}</b> pri sedadle = sadnúť si, C = pohľad.`) : `Lístok ako rušňovodič nepotrebuješ. <b>${this.h.klaves()}</b> pri sedadle = sadnúť si, pri dverách = vystúpiť, keď vlak stojí.`));
  }
  G() { const w = this.vo; if (w.car) return w.V.voz[w.car - 1].G; const s = w.cab.sek || 0; return s > 1 ? stredne(w.L)[s - 2].body : w.cab.dvojity && s !== (w.flip > 0 ? 0 : 1) ? w.L.par.body : w.L.body; }
  rych() { const w = this.vo; return !w ? 0 : w.typ === 'ai' ? w.g.v || 0 : w.typ === 'hrac' ? ((this.h.online().hraci.find((q) => q.id === w.id) || { d: { v: 0 } }).d.v || 0) : 0; }
  zije() { const w = this.vo, on = this.h.online(); return w.typ === 'ai' ? this.h.ai.V.get(w.id) === w.g && w.g.ok && !w.g.vrak : w.typ === 'hrac' ? !!on && on.duchovia.get(w.id) === w.g : this.h.spr.vsetky.includes(w.V); }
  /** skok z miesta aj z behu (medzerník). Postava sa zdvihne len na pohľad, poloha pre steny, ploty, dvere a misie ostáva na zemi, takže sa ním nikam nedá dostať. */
  skoc() { if (!this.on || this.vo || this.auto || this.pad > 0 || this.caka || this.drzY > 0 || this.sk > 0 || this.vy > 0 || !this.h.S.run) return; this.skv = 3; this.sk = 1e-4; this.skN = this.skN % 250 + 1; /* počítadlo vidia ostatní hráči (src/online.js, src/spoluhraci.js) */ const s = this.h.snd; if (s && s.skok) s.skok(0); }
  vys() { return this.vo || this.auto ? 0 : this.sk; }
  /** z cudzieho vlaku von */
  vystup() { const w = this.vo; if (Math.abs(this.rych()) > 0.05) return this.h.toast('Vlak ide. Vystúpiš, až keď zastaví.'); const G = this.G(), o = !w.car && w.V.loko.osob, D = w.car ? w.V.dvereZ(w.car) : o ? o.dvere.concat(o.dvere.map((q) => -q)) : [w.z]; const vz = w.car ? w.V.voz[w.car - 1] : o ? { G } : null; this.opust(); this.vonku(); this.poloz(G, this.strana ? [w.z] : D, w.z); this.zaSebou(vz); this.h.snd.dvere(1, 1); this.h.toast('Vystúpil si z vlaku ' + this.h.esc(w.cislo) + '.'); }
  opust() { const w = this.vo; if (!w) return; this.dnuPrec(); this.skry(true); if (w.car) { w.V.vstup(0); for (const g of w.V.spr) if (g.parent) g.parent.remove(g); } this.vo = null; }
  /** vozidlo, v ktorom hráč je, sa zvonku nekreslí */
  skry(vid) { const w = this.vo; if (!w) return; if (w.car) { w.V.voz.forEach((q, i) => { q.G.visible = vid || i !== w.car - 1; }); } else { w.L.body.visible = vid; for (const b of w.L.bogies) b.visible = vid; } }
  /** vlak zmizol (skončil jazdu, odpojil sa, stiahol sa z trate) */
  vyhod() {
    const { toast } = this.h, w = this.vo; this.opust(); this.vonku(); const n = this.naPeron(); toast('Vlak ' + this.h.esc(w.cislo) + ' skončil jazdu, vystúpil si' + (n ? ' v stanici <b>' + this.h.esc(n.s.name) + '</b>' : '') + '.');
  }
  /** postaví hráča na nástupište najbližšej stanice */
  naPeron(st = -1) {
    const { net, world, ces } = this.h; let n = st >= 0 ? { d: 1e3, s: net.stations[st], i: st } : null; if (!n) net.stations.forEach((s, i) => { const d = Math.hypot(s.x - this.x, s.z - this.z); if (!n || d < n.d) n = { d, s, i }; });
    if (n) { const p = world.platforms.filter((q) => q.st === n.i && q.rows.length > 1)[0], m = p && ces.miesto(p, ces.os(p).L / 2, 0, {}); if (m) { Object.assign(this, { x: m.x, y: m.y, z: m.z, oko: m.y, px: m.x, pz: m.z, dk: 0.8 }); if (this.cest()) { const O = ces.os(p).O, o = O[O.length >> 1]; this.pa = this.h.look.yaw = kam(-o.az, o.ax); this.h.look.pitch = -0.08; } } else if (n.d > 60) { this.x = n.s.x + 6; this.z = n.s.z + 6; const y = net.yNear(this.x, this.z, 60); this.y = y ?? this.y; } } this.tri = null; return n;
  }
  /** poloha pre uloženie jazdy: miesto, výška, smer; vn = cestoval v cudzom vlaku */
  uloz() { if (!this.on) return null; const r = this.h.net.raw; return { x: +(r.lon + this.x / r.kx).toFixed(6), y: +(r.lat - this.z / r.ky).toFixed(6), v: +(this.y + r.h0).toFixed(2) /* nadmorská výška: začiatok h0 je v každej hre iný */, a: +(this.h.look.yaw % 6.2832).toFixed(2), vn: this.vo ? 1 : 0 }; }
  /** hráč skončil ako chodec: postaví ho presne tam, kde bol, vlastný vlak stojí zabrzdený */
  obnov(x, z, y, a) {
    const { S, vlak, look } = this.h; if (this.on) this.dnu(); if (vlak.car) vlak.vstup(0); Object.assign(S, { v: 0, power: 0, tract: 0, brake: 10, emerg: false, ws: null, sit: S.flip > 0 ? 0 : 1 }); this.on = true; this.vo = null; this.vonku(); Object.assign(this, { x, y, z, vy: 0, L: [], pa: a, px: x, pz: z, dk: 0.8, oko: y, drzY: 2.5 }); look.yaw = a; look.pitch = this.tretia ? -0.08 : 0;
  }
  /** z chôdze vonku dnu; f = kam sa hráč postaví, musí to byť známe skôr, než sa rozhodne, či ostane chytená myš */
  dnu(f) { const { S, app } = this.h; if (this.auto) this.h.zAuta(); this.opust(); this.on = false; this.caka = 0; this.ziada = this.potom = null; S.view = 0; app.dataset.view = 0; app.classList.remove('mt-peso', 'mt-walk'); if (f) f(); this.h.zmena(); }
  /** späť na vlastné stanovište */
  spat(t) { const { S, look } = this.h; this.dnu(); S.sit = S.flip > 0 ? 0 : 1; look.yaw = look.pitch = 0; if (t) this.h.toast(t); }
  /** nová jazda, havária, menu */
  zrus() { if (this.on) this.spat(''); }

  // ---------------------------------------------------------------- prestup do prázdneho rušňa
  /** prevezme iný vlak (prázdny rušeň, opustený vlak hráča alebo stojaci vlak automatiky); q = vozidlo z vozidla().
   *  Pôvodný vlak hráča nikdy nie je dôvod na odmietnutie: vlak z cestovného poriadku prevezme automatika, iný ostane stáť, a čo sa na trati nechať nedá, odvezie iný rušňovodič. */
  async presadni(q, iste) {
    const { spr, S, toast, esc } = this.h, on = spr.h.online(), hr = this.h.online(), cp = S.online && hr && hr.cp && !hr.cp.hotovo ? hr.cp : null; if (q.typ === 'odst' && String(q.id)[0] === 'd') return toast('Vlak sa práve odpája, skús to o chvíľu.');
    const dov = this.h.posun() ? 'Do iného rušňa presadneš, až keď skončíš posun.' : spr.h.povol(!!cp); if (dov) return toast(dov);
    const o = q.typ === 'odst' ? q.V : spr.cudzie().find((u) => u.c.typ === q.typ && u.c.id === q.id); if (!o) return toast(q.typ === 'ai' ? 'Vlak sa už pohol, nestihol si ho prevziať.' : 'K tomuto rušňu sa teraz nedá dostať.'); if (q.typ === 'ai' && o.c.dovod) return toast(esc(o.c.dovod)); const ids = q.typ === 'odst' ? o.voz.map((w) => w.t.m.id) : o.ids, i = q.typ === 'odst' ? q.car - 1 : 0; if (i && i !== ids.length - 1) return toast('Tento rušeň je zaradený uprostred vlaku, odtiaľ sa jazdiť nedá.');
    const rus = ids[i].slice(1).toLowerCase(), r = this.h.najdi(rus), u = spr.sRusnom(this.h.vlak, this.h.loco(), this.h.model().id); if (!r) return toast('Tento rušeň sa riadiť nedá.');
    if (cp && !iste && performance.now() - (this.iste || -1e9) > 9000) { this.iste = performance.now(); return toast(`Jazda vlaku <b>${esc(cp.cislo)}</b> sa ti tým skončí bez odmeny${cp.gvd ? ' a vlak prevezme automatika' : ', vlak ostane stáť tu'}. Ak chceš presadnúť, stlač to ešte raz.`); } this.iste = 0;
    const auto = !!(cp && cp.gvd), nechaj = !auto && u.ids.length <= NAJ && u.ids.every((k) => spr.h.zname(k)); // inak vlak odvezie automatika alebo iný rušňovodič
    const [X, Y] = spr.h.zemepis(this.h.loco().body.position), stary = nechaj && { voz: u.ids, nl: u.nakl, P: u.P.slice(-60).map((p) => [p.e, p.d]), e: u.H.e, s: +u.H.s.toFixed(2), d: u.H.d, x: X, y: Y }, novy = this.otoc(o, i, ids); let id = 'm' + ++spr.n; const sta = String(o.id || '')[0] === 'p' ? +String(o.id).slice(1) : 0;
    if (on) {
      this.caka = 30; const vz = String(o.id || '')[0] === 'v' ? +String(o.id).slice(1) : 0; let vzate = 0; try { if (q.typ === 'ai') await on.api({ akcia: 'voznegvd', gvd: q.id }); else if (q.typ === 'hrac') await on.api({ akcia: 'voznehrac', hrac: q.id }); else if (sta) await on.api({ akcia: 'voznestan', stan: sta }); else if (vz) await on.api({ akcia: 'voznevezmi', vozne: vz }); vzate = 1; if (stary) id = 'v' + (await on.api({ akcia: 'voznenechaj', d: stary, ver: spr.h.ver })).id; } catch (e) {
        this.caka = 0; if (q.typ === 'ai' && vzate) spr.h.odtiahnuty({ typ: 'ai', id: q.id }); if (vzate && sta) on.api({ akcia: 'voznestan', stan: sta, vrat: 1 }).catch(() => {}); if (vzate && vz && o.j) on.api({ akcia: 'voznenechaj', d: { ...o.j, x: +(o.j.x ?? X), y: +(o.j.y ?? Y) }, ver: spr.h.ver }).catch(() => {}); return toast(esc(e.message), 'bad'); } this.caka = 0; if (vz) spr.vzate.set('v' + vz, performance.now()); if (!S.run || !this.on) return; }
    if (cp) await hr.uvolni(); if (sta) spr.bral.add(sta); if (q.typ === 'odst') spr.zmaz(o.id); else spr.h.odtiahnuty({ typ: q.typ, id: q.id }); this.dnu(); this.h.vymen(r.id, novy, !!sta); if (stary) { spr.postav(id, stary); if (id[0] === 'v') spr.nove = { id, t: performance.now() }; else { spr.nech = true; spr.opusteny(id); } }
    toast(`Si v rušni <b>${esc(r.nazov)}</b>. ` + (auto ? `Vlak ${esc(cp.cislo)} prevzala automatika.` : stary ? 'Tvoj pôvodný vlak ostal stáť, vrátiť sa doň môžeš rovnako. Ak bude zavadzať na trati, odvezú ho.' : 'Tvoj pôvodný vlak odviezol iný rušňovodič.'), 'ok');
  }
  /** súprava o (H je predné spriahadlo) tak, aby rušeň i bol na čele: { voz, P, H } */
  otoc(o, i, ids) { const cis = (p) => ({ e: p.e, d: p.d }), nl = o.nakl ?? o.nl ?? ''; if (!i) return { voz: ids.slice(1), nl: nl.slice(1), P: o.P.map(cis), H: { e: o.H.e, s: o.H.s, d: o.H.d } }; const w = o.voz[o.voz.length - 1], K = o.at(w.D + w.z.len / 2), P = o.P.slice(Math.max(0, o.P.indexOf(K.p))).map(cis).reverse().map((p) => ({ e: p.e, d: -p.d })); return { voz: ids.slice(0, -1).reverse(), nl: [...nl.slice(0, -1)].reverse().join(''), P, H: obrat(K) }; }

  /** stojí hráč na nástupišti? */
  naPerone(x = this.x, z = this.z, m = 0.4) { const { ces, world } = this.h; return world.platforms.some((p) => { const q = p.rows[p.rows.length >> 1]; return p.rows.length > 1 && Math.abs(q[0] - x) + Math.abs(q[1] - z) < ces.os(p).L + 40 && !!ces.naPerone(p, x, z, m); }); }

  // ---------------------------------------------------------------- každý snímok
  /** f, r = chôdza vpred a vpravo, beh 0/1 */
  krok(dt, f, r, beh, noc) {
    if (this.el && !this.on && !this.el.hidden) { this.el.hidden = true; this.pk = ''; } if (!this.on) return void this.postava(dt); const { S } = this.h; S.power = 0; if (this.caka > 0) { this.caka -= dt; if (this.caka <= 0) { this.caka = 0; const p = this.potom; this.potom = null; if (p) p(); } } if (this.ziada && (this.ziada.s -= dt) <= 0) { const m = this.ziada.meno; this.ziada = null; this.h.toast('Rušňovodič <b>' + this.h.esc(m) + '</b> neodpovedal. Skús to znova alebo si vyber iný vlak.'); }
    if (this.drzY > 0) { this.drzY -= dt; this.tri = null; this.postava(dt); return; } // po návrate počká, kým sa dokreslí okolie
    if ((this.tN += dt) > 0.2) { this.tN = 0; this.panel(); } if (this.auto) { this.auto.krok(dt, f, r); this.postava(dt); return; } /* šoféruje alebo sa vezie autom, src/auto.js */ if (this.pad > 0) { this.pad = Math.max(0, this.pad - dt); f = r = 0; } /* zasiahnutý leží */ if (this.caka && !this.vo) f = r = 0; if (this.vo) { if (!this.zije()) return this.vyhod(); /* vlak práve zmizol, postava nemá v čom stáť */ this.postava(dt); return this.vnutri(dt, f, r, beh, noc); }
    if ((this.tL -= dt) <= 0) { this.tL = 0.35; this.L = this.vozidla(); }
    for (const q of this.L) { if (Math.abs(q.G.position.y - this.y) > 3.2) continue; const m = this.miestne(q), s = m.x < 0 ? -1 : 1; const od = this.vid.get(q.G), zije = od !== undefined && performance.now() - od > 600; if (od === undefined) this.vid.set(q.G, performance.now()); /* vlak, ktorý sa zjavil priamo na hráčovi, ho len odsunie */ if (Math.abs(m.x) > 1.7 || Math.abs(m.z) > q.L + 0.2) continue; if (Math.abs(q.v) > 1.4 && zije && this.h.zrazeny && !(this.pad > 0) && (Math.abs(m.x) < 1.4 || ((f || r) && !this.naPerone()))) return this.h.zrazeny(Math.abs(q.v)); const p = q.G.localToWorld(v.set(s * 2.1, 0, m.z)); this.x = p.x; this.z = p.z; if (Math.abs(q.v) > 0.3 && performance.now() - (this.tU || 0) > 4000) { this.tU = performance.now(); this.h.snd.hit(0.4, 80); this.h.toast('Pozor, vlak! Na poslednú chvíľu si uskočil. Drž sa ďalej od kraja.', 'bad'); } }
    if (f || r) {
      const l = Math.hypot(f, r), d = (beh ? 5 : 1.9) * Math.min(1, l) * Math.min(dt, 0.1), n = Math.ceil(d / 0.25), yaw = this.h.look.yaw, s = Math.sin(yaw), c = Math.cos(yaw), dx = (-s * f + c * r) / l * d / n, dz = (-c * f - s * r) / l * d / n, stoji = this.volne(this.x, this.z), pl = this.h.ploty(), NP = this.naPlosine(), hore = NP && NP.p < 0.97;
      for (let i = 0; i < n; i++) { let ok = 0; for (const [a, b] of [[dx, dz], [dx, 0], [0, dz]]) { if (!a && !b) continue; const X = this.x + a, Z = this.z + b; if ((stoji && !this.volne(X, Z)) || this.cezStenu(this.x, this.z, X, Z) || cezPlot(pl, this.x, this.z, X, Z) || (hore && !this.plocha(X, Z, 0.16))) continue; const h = this.podlaha(X, Z, this.y); if (h === null || this.hrana(h)) continue; this.x = X; this.z = Z; ok = 1; if (h > this.y) this.y = h; break; } if (!ok) { if (this.vkroc(dx, dz)) return; break; } this.krm += d / n; }
      if (this.krm > (beh ? 1.25 : 0.75)) { this.krm = 0; if (!(this.sk > 0)) this.h.krokZvuk(beh); } this.bob += d * (beh ? 4.6 : 7.4); }
    if (this.sk > 0) { this.sk += this.skv * dt; this.skv -= 9.8 * dt; if (this.sk <= 0) { this.sk = this.skv = 0; const s = this.h.snd; if (s && s.skok) s.skok(1); else this.h.krokZvuk(true); } }
    const h = this.podlaha(this.x, this.z, this.y) ?? (this.h.land.t && this.h.land.at(this.x, this.z) ? this.podlaha(this.x, this.z, this.y + 60, false) : null); /* bez terénu ostane, kde je */ if (h !== null) { if (this.y > h + 0.02) { this.vy = Math.min(20, this.vy + 9.8 * dt); this.y = Math.max(h, this.y - this.vy * dt); } else { this.y = h; this.vy = 0; } } this.oko = (this.oko ?? this.y) + (this.y - (this.oko ?? this.y)) * Math.min(1, dt * 14); if (Math.abs(this.oko - this.y) > 1.5) this.oko = this.y; this.way = null; this.postava(dt);
  }
  /** ide priamo do otvorených dverí vozňa → nastúpi */
  vkroc(dx, dz) { const NP = this.naPlosine(); if (NP && NP.p > HORE + 0.02 && NP.p < 0.97) return false; const d = this.priDverach(); if (!d || !this.h.dvere.otvorene(d.w, d.i) || d.dz > 0.75 || Math.abs(d.p.x) > 2.4 || (d.w.vd && d.w.vd.o[d.i] < 0.6)) return false; const m = this.miestne(d.p.q, this.x + dx * 9, this.z + dz * 9); if (Math.abs(d.p.x) - Math.abs(m.x) < Math.hypot(dx, dz) * 9 * 0.55) return false; this.nastup(); return !this.on || !!this.vo; }
  vnutri(dt, f, r, beh, noc) {
    const w = this.vo, { look } = this.h; if (!this.zije()) return this.vyhod(); const G = this.G(), ox = this.x, oz = this.z; this.x = G.position.x; this.y = this.oko = G.position.y; this.z = G.position.z;
    { const dx = this.x - ox, dz = this.z - oz, l = Math.hypot(dx, dz); if (l > 0.02 && l < 20) { this.way = []; for (let n = 0; n < 4500; n += 150) this.way.push([this.x + dx / l * n, this.z + dz / l * n, n]); } }
    if (w.car && w.V.osob) { const c = U.uCas.value; w.V.update(dt, this.h.cam, noc, { car: w.car, x: w.x, z: w.z }); U.uCas.value = c; } if ((!f && !r) || w.ws || w.von) return;
    const can = w.car ? (x, z) => w.V.can(x, z) : w.V.loko.osob ? (x, z) => w.cab.can(x, z) || Dvere.von(G, x, z, w.cab.vys) : w.cab.can, l = Math.hypot(f, r), d = (beh ? 2.6 : 1.5) * Math.min(1, l) * dt / l, s = Math.sin(look.yaw), c = Math.cos(look.yaw), dx = (-s * f + c * r) * d, dz = (-c * f - s * r) * d, uz = w.car && w.V.voz[w.car - 1].t.m.mostik ? (this.ulicka ||= new Ulicka()).krok(can, w.x, w.z, dx, dz, d * l) : null; /* úzke vozne Korytničky: obíde rám dverí a lavicu */ for (const [a, b] of uz ? [[uz[0] - w.x, uz[1] - w.z]] : [[dx, dz], [dx, 0], [0, dz]]) if (can(w.x + a, w.z + b)) { w.x += a; w.z += b; this.krm += l * d; this.bob += d * 8.6; if (this.krm > 0.72) { this.krm = 0; this.h.snd.hit(0.1, 60); } break; }
    if ((w.car || w.V.loko.osob) && Math.abs(w.x) > 1.45) { const s = w.x < 0 ? -1 : 1; this.strana = s; this.vystup(); this.strana = 0; if (this.vo) w.x = s * 1.2; return; }
    if (!w.car) { const a = G.rotation.y, n = prejdi(w.cab, w.z); if (n !== null) { this.skry(true); w.z = n; look.yaw += a - this.G().rotation.y; } return; }
    if (Math.abs(w.z) > w.V.pol(w.car)) { const n = w.car + Math.sign(w.z); if (n >= 1 && n <= w.V.osob) { w.z = w.V.prechod(w.car, n, w.z); this.skry(true); w.V.vstup(n); w.car = n; look.yaw += G.rotation.y - w.V.voz[n - 1].G.rotation.y; } else w.z = Math.sign(w.z) * (w.V.pol(w.car) - 0.05); }
  }
  /** rozhovor s rušňovodičom, ktorý hráča vezie */
  rec2() { const w = this.vo, T = w.g && w.g.T, v = Math.abs(this.rych()) * 3.6, L = ['Sedadlo je moje, kolega, ale výhľad máš rovnaký.', v > 5 ? `Ideme ${Math.round(v)} km/h, na tejto trati to viac nepustí.` : 'Čakáme na odchod, chvíľu to potrvá.', 'Tento rušeň poznám ako vlastné topánky.', 'Hlavne sleduj návestidlá, to je celé umenie.']; if (T) L.push('Vlak ' + this.h.esc(w.cislo) + this.h.esc(this.kamIde({ g: w.g })) + '. Zvládneme to načas.'); this.rN = ((this.rN || 0) + 1) % L.length; return '<b>Rušňovodič:</b> ' + L[this.rN]; }
  /** kláves L v cudzom vlaku: sadnúť si, vstať, sprievodca */
  sadni() {
    if (this.auto) return; const w = this.vo, { toast, look } = this.h; if (!w) { this.L = this.vozidla(); { const P = this.naPlosine(); if (P) { const hore = P.w.vd.ur[P.i] === 1; if (P.w.vd.drzi[P.i]) return void toast('Plošinu práve potrebuje cestujúci na vozíku.'); this.h.dvere.uroven(P.w, P.i, hore ? 1 : 0); this.tN = 1; return void toast(hore ? 'Plošina ide hore, drž sa zábradlia.' : 'Plošina ide dole.'); } } const p = this.pri(), d = this.priDverach(p), k = this.zivot && this.zivot.kto; if (d && (!k || k.d >= p.d || this.preDvere(p))) { if (d.w.vd && d.w.vd.drzi[d.i]) return void toast('Práve tu nastupuje alebo vystupuje cestujúci na vozíku.'); const o = this.h.dvere.prepni(d.w, d.i); if (o && d.w.t.dvv[d.i].pl) this.h.dvere.uroven(d.w, d.i, 0); this.tN = 1; return void toast(d.w.t.dvv[d.i].pl ? (o ? 'Dvere sa otvárajú a spustí sa plošina, odstúp.' : 'Plošina sa skladá, potom sa dvere zatvoria.') : o ? 'Dvere sa otvárajú, vojdi dnu.' : 'Dvere sa zatvárajú.'); } if (!this.zivot || !this.zivot.oslov()) toast('Nikto pri tebe nestojí. Osloviť môžeš cestujúcich, okoloidúcich, výpravcu aj záchranárov.'); return; } if (w.von) return this.zvonku(0); if (w.ws && w.car && !w.lezi && w.V.lozko(w.ws.x, w.ws.z)) return this.lahni(); w.lezi = null; if (w.ws) { const s = w.ws; w.ws = null; if (!w.car) { const p = w.cab.vstan(s); w.x = p.x; w.z = p.z; return; } for (const [dx, dz] of [[0, 0.45], [0, -0.45], [0.5, 0.45], [-0.5, 0.45], [0.5, -0.45], [-0.5, -0.45], [0.8, 0.45], [-0.8, 0.45], [0.8, -0.45], [-0.8, -0.45], [1.1, 0.45], [-1.1, 0.45], [1.1, -0.45], [-1.1, -0.45]]) if (w.V.can(s.x + dx, s.z + dz)) { w.x = s.x + dx; w.z = s.z + dz; return; } const O = w.V.voz[w.car - 1].t.m.os; w.x = O[O.length >> 1][1]; w.z = s.z; return; }
    if (w.car || w.V.loko.osob) { const k = Dvere.vnutri(w.car ? w.V.voz[w.car - 1] : this.G(), w.x, w.z, w.car ? w.V.vys : w.cab.vys); if (k) { if (Math.abs(this.rych()) > 0.05) return toast('Počas jazdy sú dvere zablokované. Otvoríš ich, až keď vlak zastaví.'); if (k.w.vd && k.w.vd.drzi[k.i]) return toast('Práve tu nastupuje alebo vystupuje cestujúci na vozíku.'); const o = this.h.dvere.prepni(k.w, k.i); if (o && k.w.t.dvv[k.i].pl) { this.h.dvere.uroven(k.w, k.i, 1); return toast('Dvere sa otvárajú a vysunie sa plošina. Keď zastane, vykroč na ňu.'); } return toast(o ? 'Dvere sa otvárajú, vykroč von.' : 'Dvere sa zatvárajú.'); } }
    if (w.car) { const c = w.V.con; if (w.typ !== 'odst' && c.car === w.car && Math.hypot(c.x - w.x, c.z - w.z) < 1.5) return toast(this.cest() ? '<b>Sprievodca:</b> Dobrý deň, príjemnú cestu. Pokojne si sadnite.' : '<b>Sprievodca:</b> Dobrý deň, kolega. Rušňovodiči lístok nepotrebujú, pokojne si sadnite.'); }
    const q = w.car ? w.V.volne(w.x, w.z) : w.cab.volne && w.cab.volne(w.x, w.z); if (this.h.vagon.oslov(q ? q.d : 9)) return; if (!q) return toast(w.car || w.cab.volne ? 'Tu nie je voľné miesto.' : this.rec2()); w.ws = q; look.yaw = q.ry; look.pitch = 0; if (w.car && w.V.lozko(q.x, q.z)) toast('Sedíš na lôžku. ' + (this.h.touch ? 'Tlačidlom ešte raz' : 'E ešte raz') + ' = ľahnúť si.');
  }

  // ---------------------------------------------------------------- pohľad
  kamera(cam, cabCam, fov) {
    const { look } = this.h, w = this.vo; cam.fov = fov; if (this.auto) return this.auto.kamera(cam, cabCam); if (!w) {
      cam.quaternion.setFromEuler(eu.set(look.pitch, look.yaw, 0, 'YXZ')); const y = (this.oko ?? this.y) + this.vys(); if (!this.tretia) { this.dk = 0; cam.position.set(this.x, y + (this.pad > 0 ? OKO - 1.3 * lezi(LEZAT - this.pad) : OKO) + Math.sin(this.bob) * 0.022, this.z); return; }
      // z tretej osoby: kamera za chrbtom, pred domom, vlakom a terénom sa priblíži
      const cp = Math.cos(look.pitch), fx = -Math.sin(look.yaw) * cp, fy = Math.sin(look.pitch), fz = -Math.cos(look.yaw) * cp, rx = Math.cos(look.yaw) * (this.bokK ?? 0.42), rz = -Math.sin(look.yaw) * (this.bokK ?? 0.42), bod = (d) => [this.x - fx * d + rx * Math.min(1, d / 1.5), y + 1.6 - fy * d + 0.12 * d, this.z - fz * d + rz * Math.min(1, d / 1.5)]; let m = this.dl;
      this.plochy(); const [kx, ky, kz] = bod(this.dl), ax = Math.min(this.x, kx) - 0.6, bx = Math.max(this.x, kx) + 0.6, az = Math.min(this.z, kz) - 0.6, bz = Math.max(this.z, kz) + 0.6, ay = Math.min(y + 1.6, ky) - 0.1, by = Math.max(y + 1.6, ky) + 0.1, S = this.tri.S.filter((t) => Math.min(t[0], t[3], t[6]) < bx && Math.max(t[0], t[3], t[6]) > ax && Math.min(t[2], t[5], t[8]) < bz && Math.max(t[2], t[5], t[8]) > az && Math.min(t[1], t[4], t[7]) < by && Math.max(t[1], t[4], t[7]) > ay); for (let d = 0.4; d < this.dl; d += 0.3) { const q = bod(d); if (this.prekaza(...q) || S.some((t) => odRezu(t, q[0], q[2], q[1]) < 0.2)) { m = Math.max(0.2, d - 0.35); break; } } this.dk = m < this.dk ? m : this.dk + (m - this.dk) * 0.08; cam.position.set(...bod(this.dk)); return; }
    if (w.von) { // vezie sa a pozoruje vlak zvonku
      const g = this.G().position, d = this.dv || (this.dv = 24), cp = Math.cos(look.pitch), land = this.h.land; this.skry(true); cam.position.set(g.x + Math.sin(look.yaw) * cp * d, g.y + 2.4 - Math.sin(look.pitch) * d, g.z + Math.cos(look.yaw) * cp * d); if (land.t) cam.position.y = Math.max(cam.position.y, land.y(cam.position.x, cam.position.z, -99) + 1.5, g.y + 0.6); cam.lookAt(g.x, g.y + 2.2, g.z); return; }
    const G = this.G(), K = w.cab; if (K && K.vodic) K.vodic.visible = (!K.dvojity || (K.sek || 0) === K.vodicSek) && !(w.typ === 'hrac' && this.h.vstal(w.id)); const s = w.ws, y = s ? (w.car ? s.y ?? PODLAHA : s.y ?? K.F ?? PODLAHA) + 1.2 : (w.car ? w.V.podl(w.x, w.z) + OKO : K.eyeStand + (K.vyska ? K.vyska(w.z, w.x) : 0)) + Math.sin(this.bob) * 0.018, l = w.lezi && hlavaLezi(w.lezi); this.skry(false);
    if (!!s !== w.sed) { w.sed = !!s; w.oci = s || this.dnuT ? 0 : 1; w.dk = 0.6; } const t = !l && this.tretDnu(w) && this.zaChrbtom(w, s ? s.x : w.x, y, s ? s.z : w.z);
    cabCam.far = 70; cabCam.fov = fov; if (l) cabCam.position.set(...l); else if (t) cabCam.position.set(...t); else cabCam.position.set(s ? s.x : w.x, y, s ? s.z : w.z); cabCam.quaternion.setFromEuler(eu.set(look.pitch - 0.05, look.yaw, 0, 'YXZ')); cabCam.updateProjectionMatrix(); cam.position.copy(cabCam.position).applyQuaternion(G.quaternion).add(G.position); cam.quaternion.copy(G.quaternion).multiply(cabCam.quaternion);
  }
  /** ľahne si tam, kde sedí: na lôžko alebo na tri voľné sedadlá; false = nie je kam */
  lahni() { const w = this.vo, l = w && w.car && w.ws && w.V.lah(w.ws); if (!l) return false; w.lezi = l; this.h.look.yaw = l.uh; this.h.look.pitch = 0.12; this.h.toast('Ležíš. ' + (this.h.touch ? 'Tlačidlom vstaneš.' : 'E = vstať, C = vlak zvonku.')); return true; }
  /** pohľad na vlak zvonku, kým sa v ňom hráč vezie */
  zvonku(on) { const w = this.vo, { look } = this.h; if (!w || !!w.von === !!on) return; if (on) { w.von = [look.yaw, look.pitch]; look.yaw = this.G().rotation.y + 2.4; look.pitch = -0.22; this.h.toast('Vlak vidíš zvonku. ' + (this.h.touch ? 'Ťahaním sa rozhliadaš, tlačidlom sa vrátiš dovnútra.' : 'Myšou sa rozhliadaš, kolieskom priblížiš, C = späť dovnútra.')); } else { [look.yaw, look.pitch] = w.von; w.von = null; } this.tN = 1; }
  /** je v bode dom, vozidlo alebo zem? */
  prekaza(x, y, z) { const { land } = this.h; if (land.t && y < land.y(x, z, -1e9) + 0.25) return true; if (!this.h.podStrieskou(x, z) && this.h.land.hit(x, y, z, x, y, z, 0.25, (b) => this.otvorena(b))) return true; for (const q of this.L) { const g = q.G.position.y; if (y < g - 0.3 || y > g + 4.4) continue; const m = this.miestne(q, x, z); if (Math.abs(m.x) < 1.75 && Math.abs(m.z) < q.L + 0.3) return true; } return false; }
  /** kláves C: z tretej osoby alebo z vlastných očí */
  pohlad() { if (this.auto) return this.auto.pohlad(); const w = this.vo; if (w && !w.lezi && priestor(w)) { /* za chrbtom, z vlastných očí, vlak zvonku */ if (w.von) { this.zvonku(0); w.oci = 0; if (!w.ws) this.dnuPohlad(1); } else if (!w.oci && !w.ws) { w.oci = 1; this.dnuPohlad(0); } else return this.zvonku(1); w.dk = 0.6; return this.h.toast(w.oci || w.ws ? 'Pohľad z vlastných očí.' : 'Pohľad z tretej osoby.'); } if (this.vo) return this.zvonku(!this.vo.von); this.tretia = this.tretia ? 0 : 1; this.h.store.set('pesoPohlad', this.tretia); this.h.toast(this.tretia ? 'Pohľad z tretej osoby, kolieskom kameru priblížiš alebo oddiališ.' : 'Pohľad z vlastných očí.'); }
  /** koliesko myši */
  priblizenie(k) { if (this.auto) return this.auto.priblizenie(k); if (this.vo && this.vo.von) { this.dv = Math.max(8, Math.min(90, (this.dv || 24) * k)); return true; } if (this.vo || !this.tretia) return false; this.dl = Math.max(1.8, Math.min(9, this.dl * k)); return true; }
  // ---------------------------------------------------------------- vlastná postava vo vozni: cestujúci, sprievodca aj rušňovodič, ktorý chodí po vlaku
  tretDnu(w) { return !!w && !w.von && !w.lezi && !w.ws && !w.oci && priestor(w); } // pri sedení by kamera bola v operadle alebo v stene, v strojovni rušňa na ňu nie je miesto
  /** zapamätá si, či sa vo vlaku pozerá spoza chrbta */
  dnuPohlad(on) { this.dnuT = on ? 1 : 0; this.h.store.set('vlakPohlad', this.dnuT); }
  /** rušňovodič chodí po vlastnom vlaku: jeho miesto v rovnakom tvare ako this.vo, inak null */
  vMojom() { const { S, vlak } = this.h; if (!S.run || this.on || S.view !== 0 || S.sit >= 0 || S.ws || S.lezi || S.rv || (this.h.druhy && this.h.druhy())) return null; const w = Object.assign(this.mw, { car: vlak.car, V: vlak, cab: this.h.cab(), x: S.wx, z: S.wz, oci: this.dnuT ? 0 : 1 }); return priestor(w) ? w : null; }
  /** kamera za chrbtom vo vlastnom vlaku, y = výška očí; null = vlastné oči */
  vMojomKamera(y) { const w = this.vMojom(); return w && !w.oci ? this.zaChrbtom(w, w.x, y, w.z) : null; }
  /** C pri chôdzi vlastným vlakom: spoza chrbta, vlastné oči, potom vlak zvonku; false = pohľad prepne hra ako v kabíne. spat = z vlaku zvonku sa vrátil dnu */
  vMojomPohlad(spat) { const w = this.vMojom(); if (!w || (!spat && w.oci)) return false; this.dnuPohlad(spat); w.dk = 0.6; this.h.toast(spat ? 'Pohľad z tretej osoby.' : 'Pohľad z vlastných očí.'); return true; }
  /** miesto kamery za postavou vo vozni v súradniciach vozňa; stena, dvere a strop ju priblížia, null = niet miesta */
  zaChrbtom(w, x, y, z) {
    const { look } = this.h, L = w.car ? w.V.pol(w.car) - 0.4 : (w.V.loko || this.h.spec()).len / 2, S = w.car ? w.V.voz[w.car - 1].seats || [] : null, volne = (a, b) => Math.abs(a) < 1.2 && Math.abs(b) < L && (w.car ? w.V.can(a, b) || S.some((q) => Math.abs(q.x - a) < 0.55 && Math.abs(q.z - b) < 0.7) : w.cab.can(a, b) || !!(w.cab.volne && w.cab.volne(a, b))), vys = w.V.vys, cp = Math.cos(look.pitch), sx = Math.sin(look.yaw) * cp, sz = Math.cos(look.yaw) * cp; let m = 0;
    for (let d = 0.25; d <= 1.9; d += 0.15) { if (!volne(x + sx * d, z + sz * d)) break; m = d; } if (w.car) w.V.vys = vys; w.dk = m < w.dk ? m : (w.dk || 0) + (m - (w.dk || 0)) * 0.1; const d = w.dk; if (d < 0.6) return null; return [x + sx * d, Math.min(y + 0.42, Math.max(y - 0.5, y + 0.1 + 0.13 * d - Math.sin(look.pitch) * d)), z + sz * d];
  }
  dnuPrec() { if (this.figD) this.figD.G.removeFromParent(); }
  postavaDnu(dt) {
    const w = this.vo || this.vMojom(), ci = this.odev(); if (!this.tretDnu(w) || !(w.dk > 0.6)) return this.dnuPrec(); if (this.figD && this.figD.ci !== ci) { this.dnuPrec(); this.figD = null; } if (!this.figD) { const G = new THREE.Group(), st = postava(HM, this.podoba(ci)); if (ci === 3) this.odevM.pridaj(st, HM); G.add(st); this.figD = { G, st, ci, f: 0, w: 0, t: 0, x: 0, z: 0, a: 0 }; }
    const F = this.figD, x = w.x, z = w.z, R = w.car ? w.V.voz[w.car - 1].I : w.cab.scene; if (!R) return this.dnuPrec(); if (F.G.parent !== R) { R.add(F.G); F.x = x; F.z = z; F.a = this.h.look.yaw; } const dx = x - F.x, dz = z - F.z, l = Math.hypot(dx, dz), v = l < 1 ? l / Math.max(dt, 1e-3) : 0; F.x = x; F.z = z;
    const ciel = v > 0.2 ? kam(dx, dz) : F.a, e = Math.atan2(Math.sin(ciel - F.a), Math.cos(ciel - F.a)); F.a += e * Math.min(1, dt * 10); F.f += (l < 1 ? l : 0) * 4.2; F.w += ((v > 0.2 ? 1 : 0) - F.w) * Math.min(1, dt * 8); F.t += dt;
    F.G.position.set(x, w.car ? w.V.podl(x, z) : w.cab.eyeStand - OKO + (w.cab.vyska ? w.cab.vyska(z, x) : 0), z); F.G.rotation.y = F.a; F.st.userData.hyb(F.f, F.w, F.t);
  }
  /** vlastná postava vonku v uniforme, cestujúci v civilnom oblečení, policajt v policajnej uniforme */
  postava(dt) {
    this.postavaDnu(dt); const ci = this.odev(); if (this.fig && this.figC !== ci) { this.fig.removeFromParent(); this.fig.traverse((m) => { if (m.isMesh) m.geometry.dispose(); }); this.fig = null; } this.figC = ci; const vid = this.on && !this.vo && !this.auto && this.tretia && this.dk > 0.75; if (!vid) { if (this.fig) this.fig.visible = false; return; } if (!this.fig) { this.mat = HV; this.fig = postava(this.mat, this.podoba(ci)); if (ci === 3) this.odevM.pridaj(this.fig, this.mat); this.fig.traverse((m) => { if (m.isMesh) m.castShadow = true; }); this.h.scene.add(this.fig); }
    const G = this.fig, dx = this.x - (this.px ?? this.x), dz = this.z - (this.pz ?? this.z), l = Math.hypot(dx, dz), v = l / Math.max(dt, 1e-3); this.px = this.x; this.pz = this.z; if (l < 3) { if (v > 0.2) { let e = kam(dx, dz) - this.pa; while (e > Math.PI) e -= 6.283185; while (e < -Math.PI) e += 6.283185; this.pa += e * Math.min(1, dt * 11); } this.pf += l * (v > 3.2 ? 2.7 : 4.2); } else this.pa = this.h.look.yaw;
    this.pw += ((v > 0.2 ? (v > 3.2 ? 1.6 : 1) : 0) - this.pw) * Math.min(1, dt * 9); this.pt += dt; G.visible = true; G.position.set(this.x, (this.oko ?? this.y) + this.vys(), this.z); G.rotation.order = 'YXZ'; G.rotation.set(this.vys() > 0 ? -0.16 : v > 3.2 ? -0.13 : 0, this.pa, 0); G.userData.hyb(this.pf, this.pw, this.pt); if (this.pad > 0) { const k = lezi(LEZAT - this.pad); G.rotation.x = -k * 1.5708; G.position.y += k * 0.14; } /* padne dopredu, ku kamere by ho nebolo vidno */ else if (this.mieri) this.mieri(G);
  }
  /** ide vlak, v ktorom sa hráč vezie, tunelom? */
  tunel() { const w = this.vo, V = w && w.V, l = V && V.H, E = l && this.h.net.edges[l.e]; return E && E.tu.some((q) => l.s > q[0] && l.s < q[1]) ? 1 : 0; }

  // ---------------------------------------------------------------- lišta (ostatných hráčov kreslí spoluhraci.js)
  panel() { const e = this.el || (this.el = this.h.panel(() => (this.rec ? this.sadni() : this.von()))), [t, b, rec] = this.popis(), kl = this.h.touch ? '' : ' (' + (this.h.klavesB ? this.h.klavesB(rec) : this.h.klaves()) + ')', k = t + '|' + b + kl; if (e.hidden !== !t) e.hidden = !t; if (k === this.pk) return; this.pk = k; this.rec = rec; e.querySelector('b').textContent = t; const B = e.querySelector('button'); B.hidden = !b; B.textContent = b + kl; }
  /** je pri hráčovi niečo, čo sa dá použiť? */
  maUkon() { return !!this.el && !this.el.hidden && !this.el.querySelector('button').hidden; }
}
