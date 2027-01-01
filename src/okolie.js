// Podrobné okolie stanice uložené v databáze (tabuľka mytn_stanice): parkovisko s autami, zastávka, chodníky, stĺpy, prechody, nápisy.
import { prechod } from './cesta-stanica.js';
import * as THREE from 'three';
import { Stavbar as Builder } from './build.js';
import { Flota, FARBY } from './auta.js';
import { textMat } from './world.js';
import { rng, hash2 } from './nature.js';
import { popriKolaji } from './odsun.js';
import { obsad, PARK, PriDomoch } from './parkuju.js';
import { cislo, miesto } from './plan-aut.js';
import { STAVBY } from './modely/stavby/index.js';
import { ram, vysadba, postav } from './pred-stanicou.js';
import { stromyMiest } from './stromy-miesta.js';
import { chlad } from './dav-model.js';
import { veci } from './veci.js';
import { lampy } from './svetla.js';
import { naVozovke, polSirky, hlbka, novaZem, usad } from './auto-tvar.js';
import { DRUHY } from './vozidla.js';

const FA = { green: [0.36, 0.47, 0.30], yellow: [0.66, 0.56, 0.30], white: [0.72, 0.71, 0.67], red: [0.5, 0.2, 0.15], blue: [0.3, 0.4, 0.55], brown: [0.4, 0.3, 0.2], grey: [0.5, 0.5, 0.49], gray: [0.5, 0.5, 0.49], orange: [0.68, 0.42, 0.22], pink: [0.68, 0.5, 0.47], beige: [0.66, 0.6, 0.48] };

const ZNOVA = [15000, 40000, 90000]; // rýchle opakovania robí stahuj.js, toto sú neskoršie pokusy o okolie stanice, keď ani tie nepomohli
/** dvere predlohy stanice vo svete [x, z, polovica šírky] */
const dvereVo = (m, net) => { const L = Math.hypot(...m.os), ux = m.os[0] / L, uz = m.os[1] / L, X = net.X(m.p[0]), Z = net.Z(m.p[1]); return m.vchody.map(([d, k, u, w]) => { const [a, b] = d === 'N' || d === 'S' ? [u, k] : [k, u]; return [X + a * ux - b * uz, Z + a * uz + b * ux, w / 2]; }); };
const NIC = { prek: [], stojan: null };
/** sklon auta podľa terénu pod kolesami; Y(x, z) = výška */
const naklon = (c, Y) => { const s = -Math.sin(c.a), k = -Math.cos(c.a), h = (a, b) => Y(c.x + s * a - k * b, c.z + k * a + s * b); c.p = Math.atan2(h(1.4, 0) - h(-1.4, 0), 2.8); c.r = Math.atan2(h(0, 0.78) - h(0, -0.78), 1.56); };

