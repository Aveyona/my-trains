// Vnútro stanice Ružomberok: hala s pokladňami, schodisko, chodba na poschodí a dvere do herne. Pešo sa sem vchádza dverami budovy (src/peso.js), kreslí sa len, kým je hráč dnu (src/herna.js).
// Podľa modelu skutočnej stanice (src/modely/stanice/ruzomberok.js) sú: poloha a rozmery hlavného vchodu, dvoch dverí na nástupište a okien, šírka rizalitu, výška podláh a okien na poschodí.
// ODHAD (vnútro stanice nikde nie je zverejnené): priečky, schodisko, pokladne, lavičky, dlažba, farby, ľudia a výhľad z okien.
// Os x = pozdĺž koľají, z = od koľají k prednádražiu, y = 0 podlaha prízemia; x = 0 je hlavný vchod, v osiach modelu budovy je to 45,05.
import * as THREE from 'three';
import { Builder } from './build.js';
import { sprievodca } from './modely/vagony/ludia.js';
import { suma } from './misie.js';
import { ruzomberok } from './modely/stanice/ruzomberok.js';
import { tepla } from './modely/stanice/tepla.js';
import { DVERE_T, strieskaT } from './stanica-tepla.js';
import { napis, nah, obr, parkety, sten, vyhlad } from './herna-izba.js';

const PI = Math.PI, U0 = 45.05, W = 6.4, FW = 4.2, ZA = 0.4, ZM = 10.7, ZB = 14.1, H1 = 3.9, Y2 = 4.35, H2 = 7.85, ZH = 6.7; // polovica šírky haly a rizalitu, stena ku koľajám, zlom, stena k prednádražiu, strop, podlaha a strop poschodia, stena herne
const SA = 2.38, SB = 9.4, SX0 = -6.4, SX1 = -4.6, N = 26; // schodisko: hore, dole, kraje, počet schodov
const ZD = 12.2; // dvere k iným hrám v predsieni
const NX = -0.28; // tabuľa s návodom medzi oknami
const OKO = 0.3; // polomer hráča

/** dvere budovy v osiach modelu: u, v a smer von */
const DVERE = [{ id: 'S', u: U0, v: 14.5, s: 1, r: 1.9 }, { id: 'N1', u: U0 - 4.55, v: 0, s: -1, r: 1.7 }, { id: 'N2', u: U0 + 4, v: 0, s: -1, r: 1.7 }];
/** budovy, do ktorých sa dá vojsť: model stanice, dvere a miesta pod strieškou nástupišťa, kde sa dá chodiť, hoci k pôdorysu patria */
const BUDOVY = [{ m: ruzomberok, meno: 'Stanica Ružomberok', D: DVERE, strieska: (u, v) => u > 30 && u < 82.4 && v > -4.4 && v < -0.36 }, { m: tepla, meno: 'Stanica Liptovská Teplá', D: DVERE_T, strieska: strieskaT }];
for (const b of BUDOVY) { const L = Math.hypot(...b.m.os); b.ux = b.m.os[0] / L; b.uz = b.m.os[1] / L; for (const d of b.D) d.b = b; }
/** vchody budov vo svete; net = koľajová sieť (počiatok sveta sa v nej môže meniť) */
export class Vchody {
  constructor(net) { this.net = net; }
  lok(x, z, b = BUDOVY[0]) { const dx = x - this.net.X(b.m.p[0]), dz = z - this.net.Z(b.m.p[1]); return [dx * b.ux + dz * b.uz, dz * b.ux - dx * b.uz]; }
  svet(u, v, b = BUDOVY[0]) { return [this.net.X(b.m.p[0]) + u * b.ux - v * b.uz, this.net.Z(b.m.p[1]) + u * b.uz + v * b.ux]; }
  /** dvere, pri ktorých hráč vonku stojí; meno budovy je v d.b.meno */
  pri(x, z) { for (const b of BUDOVY) { const [u, v] = this.lok(x, z, b), d = b.D.find((q) => Math.abs(u - q.u) < q.r && (v - q.v) * q.s > -0.1 && (v - q.v) * q.s < 2.2); if (d) return d; } return null; }
  /** pod strieškou nástupišťa sa dá chodiť */
  strieska(x, z) { return BUDOVY.some((b) => b.strieska(...this.lok(x, z, b))); }
  dvere(id) { for (const b of BUDOVY) { const d = b.D.find((q) => q.id === id); if (d) return d; } }
  /** miesto a smer pohľadu pred dverami */
  pred(id) { const d = this.dvere(id), b = d.b, [x, z] = this.svet(d.u, d.v + d.s * 1.3, b), sx = -b.uz * d.s, sz = b.ux * d.s; return { x, z, yaw: Math.atan2(-sx, -sz) }; }
}

function dlazba(g, w) { const r = nah(11), n = 8, a = w / n; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { const v = 0.93 + r() * 0.1, c = (i + j) % 2 ? [205, 196, 178] : [146, 92, 74]; g.fillStyle = `rgb(${c.map((q) => Math.min(255, q * v) | 0)})`; g.fillRect(i * a, j * a, a, a); g.strokeStyle = 'rgba(60,48,40,.5)'; g.lineWidth = 2; g.strokeRect(i * a, j * a, a, a); } }
const text = (t, bg, fg, kr) => (g, w, h) => { g.fillStyle = bg; g.fillRect(0, 0, w, h); if (kr) { g.strokeStyle = kr; g.lineWidth = h * 0.05; g.strokeRect(h * 0.06, h * 0.06, w - h * 0.12, h - h * 0.12); } g.fillStyle = fg; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = `600 ${h * 0.6}px BarlowC, Arial Narrow, sans-serif`; g.fillText(t, w / 2, h * 0.54, w * 0.92); };

export class Vestibul {
  /** hry = adresy a stav hier za dverami pri hlavnom vchode (includes/hry-stanice.php) */
  constructor(noc, hry) {
    this.nazov = 'Stanica Ružomberok'; this.hry = hry; this.noc = noc; const S = (this.scena = new THREE.Scene()), v = (this.volne = []); S.background = new THREE.Color(noc ? 0x0c0d0f : 0xb4c3d0); this.t = 0; this.ludia = []; this.tL = 0;
    this.M = (g, m, x = 0, y = 0, z = 0) => { const q = new THREE.Mesh(g, m); q.position.set(x, y, z); v.push(g, m); if (m.map) v.push(m.map); S.add(q); return q; };
    /** prekážky na prízemí: [x0, x1, z0, z1] */
    this.prek = [[3.55, W, 3.9, 9.3], [-1.55, 1.55, 5.05, 6.15], [-1.55, 1.55, 8.05, 9.15], [-3.95, -3.35, 12.9, 13.9]];
    this.steny(); this.schody(); this.vybava(); this.postavy(); this.svetla();
  }
  navod(dotyk) { return `Si v stanici Ružomberok. ${dotyk ? 'Kruhom vľavo chodíš, ťahaním sa rozhliadaš.' : 'Chodíš klávesmi W A S D, po kliknutí sa rozhliadaš myšou.'} Herňa je na poschodí, pri hlavnom východe sú dvere k snookeru a do bytu.${this.hry.karci ? ' Medzi oknami ku koľajám visí návod k misiám v Čiernom Balogu.' : ''}`; }
  /** plocha s obrázkom; a = otočenie okolo zvislej osi */
  tab(w, h, f, x, y, z, a, o = {}) { const m = this.M(new THREE.PlaneGeometry(w, h), new (o.svieti ? THREE.MeshBasicMaterial : THREE.MeshStandardMaterial)({ map: obr(o.px || 768, Math.round((o.px || 768) * h / w), f), transparent: !!o.priesvit, ...(o.svieti ? {} : { roughness: 0.7 }) }), x, y, z); m.rotation.y = a; return m; }