export class Okolie {
  constructor(scene, net, land) { Object.assign(this, { scene, net, land }); this.d = new Map(); land.okolie = this; this.fl = new Flota(scene, 420); this.doma = new PriDomoch(net, land); }
  reset() { for (const o of this.d.values()) if (o.G) this.scene.remove(o.G); this.d.clear(); this.fl.clear(); this.doma.reset(); this.kde = this.cam = null; this.land.extra = null; this.land.over = []; this.land.vysadba = []; this.land.sadene = []; }
  /** stiahne okolie zo servera, keď sa vlak blíži k stanici */
  near(zoz, x, z, r) {
    const jobs = []; for (const nm in zoz) { if (this.d.has(nm)) continue; const st = this.net.stations.find((s) => s.name === nm); if (!st || Math.hypot(st.x - x, st.z - z) > r) continue; const o = {}, gen = this.net.gen; this.d.set(nm, o);
      const plati = () => gen === this.net.gen && this.d.get(nm) === o;
      const skus = (n) => fetch(zoz[nm]).then((q) => { if (!q.ok) throw Object.assign(new Error(q.status), { nie: q.status >= 400 && q.status < 500 && q.status !== 408 && q.status !== 429 }); return q.json(); }).then((d) => { if (!plati()) return; o.d = d; o.bad = false; this.prep(o, d); if (n) this.premaluj(st); })
        .catch((e) => { o.bad = true; if (plati() && !e.nie && n < ZNOVA.length) setTimeout(() => { if (plati()) skus(n + 1); }, ZNOVA[n] * (0.85 + Math.random() * 0.3)); }); // hosting občas vráti 502, okolie sa po chvíli vyžiada znova; na opakovanie sa pri načítaní nečaká
      jobs.push(skus(0)); }
    for (const m of STAVBY) if (m.okolie && !this.d.has(m.nazov) && Math.hypot(this.net.X(m.p[0]) - x, this.net.Z(m.p[1]) - z) < r) { const o = {}; this.d.set(m.nazov, o); o.d = { nazov: m.nazov, ...m.okolie() }; o.s = { x: this.net.X(m.p[0]), z: this.net.Z(m.p[1]) }; this.prep(o, o.d); if (o.d.stromy) o.d.stromy(this.land, (p) => this.xy(p)); } // plochy okolo stavieb
    stromyMiest(this, x, z, r); // stromy na presných miestach mimo staníc (okolie letísk)
    return Promise.all(jobs);
  }
  /** okolie prišlo neskoro: hotové štvorce krajiny pri stanici sa prestavajú aj s jeho plochami */
  premaluj(st) { for (const [k, c] of this.land.ch) { const [a, b] = k.split(',').map(Number); if (Math.hypot(a * 200 + 100 - st.x, b * 200 + 100 - st.z) < 700) c.zle = 1; } }
  /** okolie sa postaví znova, napríklad po úprave v editore */
  obnov() { for (const o of this.d.values()) if (o.G) { this.scene.remove(o.G); o.G.traverse((q) => q.geometry && q.geometry.dispose()); o.G = null; o.vr = 0; } }
  /** úseky plotov [x1, z1, x2, z2] načítaných okolí */
  ploty() { const o = []; for (const q of this.d.values()) if (q.d) { if (!q.pl) { q.pl = []; for (const l of q.d.ploty || []) for (let i = 1; i < l.p.length; i++) q.pl.push([...this.xy(l.p[i - 1]), ...this.xy(l.p[i])]); } o.push(...q.pl); } return o; }
  xy(p) { return [this.net.X(p[0]), this.net.Z(p[1])]; }
  prep(o, d) { // plochy sa maľujú spolu s mapou
    const E = this.land.extra || (this.land.extra = { landuse: [], landcover: [], water: [], transportation: [] }), feat = (pts, t, c) => { const r = new Float32Array(pts.length * 2); let x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9; pts.forEach((p, i) => { r[2 * i] = p[0]; r[2 * i + 1] = p[1]; x0 = Math.min(x0, p[0]); x1 = Math.max(x1, p[0]); z0 = Math.min(z0, p[1]); z1 = Math.max(z1, p[1]); }); return { t, c, s: '', b: '', h: 0, r: [r], x0, x1, z0, z1 }; };
    for (const q of d.veci || []) if (q.l && ['zastavka', 'domcek', 'stanok', 'rusen', 'rampa'].includes(q.t)) (E.bezDomov || (E.bezDomov = [])).push([...this.xy(q.p), Math.max(3, q.l * 0.3)]); // tieto stavby má mapa ako domy
    for (const p of d.piesok || []) E.landuse.push(feat(p.map((q) => this.xy(q)), 3, 'piesok'));
    for (const p of d.cistina || []) E.landuse.push(feat(p.map((q) => this.xy(q)), 3, 'cistina'));
    for (const q of d.povrchy || []) E.landuse.push(Object.assign(feat(q.p.map((p) => this.xy(p)), q.w ? 2 : 3, 'povrch'), { farba: q.farba, maska: q.maska, w: q.w, kamen: q.kamen })); // plochy a čiary okolo stavieb: { p, farba, maska, w = šírka čiary, kamen }
    for (const p of d.dlazba || []) E.landuse.push(feat(p.map((q) => this.xy(q)), 3, 'dlazba'));
    for (const p of d.voda || []) E.water.push(feat(p.map((q) => this.xy(q)), 3, 'river'));
    for (const p of d.les || []) E.landcover.push(Object.assign(feat(p.map((q) => this.xy(q)), 3, 'wood'), { navrch: 1 })); // les, ktorý v mape chýba, prekryje aj povrch areálu
    for (const p of d.travniky || []) E.landcover.push(feat(p.map((q) => this.xy(q)), 3, 'grass'));
    for (const p of d.parkoviska || []) E.landuse.push(feat(p.p.map((q) => this.xy(q)), 3, p.povrch === 'strk' ? 'parking_strk' : p.povrch === 'svetly' ? 'parking_svetly' : 'parking')); for (const p of d.chodniky || []) E.transportation.push(feat(p.p.map((q) => this.xy(q)), 2, 'chodnik'));
    o.R = ram(d, (p) => this.xy(p), o.s); this.land.vysadba.push(...vysadba(d, (p) => this.xy(p), o.s || this.net.stations.find((s) => s.name === d.nazov))); // stromy a kríky na presnom mieste
    if (d.vlastneStromy) (this.land.sadene || (this.land.sadene = [])).push(...d.vlastneStromy.map((P) => P.map((p) => this.xy(p)))); // plochy, kde rastú len stromy zo zoznamu vysadba
    for (const b of d.budovy || []) { const [x, z] = this.xy(b.p); this.land.over.push({ x, z, farba: FA[b.farba], h: b.poschodia ? b.poschodia * 3 : 0, valec: b.valec }); }
  }
  build(o, stare = null) {
    o.chyba = []; // miesta, pod ktorými ešte nie je terén
    const d = o.d, st = o.s || this.net.stations.find((s) => s.name === d.nazov), G = o.G = new THREE.Group(), b = new Builder(), ox = st.x, oz = st.z, NIE = -999, bolo = o.vy, vy = (o.vy = new Map()), Y = (x, z) => { const k = Math.round(x * 4) + ',' + Math.round(z * 4), a = this.land.at(x, z); if (a) { vy.set(k, a[0]); return a[0]; } if (bolo && bolo.has(k)) { vy.set(k, bolo.get(k)); return bolo.get(k); } o.chyba.push([x, z]); return NIE; }, w = [], P = (p) => { const [x, z] = this.xy(p); return [x, Y(x, z), z]; }; G.position.set(ox, 0, oz); o.cars = []; o.ed = []; const je = (k, x, y, z, r, h) => { const u = this.land.up && this.land.up.skr(k, x, z); if (!u) o.ed.push({ d: k, x, y: y - 0.2, z, r, h }); return !u; };
    for (const k of d.parkoviska || []) { // autá v radoch pozdĺž najdlhšej strany
      const q = k.p.map((p) => this.xy(p)), n = q.length - 1; let L = 0, u = [1, 0], a = q[0]; for (let i = 0; i < n; i++) { const dx = q[i + 1][0] - q[i][0], dz = q[i + 1][1] - q[i][1], l = Math.hypot(dx, dz); if (l > L) { L = l; u = [dx / l, dz / l]; a = q[i]; } } const v = [-u[1], u[0]], inn = (x, z) => { let c = false; for (let i = 0; i < n; i++) { const [p, r] = q[i], [s, t] = q[i + 1]; if ((r > z) !== (t > z) && x < (s - p) * (z - r) / (t - r) + p) c = !c; } return c; }, mk = miesto(this.net, q[0][0], q[0][1]), r = rng(hash2(mk & 0xffff, mk >>> 16)); let row = 0;
      let volne = k.auta ?? 55; /* najviac áut na parkovisku */ const uhl = Math.atan2(-v[0], -v[1]), cesta = (x, z) => naVozovke(this.land.world, x, z, uhl, 2.6, 1.15) === true; // plocha parkoviska môže siahať až do cesty, tam miesta nie sú
      for (const sg of [1, -1]) for (let y = 3.0, dy; y < 60; y += dy) { let any = false; { let n = 0, m = 0; for (let s = 1.6; s < L - 1; s += 2.75) { const x = a[0] + u[0] * s + v[0] * y * sg, z = a[1] + u[1] * s + v[1] * y * sg; if (inn(x, z)) { n++; if (cesta(x, z)) m++; } } if (m * 2 > n) { dy = 0.5; continue; } } /* rad začína až za krajom cesty */ dy = row++ % 2 ? 11 : 5.6; for (let s = 1.6; s < L - 1; s += 2.75) { const x = a[0] + u[0] * s + v[0] * y * sg, z = a[1] + u[1] * s + v[1] * y * sg, c = (e, f) => inn(x + u[0] * e + v[0] * f, z + u[1] * e + v[1] * f); if (!(c(1, 2.3) && c(-1, 2.3) && c(1, -2.3) && c(-1, -2.3)) || cesta(x, z)) continue; any = true;
          if (k.povrch !== 'strk' && !k.bezCiar) for (const e of [-1.37, 1.37]) { const m = [x + u[0] * e, z + u[1] * e], h = [v[0] * 2.4, v[1] * 2.4], g = [u[0] * 0.06, u[1] * 0.06], A = (i, j) => { const X = m[0] + h[0] * i + g[0] * j, Z = m[1] + h[1] * i + g[1] * j; return [X - ox, Y(X, Z) + 0.03, Z - oz]; }; const f = [A(-1, -1), A(1, -1), A(1, 1), A(-1, 1)]; b.quad(...f, 0xd8d8d2); b.quad(...f.reverse(), 0xd8d8d2); }
          if (r() < 0.8 && o.cars.length < 70 && volne-- > 0) o.cars.push({ id: cislo(mk, o.cars.length), k: 0, x: x + (r() - 0.5) * 0.3, z: z + (r() - 0.5) * 0.5, y: Y(x, z) + 0.02, a: Math.atan2(-v[0], -v[1]) + (r() < 0.75 ? 0 : Math.PI) + (r() - 0.5) * 0.05, c: 0, off: true, nie: true }); } if (!any && y > 14) break; }
    }
    for (const c of d.auta || []) { const [x, y, z] = P(c.p), a = c.a * Math.PI / 180; o.cars.push({ k: c.k || 0, x, z, y: y + 0.05, a: Math.atan2(-Math.sin(a), Math.cos(a)), c: c.c, off: true }); } // a = azimut
    // zvodidlá (plech, beton) a drôtené ploty pozdĺž čiary, výšku berú z terénu
    for (const l of [...(d.zvodidla || []), ...(d.ploty || []).map((q) => ({ ...q, t: 'plot' }))]) { const q = l.p.map((p) => this.xy(p)), B = [], K = l.t === 'plot' ? 3 : l.t === 'beton' ? 6 : 4; let z = 0; for (let i = 1; i < q.length; i++) { const [a, c] = q[i - 1], dx = q[i][0] - a, dz = q[i][1] - c, L = Math.hypot(dx, dz); for (; z < L; z += K) { B.push([a + dx * z / L, c + dz * z / L]); } z -= L; }
      { const V = popriKolaji(this.net, B, (x, y) => { const h = Y(x, y); return h === NIE ? (this.net.yNear(x, y, 20) ?? 0) : h; }); B.length = 0; for (const [x, y, , zle] of V) B.push([x - ox, Y(x, y), y - oz, zle]); } // plot nesmie ísť cez koľaj
      for (let i = 0; i < B.length; i++) { const p = B[i], n = p[3] ? undefined : B[i + 1], P = (o, h) => [o[0], o[1] + h, o[2]]; if (p[1] === NIE || (n && n[1] === NIE)) continue; /* terén pod ním ešte nie je načítaný, okolie sa postaví znova */ if (l.t === 'plot') { b.rod(P(p, -0.3), P(p, 2), 0.03, 0x7f8a85, 5); if (n) for (const h of [0.15, 0.6, 1.05, 1.5, 1.95]) b.rod(P(p, h), P(n, h), 0.008, 0x8b9691, 3); continue; } if (l.t !== 'beton') b.box(p[0], p[1] + 0.25, p[2], 0.1, 0.9, 0.1, 0x7f8689); if (!n) continue;
        const dx = n[0] - p[0], dz = n[2] - p[2], L = Math.hypot(dx, dz) || 1, X = -dz / L, Z = dx / L, S = (o, h, e) => [o[0] + X * e, o[1] + h, o[2] + Z * e], R = l.t === 'beton' ? [[-0.3, -0.2], [-0.3, 0.08], [-0.14, 0.34], [-0.1, 0.86], [0.1, 0.86], [0.14, 0.34], [0.3, 0.08], [0.3, -0.2]] : [[-0.09, 0.44], [-0.15, 0.52], [-0.09, 0.6], [-0.15, 0.68], [-0.09, 0.76], [0.09, 0.76], [0.15, 0.68], [0.09, 0.6], [0.15, 0.52], [0.09, 0.44]], c = l.t === 'beton' ? 0xc3beb1 : 0xa9b0b4; for (let j = 1; j < R.length; j++) { const [e0, h0] = R[j - 1], [e1, h1] = R[j]; b.quad(S(p, h0, e0), S(p, h1, e1), S(n, h1, e1), S(n, h0, e0), c); } } }
    { const L = []; for (const c of [...o.cars.filter((q) => q.id === undefined), ...o.cars.filter((q) => q.id !== undefined)]) if (!L.some((q) => hlbka(q, c) > -0.05)) L.push(c); o.cars = L; } // miesta dvoch parkovísk sa môžu kryť
    const R = ram(d, (p) => this.xy(p), st), M = R && [...this.land.world.predl].find((m) => !m.druh && m.nazov === st.name); o.caka = M && !M.vchody ? M : null; if (R && !o.caka) Object.assign(o, postav(R, { b, dvere: M ? dvereVo(M, this.net) : [], ox, oz, Y, NIE, je, zima: chlad() >= 1, volno: (x, z, r) => this.net.near(x, z, 6) > 3.2 + r && !this.land.world.domMapa(x, z, r), zelen: (x, z) => { const a = this.land.at(x, z); return !!a && a[1] >= 60 && a[2] < 90; } })); // drobnosti pred stanicou
    if (d.veci) { const q = veci(d.veci, { b, G, ox, oz, Y, NIE, xy: (p) => this.xy(p), je, zima: chlad() >= 1 }); o.prek = [...(o.prek || []), ...q.prek]; if (q.L.length) G.add(lampy(q.L.map(([x, y, z, h]) => [x, y, z, [h, h, h, h]]))); } // drobnosti na presnom mieste
    for (const z of d.zastavky || []) { const [x, y, q] = P(z.p); if (!je('zastavka', x, y, q, 1.6, 2.9)) continue; const X = x - ox, Z = q - oz; b.rod([X, y - 0.2, Z], [X, y + 2.7, Z], 0.04, 0x8f9598).box(X, y + 2.45, Z, 0.5, 0.5, 0.04, 0xe8c21c).box(X, y + 1.5, Z + 0.03, 0.42, 0.6, 0.03, 0xf2f2ec); b.box(X + 1.9, y + 0.45, Z, 1.6, 0.06, 0.4, 0x8a5a2c).box(X + 1.3, y + 0.2, Z, 0.08, 0.5, 0.36, 0x3a3f43).box(X + 2.5, y + 0.2, Z, 0.08, 0.5, 0.36, 0x3a3f43); }
    for (const k of d.kontajnery || []) { const [x, y, z] = P(k); if (!je('kontajner', x, y, z, 2.2, 1.6)) continue; [0x2f7a3a, 0x2b62a8, 0xd8b01e].forEach((c, i) => b.box(x - ox + i * 1.35, y + 0.65, z - oz, 1.15, 1.3, 1.0, c).box(x - ox + i * 1.35, y + 1.34, z - oz, 1.2, 0.1, 1.05, 0x2b2e30)); }
    for (const p of d.prechody || []) { const [x, z] = this.xy(p), y = this.net.yNear(x, z, 6); if (y === null) continue; const s = this.net.around(x, z, 6).sort((m, n) => this.net.constructor.segDist(m, x, z) - this.net.constructor.segDist(n, x, z))[0], a = Math.atan2(s[4] - s[2], s[5] - s[3]); { const w = d.prechodPas ? 3.4 : 2.2, c = d.prechodPas ? 0xa39687 : 0x8f8c85; b.box(x - ox, y - 0.09, z - oz, 1.36, 0.16, w, c, a); for (const e of [-1.2, 1.2]) b.box(x - ox + Math.cos(a) * e, y - 0.09, z - oz - Math.sin(a) * e, 0.8, 0.16, w, c, a); if (d.prechodPas) for (const v of [-1, 1]) for (let i = -4; i < 4; i++) { const u = (i + 0.5) * 0.4, V = v * (w / 2 - 0.12); if (Math.abs(Math.abs(u) - 0.75) > 0.12) b.box(x - ox + Math.cos(a) * u + Math.sin(a) * V, y - 0.004, z - oz - Math.sin(a) * u + Math.cos(a) * V, 0.4, 0.012, 0.15, i % 2 ? 0xe2c42e : 0x3b3a36, a); } } }
    for (const q of d.budovy || []) if (q.n) { // nápis na stene bližšie k ceste
      const [x, z] = this.xy(q.p); let h = null, D = 12; for (const c of this.land.ch.values()) for (const e of c.hs) { const m = Math.hypot((e.x0 + e.x1) / 2 - x, (e.z0 + e.z1) / 2 - z); if (m < D) { D = m; h = e; } } if (!h) continue; let B = null; for (let i = 0; i < h.n; i++) { const p = [h.g[2 * i], h.g[2 * i + 1]], r = [h.g[2 * i + 2], h.g[2 * i + 3]], l = Math.hypot(r[0] - p[0], r[1] - p[1]); if (l < 5) continue; const mx = (p[0] + r[0]) / 2, mz = (p[1] + r[1]) / 2; let nx = (r[1] - p[1]) / l, nz = -(r[0] - p[0]) / l; if ((mx - (h.x0 + h.x1) / 2) * nx + (mz - (h.z0 + h.z1) / 2) * nz < 0) { nx = -nx; nz = -nz; } const g = this.land.at(mx + nx * 6, mz + nz * 6), sc = l * 0.1 + (g && g[1] + g[2] + g[3] < 200 ? 5 : 0) + (Math.hypot(mx - ox, mz - oz) < Math.hypot(x - ox, z - oz) ? 1 : 0); if (!B || sc > B.sc) B = { sc, mx, mz, nx, nz, l }; } if (!B) continue;
      const W = Math.min(B.l * 0.7, 1.4 + q.n.length * 0.17, 6), m = new THREE.Mesh(new THREE.PlaneGeometry(W, W * 0.15 + 0.25), textMat(q.n, { bg: '#f2efe4', fg: '#22301f', h: Math.round(1024 * (W * 0.15 + 0.25) / W) })); m.position.set(B.mx + B.nx * 0.14 - ox, Y(B.mx + B.nx, B.mz + B.nz) + 2.95, B.mz + B.nz * 0.14 - oz); m.rotation.y = Math.atan2(B.nx, B.nz); G.add(m); }
    this.land.world.zapisStlpy('okolie ' + d.nazov, b, (x, z) => [x + ox, z + oz]); if (d.doplnok) d.doplnok(b, { ox, oz, Y, NIE, xy: (p) => this.xy(p) }); // vlastné tvary okolia položené na terén, napríklad balvany v potoku
    const m = new THREE.Mesh(b.build(), this.land.deckM); m.castShadow = m.receiveShadow = true; G.add(m);
    if (stare) o.cars = stare; /* autá ostanú, ako boli: ktoré už odišlo alebo doň hráč nasadol, sa nevráti */ for (const c of o.cars) { if (!stare) naklon(c, Y); if (novaZem(this.land, c)) usad(this.land, c); }
    o.pod = this.podklad(o); if (!stare) obsad(o.cars, this.cas ? this.cas() : 0, this.hod(), { x: 1e9, z: 1e9 }); for (const c of o.cars) o.ed.push(c.ed = { d: 'auto', x: c.x, y: c.y, z: c.z, r: 1.6, h: 1.6 }); o.ak = undefined; o.at = -1; /* autá sú znova na pôvodných miestach, treba ich hneď porovnať s domami */ this.scene.add(G); this.kresliAuta(ox, oz); // autá všetkých miest naraz
  }
  priechody() { const o = []; for (const q of this.d.values()) if (q.d && q.G && q.d.prechody) { if (q.pcG !== q.G) { q.pcG = q.G; q.pc = q.d.prechody.map((p) => prechod(this.net, ...this.xy(p), q.d.prechodPas ? 1.7 : 1.1)).filter(Boolean); } o.push(...q.pc); } return o; } // spevnené prechody cez koľaje, podľa nich chodia ľudia
  vsetkyAuta() { return [...[...this.d.values()].flatMap((q) => q.cars || []), ...this.doma.L]; }
  /** prekážky a stojan pred stanicou i: ľudia sa im vyhnú, bicykle stoja v stojane */
  drobne(i) { const s = this.net.stations[i], o = s && this.d.get(s.name); return o && o.G && o.prek ? o : NIC; }
  /** je bod na chodníku pred stanicou alebo k nemu bližšie než r? */
  naDlazbe(x, z, r = 0) { for (const o of this.d.values()) { const R = o.R; if (R) for (const p of [R.A, R.B]) { const a = x - p.x, b = z - p.z; if (Math.abs(a * p.u[0] + b * p.u[1]) < p.L / 2 + r && Math.abs(a * p.u[1] - b * p.u[0]) < p.W / 2 + r) return true; } } return false; }
  /** podiel zaparkovaných áut z nastavení hráča; zmena sa prejaví hneď aj zblízka */
  parkuje(n) { if (n === PARK.podiel) return; PARK.podiel = n; for (const L of [this.doma.L, ...[...this.d.values()].map((o) => o.cars || [])]) for (const c of L) if (!c.rob) c.kl = undefined; this.to = 0; }
  /** štvorce krajiny, na ktorých stoja drobnosti a čiary okolia */
  podklad(o) { const S = new Map(); for (const k of o.vy.keys()) { const i = k.indexOf(','), a = Math.floor(k.slice(0, i) / 800), b = Math.floor(k.slice(i + 1) / 800), q = a + ',' + b; if (!S.has(q)) S.set(q, this.land.ch.get(q)); } return S; }
  /** krajina pod okolím je prekreslená podrobnejšie a má inú výšku: stĺpiky, čiary a lavičky by ostali v zemi alebo vo vzduchu */
  klesla(o) {
    let zm = false; for (const [q, c] of o.pod) { const n = this.land.ch.get(q); if (n && n !== c) { if (c && n.lod > c.lod) continue; o.pod.set(q, n); zm = true; } } if (!zm) return false;
    for (const [k, y] of o.vy) { const i = k.indexOf(','), x = k.slice(0, i) / 4, z = k.slice(i + 1) / 4, a = this.land.at(x, z); if (a && Math.abs(a[0] - y) > 0.05) return true; } return false;
  }
  /** zaparkované autá sadnú na novo nakreslenú zem a uvoľnia miesto autám, na ktorých stojí niečo iné (hráčovo odstavené, zamknuté alebo taxík) */
  naZem() {
    let zm = false; const S = this.stojace ? this.stojace() : [], krok = (L, ine) => { for (const c of L) { if (novaZem(this.land, c) && usad(this.land, c) && !c.nie) zm = true; const z = ine.some((q) => Math.abs(q.x - c.x) < 14 && Math.abs(q.z - c.z) < 14 && hlbka(q, c) > 0.05); c.zab = z; if (z && !c.nie && !c.rob) { c.nie = true; zm = true; } } }, P = [];
    for (const o of this.d.values()) if (o.G && o.cars) { krok(o.cars, S); P.push(...o.cars); } krok(this.doma.L, P.length ? S.concat(P) : S); return zm;
  }
  prekresli() { if (this.kde) this.kresliAuta(...this.kde); }
  hod() { return (this.cesty && this.cesty.hod) ?? 12; }
  /** štyrikrát za sekundu: autá pri domoch po štvorcoch mapy, raz za 2 s výmena áut na miestach, kam hráč nevidí */
  parkuju(c) {
    const n = performance.now(); if (n - (this.tp || 0) < 250 && !this.doma.rob) return; this.tp = n; let zm = this.doma.krok(c, this.cesty); if (zm || n - (this.to || 0) > 2000) { this.to = n; const t = this.cas ? this.cas() : 0, h = this.hod(); if (obsad(this.doma.L, t, h, c, true)) zm = true; for (const o of this.d.values()) if (o.G && o.cars && obsad(o.cars, t, h, c, false, this.zmenaMiesta)) zm = true; }
    if (this.naZem()) zm = true; if (!zm) return; if (!this.cam) this.cam = { x: c.x, z: c.z }; this.kresliAuta(...(this.kde || [Math.round(c.x), Math.round(c.z)]));
  }
  update(c) { this.blizko(c); this.parkuju(c); for (const [nm, o] of this.d) { if (!o.d) continue; const s = o.s || this.net.stations.find((q) => q.name === nm), D = Math.hypot(s.x - c.x, s.z - c.z); if (!o.G && D < 2100 && [[0, 0], [150, 0], [-150, 0], [0, 150], [0, -150]].every(([a, b]) => this.land.at(s.x + a, s.z + b))) this.build(o); else if (o.G) { if (o.pod && D < 1200 && performance.now() - (o.tz || 0) > 2500) { o.tz = performance.now(); if (this.klesla(o)) { const A = o.cars; this.scene.remove(o.G); o.G.traverse((q) => q.geometry && q.geometry.dispose()); this.build(o, A); } } if ((o.caka && o.caka.vchody) || (o.chyba.length && (o.cas = (o.cas || 0) + 1) % 90 === 0 && o.chyba.some(([x, z]) => this.land.at(x, z)))) { this.scene.remove(o.G); o.G.traverse((q) => q.geometry && q.geometry.dispose()); this.build(o, o.cars); } o.G.visible = D < 2300; if (D < 1200) this.auta(o, s); } } }
  /** zaparkované auto nesmie stáť v dome ani v ceste: keď sa domy v okolí postavia, posunie sa vedľa steny, alebo cesty, a ak niet miesta, zmizne */
  /** podrobné modely zaparkovaných áut sú len blízko hráča: pri posune o 15 m sa vyberú znova */
  blizko(c) { if (!this.kde || (this.cam && Math.hypot(c.x - this.cam.x, c.z - this.cam.z) < 15)) return; this.cam = { x: c.x, z: c.z }; this.kresliAuta(Math.round(c.x), Math.round(c.z)); }
  kresliAuta(x, z) { this.kde = [x, z]; this.fl.draw([...[...this.d.values()].flatMap((q) => (q.cars || []).filter((k) => !k.nie)), ...(this.cam ? this.doma.viditelne(this.cam) : [])], x, z, false, this.cam); }
  auta(o, s) {
    const L = this.land; if (!o.cars || !o.cars.length || (o.at = (o.at || 0) + 1) % 30) return; let k = 0; const a = Math.floor(s.x / 200), b = Math.floor(s.z / 200); for (let i = a - 2; i <= a + 2; i++) for (let j = b - 2; j <= b + 2; j++) { const c = L.ch.get(i + ',' + j); if (c) k += c.hs.length + 1; } if (k === o.ak) return; o.ak = k; let zm = false;
    const zle = (x, z, u, k) => { const sx = -Math.sin(u), sz = -Math.cos(u); return [-2, 0, 2].some((e) => L.vDome(x + sx * e, z + sz * e, 1.1)) || naVozovke(L.world, x, z, u, DRUHY[k].l / 2, polSirky(k)) === true; };
    const cesta = (x, z, u) => this.cesty && this.cesty.lines && this.doma.naCeste(x, z, u, this.cesty.lines, 2.35);
    o.cars = o.cars.filter((c) => { if (!zle(c.x, c.z, c.a, c.k)) return true; zm = true; for (let r = 0.5; r < 14; r += r < 3 ? 0.5 : 1.5) for (let q = 0; q < 12; q++) { const x = c.x + Math.cos(q * Math.PI / 6) * r, z = c.z + Math.sin(q * Math.PI / 6) * r; if (this.net.near(x, z, 6) < 5.5 || zle(x, z, c.a, c.k) || o.cars.concat(this.stojace ? this.stojace() : []).some((e) => e !== c && hlbka({ x, z, a: c.a, k: c.k }, e) > -0.3) || cesta(x, z, c.a)) continue; c.x = x; c.z = z; usad(L, c); if (c.ed) Object.assign(c.ed, { x, y: c.y, z }); return true; } if (o.ed) o.ed = o.ed.filter((e) => e !== c.ed); return false; });
    if (zm) { const st = o.s || s; this.kresliAuta(st.x, st.z); }
  }
}