  // ---------------------------------------------------------------- stavba
  steny() {
    const b = new Builder(), d = new Builder(), T = 0xe7dcc2, SO = 0x8a5a48, KR = 0xf2ecdf, T2 = 0xc9d3c4, TB = 0x5a3a24, RA = 0xefe9da, h = 0.24;
    /** stena s otvormi: os 0 = pozdĺž x pri z = k, os 1 = pozdĺž z pri x = k; s = na ktorú stranu je hrúbka; O = [stred, šírka, spodok, vrch] */
    const mur = (os, k, s, a0, a1, y0, y1, c, O = [], so = 0) => {
      const B = (p, q, u, w, cc, hr = h) => { if (q - p > 0.001 && w - u > 0.001) (os ? b.box(k + s * hr / 2 * (hr < 0.1 ? -1 : 1), (u + w) / 2, (p + q) / 2, hr, w - u, q - p, cc) : b.box((p + q) / 2, (u + w) / 2, k + s * hr / 2 * (hr < 0.1 ? -1 : 1), q - p, w - u, hr, cc)); };
      let x = a0; for (const [m, w, u, v] of [...O].sort((p, q) => p[0] - q[0])) { B(x, m - w / 2, y0, y1, c); B(m - w / 2, m + w / 2, y0, u, c); B(m - w / 2, m + w / 2, v, y1, c); if (so) { B(x, m - w / 2, y0, y0 + so, SO, 0.03); B(m - w / 2, m + w / 2, y0, Math.min(u, y0 + so), SO, 0.03); } x = m + w / 2; } B(x, a1, y0, y1, c); if (so) B(x, a1, y0, y0 + so, SO, 0.03);
    };
    const okno = (os, k, s, m, w, u, v, n = 2) => { const q = k + s * 0.15, X = (a, y, l, e, hr) => (os ? b.box(q, y, a, hr, e, l, RA) : b.box(a, y, q, l, e, hr, RA)); for (const e of [-1, 1]) X(m + e * (w / 2 - 0.035), (u + v) / 2, 0.07, v - u, 0.07); X(m, u + 0.035, w, 0.07, 0.07); X(m, v - 0.035, w, 0.07, 0.07); X(m, u + (v - u) * 0.68, w, 0.06, 0.06); for (let i = 1; i < n; i++) X(m - w / 2 + w * i / n, (u + v) / 2, 0.06, v - u, 0.06); if (os) b.box(k - s * 0.04, u - 0.02, m, 0.3, 0.05, w + 0.14, TB); else b.box(m, u - 0.02, k - s * 0.04, w + 0.14, 0.05, 0.3, TB); };
    /** dvojkrídlové dvere so sklom, zatvorené */
    const dvere = (m, k, s, w, v, kr, y0 = 0) => { const z = k + s * 0.1; for (let i = 0; i < kr; i++) { const l = w / kr, c = m - w / 2 + (i + 0.5) * l; for (const e of [-1, 1]) d.box(c + e * (l / 2 - 0.05), y0 + 1.2, z, 0.1, 2.4, 0.06, TB); d.box(c, y0 + 0.35, z, l - 0.02, 0.7, 0.05, TB).box(c, y0 + 0.35, z - s * 0.03, l - 0.3, 0.46, 0.02, 0x6d482e).box(c, y0 + 2.36, z, l, 0.1, 0.06, TB).box(c, y0 + 1.0, z, l, 0.09, 0.06, TB); d.rod([c + (i ? -1 : 1) * (l / 2 - 0.09), y0 + 1.0, z - s * 0.05], [c + (i ? -1 : 1) * (l / 2 - 0.09), y0 + 1.22, z - s * 0.05], 0.014, 0xc79a35, 8); } d.box(m, y0 + 2.44, z, w, 0.09, 0.08, TB); for (const e of [-1, 1]) d.box(m + e * (w / 2 + 0.05), y0 + v / 2, k - s * 0.02, 0.12, v + 0.06, 0.08, TB); d.box(m, y0 + v + 0.05, k - s * 0.02, w + 0.3, 0.14, 0.1, TB); };
    // prízemie
    const DN = [[-4.55, 1.25, 0, 2.8], [4, 1.25, 0, 2.8]], ON = [[-1.7, 1.05, 1.08, 3.02], [1.15, 1.05, 1.08, 3.02]], OS = [[-3.05, 1.35, 1, 3.2], [3.05, 1.35, 1, 3.2]];
    mur(0, ZA, -1, -W, W, 0, H1 + 0.45, T, [...DN, ...ON], 1.05); mur(1, -W, -1, ZA, ZM, 0, H2, T, [], 1.05); mur(1, W, 1, ZA, ZM, 0, H1, T, [], 1.05); mur(0, ZM, 1, -W, -FW, 0, H2, T, [], 1.05); mur(0, ZM, 1, FW, W, 0, H1, T, [], 1.05); mur(1, -FW, -1, ZM, ZB, 0, H1, T, [], 1.05); mur(1, FW, 1, ZM, ZB, 0, H1, T, [], 1.05); mur(0, ZB, 1, -FW, FW, 0, H1, T, [[0, 2.1, 0, 3.1], ...OS], 1);
    for (const [m, w] of ON) okno(0, ZA, -1, m, w, 1.08, 3.02); for (const [m, w] of OS) okno(0, ZB, 1, m, w, 1, 3.2, 4); for (const [m, w, , v] of DN) dvere(m, ZA, -1, w, v, 2); dvere(0, ZB, 1, 2.1, 3.1, 2);
    // strop prízemia s otvorom nad schodiskom, trámy; podlaha poschodia
    const strop = (x0, x1, z0, z1) => b.box((x0 + x1) / 2, (H1 + Y2 - 0.02) / 2, (z0 + z1) / 2, x1 - x0, Y2 - 0.02 - H1, z1 - z0, KR); strop(SX1, W, ZA, ZM); strop(SX0, SX1, ZA, SA); strop(-FW, FW, ZM, ZB); for (const z of [3.4, 7, ZM]) b.box(z === ZM ? 0 : 0.9, H1 - 0.13, z, z === ZM ? 2 * FW : 2 * W - 1.8, 0.26, 0.3, KR); for (const [x0, x1, z, s] of [[-W, W, ZA, 1], [-FW, FW, ZB, -1]]) b.box((x0 + x1) / 2, H1 - 0.07, z + s * 0.06, x1 - x0, 0.14, 0.12, KR);
    // poschodie: chodba s oknami ku koľajám, stena herne s dverami
    const OP = [-4.35, -2.01, 0.33, 2.67, 5.01].map((x) => [x, 1, Y2 + 0.72, Y2 + 2.58]); mur(0, ZA, -1, -W, W, Y2, H2, T2, OP); for (const [m, w, u, v] of OP) okno(0, ZA, -1, m, w, u, v); mur(1, W, 1, ZA, ZH, Y2, H2, T2); mur(0, ZH, 1, SX1 + 0.2, W, Y2, H2, T2, [[0, 1.1, Y2, Y2 + 2.26]]); mur(1, SX1, 1, ZH, ZM, Y2 - 0.45, H2, T2); b.box(0, H2 + 0.05, (ZA + ZM) / 2, 2 * W, 0.1, ZM - ZA, KR); for (const [x0, x1, z, s] of [[-W, W, ZA, 1], [SX1, W, ZH, -1]]) b.box((x0 + x1) / 2, H2 - 0.07, z + s * 0.06, x1 - x0, 0.14, 0.12, KR).box((x0 + x1) / 2, Y2 + 0.07, z + s * 0.02, x1 - x0, 0.14, 0.04, TB);
    // dvere do herne a zamknuté služobné dvere
    d.box(0, Y2 + 1.14, ZH + 0.06, 1.16, 2.3, 0.06, 0x3b2517).box(0, Y2 + 2.75, ZH - 0.02, 2.4, 0.46, 0.03, 0x2a1214); for (const y of [0.55, 1.55]) d.box(0, Y2 + y, ZH + 0.02, 0.78, y < 1 ? 0.68 : 1.0, 0.03, 0x4a2f1e); for (const e of [-1, 1]) d.box(e * 0.61, Y2 + 1.13, ZH - 0.02, 0.14, 2.3, 0.1, 0x3b2517); d.box(0, Y2 + 2.32, ZH - 0.02, 1.4, 0.15, 0.12, 0x3b2517).rod([0.42, Y2 + 1.05, ZH - 0.05], [0.28, Y2 + 1.05, ZH - 0.05], 0.013, 0xc79a35, 8);
    d.box(4.6, Y2 + 1.05, ZH - 0.01, 0.95, 2.1, 0.05, 0x8d9a92); for (const e of [-1, 1]) d.box(4.6 + e * 0.53, Y2 + 1.08, ZH - 0.02, 0.1, 2.18, 0.08, 0xe9e2cf); d.box(4.6, Y2 + 2.18, ZH - 0.02, 1.2, 0.1, 0.08, 0xe9e2cf).rod([4.25, Y2 + 1.03, ZH - 0.06], [4.38, Y2 + 1.03, ZH - 0.06], 0.012, 0xb9bdc0, 8);
    this.tab(0.5, 0.13, text('SLUŽOBNÉ', '#f4f1e8', '#26323a'), 4.6, Y2 + 1.62, ZH - 0.045, PI, { px: 384 }); this.tab(2.1, 0.3, napis, 0, Y2 + 2.75, ZH - 0.045, PI, { px: 1400, svieti: 1, priesvit: 1 });
    this.M(b.build(), sten({ roughness: 0.9 })); this.M(d.build(), sten({ roughness: 0.45 }));
    // podlahy a výhľady
    const pod = (w, l, x, y, z, m) => { const q = this.M(new THREE.PlaneGeometry(w, l), m, x, y, z); q.rotation.x = -PI / 2; }; const D = (w, l) => new THREE.MeshStandardMaterial({ map: obr(1024, 1024, dlazba, [w / 3.2, l / 3.2]), roughness: 0.38 }), PA = (w, l) => new THREE.MeshStandardMaterial({ map: obr(1024, 1024, parkety, [w / 2.2, l / 2.2]), roughness: 0.6 });
    pod(2 * W, ZM - ZA, 0, 0, (ZA + ZM) / 2, D(2 * W, ZM - ZA)); pod(2 * FW, ZB - ZM, 0, 0, (ZM + ZB) / 2, D(2 * FW, ZB - ZM)); pod(W - SX1, ZH - ZA, (W + SX1) / 2, Y2, (ZA + ZH) / 2, PA(W - SX1, ZH - ZA)); pod(SX1 - SX0, SA - ZA, (SX0 + SX1) / 2, Y2, (ZA + SA) / 2, PA(SX1 - SX0, SA - ZA));
    const ko = new Builder(); ko.box(0, 0.012, ZB - 0.9, 1.9, 0.024, 1.2, 0x3a3f42).box(0, Y2 + 0.01, 3.9, 1.3, 0.02, 5.4, 0x6e1f24).box((SX0 + W) / 2 + 0.3, Y2 + 0.008, 1.45, 2 * W - 1.4, 0.016, 1.1, 0x6e1f24); this.M(ko.build(), sten({ roughness: 1 }));
    const V = this.M(new THREE.PlaneGeometry(26, 9), new THREE.MeshBasicMaterial({ map: obr(2048, 710, (g, w, q) => vyhlad(g, w, q, this.noc)) }), 0, 3.2, ZB + 4); V.rotation.y = PI; this.M(V.geometry, V.material, 0, 4.6, ZA - 5);
  }
  schody() {
    const b = new Builder(), k = new Builder(), v = Y2 / N, l = (SB - SA) / N, x = (SX0 + SX1) / 2, w = SX1 - SX0, KA = 0xb9b1a2, HR = 0x8f877a, DR = 0x5a3a24, ZE = 0x2b2f31;
    for (let i = 0; i < N; i++) { const z = SB - (i + 0.5) * l, y = (i + 1) * v; b.box(x, y - 0.03, z, w, 0.06, l + 0.03, KA).box(x, y - v / 2 - 0.02, z + l / 2, w, v - 0.04, 0.02, HR); b.box(SX1 - 0.03, Math.max(0.02, y - 0.06) / 2, z, 0.06, Math.max(0.02, y - 0.06), l, 0xe7dcc2); k.rod([SX1 - 0.03, y, z], [SX1 - 0.03, y + 0.92, z], 0.012, ZE, 6); }
    k.rod([SX1 - 0.03, 0.92 + v, SB], [SX1 - 0.03, Y2 + 0.94, SA], 0.03, DR, 8).rod([SX0 + 0.07, 0.95 + v, SB], [SX0 + 0.07, Y2 + 0.97, SA], 0.026, DR, 8); for (const [z, y] of [[SB, 0], [SA, Y2]]) k.box(SX1 - 0.03, y + 0.55, z, 0.11, 1.1, 0.11, DR); for (let z = SA + 0.16; z < ZH - 0.05; z += 0.16) k.rod([SX1 + 0.02, Y2, z], [SX1 + 0.02, Y2 + 0.98, z], 0.011, ZE, 6); k.rod([SX1 + 0.02, Y2 + 1, SA], [SX1 + 0.02, Y2 + 1, ZH], 0.032, DR, 8);
    this.M(b.build(), sten({ roughness: 0.55 })); this.M(k.build(), sten({ roughness: 0.4 }));
  }
  vybava() {
    const b = new Builder(), k = new Builder(), T = 0x5a3a24, T1 = 0x6d482e, X = 4, KO = 0xb9bdc0;
    // pokladne: drevená stena s dvoma okienkami, za sklom miestnosť pokladníčky
    b.box(X, 0.52, 6.6, 0.16, 1.04, 5.4, T).box(X, 3.05, 6.6, 0.16, 1.7, 5.4, 0xe7dcc2).box(X - 0.12, 1.06, 6.6, 0.5, 0.06, 5.4, T1); for (const z of [3.98, 5.0, 6.6, 8.2, 9.22]) b.box(X, 1.62, z, 0.18, 1.2, z === 6.6 ? 1.0 : z < 4 || z > 9 ? 0.16 : 0.5, T); for (const z of [3.9, 9.3]) b.box((X + W) / 2, H1 / 2, z, W - X, H1, 0.12, 0xe7dcc2); for (let i = 0; i < 9; i++) b.box(X - 0.09, 0.5, 4.2 + i * 0.6, 0.03, 0.72, 0.44, T1);
    b.box(X + 0.75, 0.74, 6.6, 0.8, 0.05, 4.4, 0xcdb48c).box(W - 0.2, 1.1, 5.4, 0.36, 2.2, 1.6, 0x9a8f7c); for (const z of [5.75, 7.4]) k.box(X + 0.85, 0.95, z + 0.5, 0.06, 0.34, 0.5, 0x1c2226).box(X + 0.85, 0.79, z + 0.5, 0.16, 0.04, 0.2, 0x1c2226);
    const sk = new THREE.MeshStandardMaterial({ color: 0xbfd6dc, transparent: true, opacity: 0.16, roughness: 0.05 }); for (const z of [5.675, 7.525]) this.M(new THREE.PlaneGeometry(0.86, 1.1), sk, X - 0.02, 1.66, z).rotation.y = -PI / 2;
    this.tab(3.4, 0.5, text('POKLADNE', '#1b3f94', '#ffffff'), X - 0.09, 2.75, 6.6, -PI / 2); this.tab(2.6, 0.42, text('RUŽOMBEROK', '#1b3f94', '#ffffff', '#ffffff'), 0, 3.4, ZA + 0.03, 0); this.tab(1.3, 0.28, text('NÁSTUPIŠTE', '#1b3f94', '#ffffff'), -4.55, 3.12, ZA + 0.06, 0); this.tab(1.3, 0.28, text('NÁSTUPIŠTE', '#1b3f94', '#ffffff'), 4, 3.12, ZA + 0.06, 0); this.tab(1.6, 0.28, text('VÝCHOD', '#1b3f94', '#ffffff'), 0, 3.42, ZB - 0.03, PI); this.tab(2.1, 0.36, text('← HERŇA NA POSCHODÍ', '#3b1518', '#ffe2a0', '#c79a35'), SX1 + 0.02, 1.95, 4.6, PI / 2);
    // lavičky chrbtami k sebe
    for (const z of [5.6, 8.6]) { for (const s of [-1, 1]) { for (let i = 0; i < 4; i++) b.box(0, 0.45, z + s * (0.12 + i * 0.1), 2.8, 0.035, 0.085, T1); for (let i = 0; i < 3; i++) b.box(0, 0.6 + i * 0.13, z + s * (0.055 + 0.0 * i), 2.8, 0.1, 0.03, T1); } for (const x of [-1.2, 0, 1.2]) k.box(x, 0.22, z, 0.06, 0.44, 0.86, 0x2b2f31).box(x, 0.68, z, 0.05, 0.5, 0.06, 0x2b2f31); }
    // radiátory pod oknami, kôš, kvetináč, tabuľa s oznamami
    for (const x of [-1.7, 1.15]) for (let i = 0; i < 10; i++) k.box(x - 0.45 + i * 0.1, 0.5, ZA + 0.1, 0.075, 0.62, 0.1, 0xe9e6da); k.rod([3.7, 0, 10.2], [3.7, 0.7, 10.2], 0.17, 0x3f5a48, 16); k.rod([-3.65, 0, 13.4], [-3.65, 0.42, 13.4], 0.24, 0x9a5a3a, 16); const r = nah(9); for (let i = 0; i < 22; i++) { const a = r() * 6.28, q = 0.12 + r() * 0.3, y = 0.9 + r() * 0.8; k.rod([-3.65, 0.4, 13.4], [-3.65 + Math.cos(a) * q, y, 13.4 + Math.sin(a) * q], 0.008, 0x4f6b34, 4); k.box(-3.65 + Math.cos(a) * q, y, 13.4 + Math.sin(a) * q, 0.14, 0.02, 0.09, i % 2 ? 0x4f7a34 : 0x5f8438, a, 0.4); }
    this.tab(1.45, 1, (g, w, h) => { g.fillStyle = '#5a3a24'; g.fillRect(0, 0, w, h); g.fillStyle = '#c9b48a'; g.fillRect(w * 0.03, h * 0.05, w * 0.94, h * 0.9); const p = (x, a, t) => { g.fillStyle = '#fbf8ef'; g.fillRect(x * w, h * 0.13, a * w, h * 0.74); g.fillStyle = '#1b3f94'; g.fillRect(x * w, h * 0.13, a * w, h * 0.1); g.fillStyle = '#fff'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = `600 ${h * 0.07}px BarlowC, Arial`; g.fillText(t, (x + a / 2) * w, h * 0.185); g.fillStyle = '#9aa0a4'; for (let i = 0; i < 16; i++) g.fillRect((x + 0.02) * w, h * (0.27 + i * 0.036), (a - 0.04) * w * (0.6 + r() * 0.4), 2); }; p(0.07, 0.4, 'ODCHODY'); p(0.53, 0.4, 'PRÍCHODY'); }, 2.55, 1.75, ZA + 0.04, 0);
    this.hryDvere(b, k); if (this.hry.karci) this.navodTab(b);
    this.M(b.build(), sten({ roughness: 0.5 })); this.M(k.build(), sten({ roughness: 0.4 }));
    // hodiny nad východom na nástupište ukazujú skutočný čas
    const H = this.tab(0.7, 0.7, (g, w) => { g.clearRect(0, 0, w, w); g.fillStyle = '#26323a'; g.beginPath(); g.arc(w / 2, w / 2, w / 2, 0, 7); g.fill(); g.fillStyle = '#fbf8ef'; g.beginPath(); g.arc(w / 2, w / 2, w * 0.45, 0, 7); g.fill(); g.strokeStyle = '#15171a'; for (let i = 0; i < 60; i++) { const a = i * PI / 30, q = i % 5 ? 0.42 : 0.37; g.lineWidth = i % 5 ? 3 : 9; g.beginPath(); g.moveTo(w / 2 + Math.cos(a) * w * q, w / 2 + Math.sin(a) * w * q); g.lineTo(w / 2 + Math.cos(a) * w * 0.44, w / 2 + Math.sin(a) * w * 0.44); g.stroke(); } }, X - 0.1, 3.5, 6.6, -PI / 2, { priesvit: 1, px: 384 }); this.ruc = [[0.2, 0.024], [0.29, 0.016]].map(([l, w], i) => { const g = new THREE.PlaneGeometry(w, l).translate(0, l * 0.42, 0.008 + i * 0.004), m = new THREE.MeshBasicMaterial({ color: 0x15171a }), q = new THREE.Mesh(g, m); this.volne.push(g, m); H.add(q); return q; });
    // svietidlá
    const s = new Builder(); for (const [x, z] of [[0, 3.6], [0, 7.4], [0, 12.4]]) { s.box(x, H1 - 0.3, z, 1.5, 0.05, 0.22, 0xfff3d8); for (const e of [-0.6, 0.6]) s.rod([x + e, H1, z], [x + e, H1 - 0.28, z], 0.008, KO, 5); } for (const x of [-5.5, -2, 2, 5]) s.rod([x, H2 - 0.45, 3.2], [x, H2 - 0.2, 3.2], 0.16, 0xffe9c2, 18); for (const e of [-1, 1]) s.rod([e * 0.95, Y2 + 1.8, ZH - 0.12], [e * 0.95, Y2 + 2.02, ZH - 0.12], 0.06, 0xffdf9e, 14); this.M(s.build(), new THREE.MeshBasicMaterial({ vertexColors: true }));
  }
  /** tabuľa medzi oknami ku koľajám: ako získať misie v Čiernom Balogu; celý návod sa otvorí v okne (src/herna.js) */
  navodTab(b) {
    const K = this.hry.karci, x = NX, s = 1.62, v = 1.5, y = 1.86; b.box(x, y, ZA + 0.03, s + 0.12, v + 0.12, 0.05, 0x5a3a24);
    this.tab(s, v, (g, w, h) => {
      const T = (t, px, py, vel, f, a = 'left', m = w * 0.92) => { g.fillStyle = f; g.textAlign = a; g.textBaseline = 'middle'; g.font = `600 ${h * vel}px BarlowC, Arial Narrow, sans-serif`; g.fillText(t, px * w, py * h, m); };
      g.fillStyle = '#fbf8ef'; g.fillRect(0, 0, w, h); g.fillStyle = '#1b3f94'; g.fillRect(0, 0, w, h * 0.24); T('MISIE V ČIERNOM BALOGU', 0.5, 0.09, 0.1, '#ffffff', 'center'); T('Ako ich získaš', 0.5, 0.18, 0.065, '#ffe2a0', 'center');
      [['Kúp podiel v stanici', `Môj biznis, raz za ${suma(K.cena)}`], ['Vyber si misiu', 'Hrať, Jazda online, Osobný vlak'], [`Splň všetky ${K.m.length}`, 'Elektráreň na koľajach ti ostane']].forEach(([a, c], i) => { const q = 0.355 + i * 0.185; g.fillStyle = '#c0392b'; g.beginPath(); g.arc(0.095 * w, q * h, 0.062 * h, 0, 7); g.fill(); T(String(i + 1), 0.095, q + 0.005, 0.09, '#ffffff', 'center'); T(a, 0.18, q - 0.033, 0.085, '#15171a', 'left', w * 0.78); T(c, 0.18, q + 0.043, 0.06, '#4a4f55', 'left', w * 0.78); });
      g.fillStyle = '#e8e0cc'; g.fillRect(0, h * 0.86, w, h * 0.14); T('Príď bližšie a otvor si celý návod', 0.5, 0.932, 0.065, '#15171a', 'center');
    }, x, y, ZA + 0.06, 0, { px: 1024 });
  }
  /** dvoje dverí v predsieni: vľavo od príchodu My Snooker, vpravo Ružomberský byt */
  hryDvere(b, k) {
    const zar = (x, s, c, c2, r) => { b.box(x + s * 0.04, 1.05, ZD, 0.08, 2.1, 1, c); for (const y of [0.5, 1.5]) b.box(x + s * 0.09, y, ZD, 0.02, y < 1 ? 0.6 : 0.86, 0.7, c2); for (const e of [-1, 1]) b.box(x + s * 0.05, 1.08, ZD + e * 0.56, 0.12, 2.16, 0.12, r); b.box(x + s * 0.05, 2.2, ZD, 0.14, 0.14, 1.28, r); k.rod([x + s * 0.13, 1.03, ZD + 0.4], [x + s * 0.13, 1.03, ZD + 0.27], 0.013, 0xc79a35, 8).box(x + s * 0.09, 1.03, ZD + 0.4, 0.02, 0.2, 0.05, 0xc79a35); b.box(x + s * 0.5, 0.012, ZD, 0.8, 0.024, 1, 0x3a3f42); };
    zar(-FW, 1, 0x174a35, 0x1f5f45, 0x5a3a24); zar(FW, -1, 0x7a4a2a, 0x8d5a36, 0xefe9da); k.rod([FW - 0.1, 1.6, ZD], [FW - 0.125, 1.6, ZD], 0.02, 0xc79a35, 12);
    this.tab(1.5, 0.3, text('MY SNOOKER', '#12382a', '#ffe2a0', '#c79a35'), -FW + 0.03, 2.55, ZD, PI / 2, { svieti: 1 }); this.tab(1.7, 0.3, text('RUŽOMBERSKÝ BYT', '#5a2f18', '#ffeccb', '#c79a35'), FW - 0.03, 2.55, ZD, -PI / 2, { svieti: 1 });
    // obraz so snookerovým stolom
    this.tab(0.72, 0.96, (g, w, h) => { g.fillStyle = '#4a2f1e'; g.fillRect(0, 0, w, h); g.fillStyle = '#0f1a16'; g.fillRect(w * 0.05, h * 0.04, w * 0.9, h * 0.92); const T = (p, c) => { g.fillStyle = c; g.beginPath(); p.forEach(([x, y], i) => g[i ? 'lineTo' : 'moveTo'](x * w, y * h)); g.fill(); }; T([[0.27, 0.2], [0.73, 0.2], [0.92, 0.8], [0.08, 0.8]], '#5a3520'); T([[0.3, 0.225], [0.7, 0.225], [0.865, 0.765], [0.135, 0.765]], '#1d7a4c'); const G = (x, y, r, c) => { g.fillStyle = c; g.beginPath(); g.arc(x * w, y * h, r * w, 0, 7); g.fill(); g.fillStyle = 'rgba(255,255,255,.7)'; g.beginPath(); g.arc((x - r * 0.3) * w, y * h - r * 0.35 * w, r * 0.22 * w, 0, 7); g.fill(); }; for (let i = 0; i < 5; i++) for (let j = 0; j <= i; j++) G(0.5 + (j - i / 2) * 0.05, 0.4 - i * 0.026, 0.022, '#c0261c'); G(0.5, 0.25, 0.018, '#16181a'); G(0.5, 0.43, 0.024, '#e58aa6'); G(0.5, 0.52, 0.027, '#2456b0'); G(0.38, 0.65, 0.03, '#1f8a3c'); G(0.5, 0.65, 0.03, '#7a4a24'); G(0.62, 0.65, 0.03, '#e8c21c'); G(0.57, 0.71, 0.032, '#f4f1e6'); }, -FW + 0.03, 1.6, ZD - 1, PI / 2);
    // obraz s obývačkou: krb, okno a gauč
    this.tab(0.72, 0.96, (g, w, h) => { const o = (x, y, a, c, f) => { g.fillStyle = f; g.fillRect(x * w, y * h, a * w, c * h); }; o(0, 0, 1, 1, '#5a3a24'); o(0.05, 0.04, 0.9, 0.92, '#c9a27a'); o(0.05, 0.7, 0.9, 0.26, '#7a4d2c'); o(0.12, 0.14, 0.32, 0.3, '#f2ecdf'); o(0.145, 0.16, 0.27, 0.26, '#28456a'); o(0.275, 0.16, 0.014, 0.26, '#f2ecdf'); o(0.16, 0.33, 0.1, 0.09, '#1a2c44'); o(0.3, 0.29, 0.1, 0.13, '#1a2c44'); for (let i = 0; i < 6; i++) o(0.17 + (i % 3) * 0.028, 0.345 + (i > 2 ? 0.035 : 0), 0.013, 0.015, '#ffd98a'); o(0.54, 0.36, 0.34, 0.34, '#8f4a35'); o(0.51, 0.33, 0.4, 0.035, '#5a2f18'); o(0.6, 0.47, 0.22, 0.23, '#1b1210'); for (const [x, c, f] of [[0.66, 0.13, '#e8641c'], [0.72, 0.17, '#f0902a'], [0.77, 0.11, '#e8641c'], [0.715, 0.09, '#ffd98a']]) { g.fillStyle = f; g.beginPath(); g.moveTo((x - 0.035) * w, 0.69 * h); g.quadraticCurveTo((x - 0.03) * w, (0.69 - c * 0.6) * h, x * w, (0.69 - c) * h); g.quadraticCurveTo((x + 0.03) * w, (0.69 - c * 0.6) * h, (x + 0.035) * w, 0.69 * h); g.fill(); } o(0.12, 0.62, 0.36, 0.13, '#2f5a4a'); o(0.1, 0.7, 0.4, 0.12, '#3a6d5a'); o(0.08, 0.67, 0.05, 0.16, '#2f5a4a'); o(0.47, 0.67, 0.05, 0.16, '#2f5a4a'); }, FW - 0.03, 1.6, ZD - 1, -PI / 2);
  }
  /** vymyslení ľudia: pokladníčka za sklom a traja čakajúci */
  postavy() {
    const m = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.8 }), tm = new THREE.MeshBasicMaterial({ color: 0, transparent: true, opacity: 0.28, depthWrite: false }), tg = new THREE.CircleGeometry(0.3, 20); this.volne.push(m, tm, tg);
    for (const [x, z, a, o] of [[4.95, 5.7, PI / 2, { zena: 1, vlasy: 0x7a4b2a, hore: 0x2a4a7a, dole: 0x1b2230 }], [3.05, 7.5, -PI / 2, { hore: 0x6b3f2e, dole: 0x2f3640, vlasy: 0x3a2f28 }], [-2.4, 3.2, 2.4, { zena: 1, hore: 0x7a2f45, dole: 0x2b2f3a, vlasy: 0xb08a5a }], [2.5, 1.9, 0.1, { hore: 0x3f5a48, dole: 0x3a3530, vlasy: 0x8d8a86 }]]) {
      const G = sprievodca(m, { uniforma: 0, ciapka: 0, prazdne: 1, topanky: 0x1b1714, ...o }); G.traverse((q) => { if (q.isMesh) this.volne.push(q.geometry); }); G.position.set(x, 0, z); G.rotation.y = a; if (o.zena) G.scale.setScalar(0.95); this.scena.add(G); const t = new THREE.Mesh(tg, tm); t.rotation.x = -PI / 2; t.position.set(x, 0.013, z); this.scena.add(t); this.ludia.push(G); if (x < 4) this.prek.push([x - 0.28, x + 0.28, z - 0.28, z + 0.28]);
    }
  }
  svetla() {
    const S = this.scena, n = this.noc; S.add(new THREE.HemisphereLight(n ? 0xffe8c8 : 0xf4f2ea, 0x6a5a48, n ? 1.35 : 1.9)); for (const [x, y, z, i, d] of [[0, 3.2, 3.8, 9, 9], [0.4, 3.2, 8.4, 9, 9], [0, 3.1, 12.4, 6, 7], [-5.2, 6.9, 5.6, 9, 9], [1.6, 7, 3.2, 10, 10], [5.1, 2.6, 6.6, 3, 4]]) { const p = new THREE.PointLight(0xffe0b0, i, d, 1.5); p.position.set(x, y, z); S.add(p); }
  }

  // ---------------------------------------------------------------- chôdza
  /** výška podlahy pod bodom, na ktorú sa dá z výšky y stúpiť; null = sem sa nedá */
  zem(x, z, y) {
    const hore = y > 2.2, sch = x < SX1 - 0.1 && z > SA && z < SB, h = sch ? Math.min(Y2, Y2 * (SB - z) / (SB - SA) + 0.08) : 0;
    if (sch) return Math.abs(h - y) < 0.6 && x > SX0 + OKO && x < SX1 - OKO ? h : null;
    if (hore && z <= SA) return x > SX0 + OKO && x < W - OKO && z > ZA + OKO ? Y2 : null;
    if (hore) return x > SX1 + OKO + 0.05 && x < W - OKO && z < ZH - OKO ? Y2 : null;
    if (!(Math.abs(x) < W - OKO && z > ZA + OKO && z < ZM - OKO) && !(Math.abs(x) < FW - OKO && z > ZM - 1 && z < ZB - OKO)) return null;
    if (x < SX1 + OKO && z > SA - 0.4 && z < SB + (x < SX1 - OKO ? 0 : OKO)) return null; // bok schodiska
    return this.prek.some(([a, b, c, d]) => x > a - OKO && x < b + OKO && z > c - OKO && z < d + OKO) ? null : 0;
  }
  /** čo sa dá v tomto mieste spraviť: [popis, tlačidlo, úkon] */
  pri(x, y, z) {
    if (y > 2.2) return Math.hypot(x, z - ZH) < 1.7 ? ['Herňa Disrespect', 'Vojsť do herne', 'herna'] : Math.hypot(x - 4.6, z - ZH) < 1.2 ? ['Služobné dvere, zamknuté', '', ''] : null;
    if (Math.hypot(x + FW, z - ZD) < 1.5) return this.hry.snooker ? ['My Snooker, hra zadarmo', 'Hrať snooker', 'snooker'] : ['My Snooker je teraz zatvorený', '', '']; const B = this.hry.byt; if (Math.hypot(x - FW, z - ZD) < 1.5) return !B.je ? ['Ružomberský byt je teraz zatvorený', '', ''] : B.mam ? ['Ružomberský byt, tvoj', 'Vojsť do bytu', 'byt'] : [`Ružomberský byt, ${suma(B.cena)}`, 'Pozrieť ponuku', 'byt'];
    if (this.hry.karci && Math.hypot(x - NX, z - ZA) < 1.9) return ['Misie v Čiernom Balogu', 'Prečítať návod', 'navod'];
    if (Math.hypot(x, z - ZB) < 1.8) return ['Hlavný východ', 'Vyjsť pred stanicu', 'S']; if (Math.hypot(x + 4.55, z - ZA) < 1.6) return ['Východ ku koľajám', 'Vyjsť na nástupište', 'N1']; if (Math.hypot(x - 4, z - ZA) < 1.6) return ['Východ ku koľajám', 'Vyjsť na nástupište', 'N2'];
    return null;
  }
  /** kde hráč stojí po vojdení: dvere budovy alebo herňa */
  vstup(id) { return { S: { x: 0, y: 0, z: ZB - 1.1, yaw: 0 }, N1: { x: -4.0, y: 0, z: ZA + 1, yaw: PI }, N2: { x: 3.4, y: 0, z: ZA + 1, yaw: PI }, herna: { x: 0, y: Y2, z: ZH - 1.1, yaw: 0 } }[id]; }
  krok(dt) { this.t += dt; this.ludia.forEach((G, i) => G.userData.hyb(0, 0, this.t + i * 7.3)); if ((this.tL -= dt) <= 0) { this.tL = 5; const d = new Date(), m = d.getMinutes(), h = d.getHours() % 12 + m / 60; this.ruc[0].rotation.z = -h * PI / 6; this.ruc[1].rotation.z = -m * PI / 30; } }
  zrus() { for (const q of this.volne) q.dispose(); this.scena.clear(); }
}
